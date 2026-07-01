
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  View, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, Alert, Switch,
  Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';

import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Clock, Zap, ChevronRight, Plus, Check } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';

// ── Grocery-cart store ───────────────────────────────────────────────────────
import {
  incrementGroceryItem, decrementGroceryItem, removeGroceryItem,
  applyGroceryCoupon, removeGroceryCoupon, invalidateGroceryCoupons,
  setGroceryTip, toggleCharityRoundUp, setGroceryEta,
  applySubstitute, setGroceryItemAvailability } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';
import {
  selectGroceryItems, selectGroceryAppliedCoupons,
  selectGroceryTipInPaise, selectCharityRoundUpEnabled,
  selectGroceryBillBreakdown, selectGroceryItemCount,
  selectGroceryEta, selectGroceryAddress, selectGroceryDaysUntilExpiry,
  selectLastSubstitution } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { GroceryCartItemRow } from '@/features/grocery/grocery-cart/components/grocery-cart-item-row';
import { GroceryBillDetails } from '@/features/grocery/grocery-cart/components/grocery-bill-details';

// ── Reused food-cart components ──────────────────────────────────────────────
import { CartActionBar } from '@/features/cart/components/cart-action-bar';
import { GroceryBelowMinimumBanner } from '@/features/grocery/grocery-cart/components/grocery-below-minimum-banner';
import { GrocerySubstituteSheet, type SubstituteItem } from '@/features/grocery/grocery-cart/components/grocery-substitute-sheet';
import { CouponSection } from '@/features/cart/components/coupon-section';
import { TipSection } from '@/features/cart/components/tip-section';
import { CouponModal, type AvailableCoupon } from '@/features/cart/components/coupon-modal';
import { ItemsOosScreen, LocationDeniedScreen } from '@/features/error-states';
import { selectLocation } from '@/features/home-dashboard/store/selectors';

// ── Weight formatter (g → kg at ≥1000) ───────────────────────────────────────
function formatWeight(g: number): string {
  if (g <= 0) return '0 g';
  if (g >= 1000) {
    const kg = g / 1000;
    return kg % 1 === 0 ? `${kg} kg` : `${kg.toFixed(1)} kg`;
  }
  return `${g} g`;
}

const MOCK_COUPONS: AvailableCoupon[] = [
  { code: 'FRESH100', discountInPaise: 10000, label: '₹100 off above ₹299 · You\'re saving!', minimumOrderInPaise: 29900, isExclusive: true },
  { code: 'FIRST50', discountInPaise: 5000, label: 'First grocery order — ₹50 off', minimumOrderInPaise: 19900, isExclusive: true },
];

const MOCK_SUBSTITUTES: SubstituteItem[] = [
  { id: 'sub-1', name: 'Britannia Salted Butter', brand: 'Britannia', weightLabel: '500 g', priceInPaise: 23000, isVeg: true, bestMatch: true, notes: 'Same use case' },
  { id: 'sub-2', name: 'Mother Dairy Yellow Butter', brand: 'Mother Dairy', weightLabel: '500 g', priceInPaise: 24000, isVeg: true, notes: 'Salted' },
  { id: 'sub-3', name: 'Nandini Butter Salted', brand: 'Nandini', weightLabel: '500 g', priceInPaise: 26500, isVeg: true, notes: 'Karnataka local' },
];

export function GroceryCartScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const insets = useSafeAreaInsets();

  // ── Selectors ────────────────────────────────────────────────────────────
  const items = useAppSelector(selectGroceryItems);
  const appliedCoupons = useAppSelector(selectGroceryAppliedCoupons);
  const tipInPaise = useAppSelector(selectGroceryTipInPaise);
  const charityEnabled = useAppSelector(selectCharityRoundUpEnabled);
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const itemCount = useAppSelector(selectGroceryItemCount);
  const etaMinutes = useAppSelector(selectGroceryEta);
  const address = useAppSelector(selectGroceryAddress);
  const daysUntilExpiry = useAppSelector(selectGroceryDaysUntilExpiry);
  const lastSubstitution = useAppSelector(selectLastSubstitution);
  const location = useAppSelector(selectLocation);

  const [couponModalVisible, setCouponModalVisible] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [subSheetVisible, setSubSheetVisible] = useState(false);
  const [subTargetItem, setSubTargetItem] = useState<any>(null);
  const scrollRef = useRef<ScrollView>(null);

  // ETA mock polling
  useEffect(() => {
    const t = setInterval(() => {
      dispatch(setGroceryEta(etaMinutes + Math.floor(Math.random() * 2) + 1));
    }, 90_000);
    return () => clearInterval(t);
  }, [dispatch, etaMinutes]);

  // Day-6 expiry toast
  useEffect(() => {
    if (daysUntilExpiry !== null && daysUntilExpiry <= 1 && items.length > 0) {
      toast.show('Your cart expires tomorrow — checkout to keep these items!', 'error');
    }
  }, [daysUntilExpiry]);

  // Below minimum toast
  useEffect(() => {
    if (bill.belowMinimum && items.length > 0) {
      setTimeout(() => toast.show(`Add ₹${bill.shortfallInPaise / 100} more to reach ₹99 minimum`, 'error'), 200);
    }
  }, [bill.belowMinimum, bill.shortfallInPaise, items.length]);

  // Charity toast
  const prevCharityRef = useRef(charityEnabled);
  useEffect(() => {
    if (!prevCharityRef.current && charityEnabled) {
      if (bill.charityAmountInPaise > 0) {
        const amt = (bill.charityAmountInPaise / 100).toLocaleString('en-IN', { minimumFractionDigits: bill.charityAmountInPaise % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 });
        toast.show(`₹${amt} will go to The Hunger Project. Thank you! 💖`, 'success');
      }
    }
    prevCharityRef.current = charityEnabled;
  }, [charityEnabled, bill.charityAmountInPaise, toast]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleIncrement = useCallback((id: string) => {
    dispatch(incrementGroceryItem(id));
    dispatch(invalidateGroceryCoupons());
  }, [dispatch]);

  const handleDecrement = useCallback((id: string, name: string) => {
    const item = items.find(i => i.id === id);
    if (item?.quantity === 1) toast.show(`${name} removed`, 'info');
    dispatch(decrementGroceryItem(id));
    dispatch(invalidateGroceryCoupons());
  }, [dispatch, items, toast]);

  const handleRemove = useCallback((id: string, name: string) => {
    dispatch(removeGroceryItem(id));
    toast.show(`${name} removed`, 'info');
  }, [dispatch, toast]);

  const handleFindSimilar = useCallback((item: any) => {
    setSubTargetItem(item);
    setSubSheetVisible(true);
  }, []);

  const handleTestUnavailable = useCallback(() => {
    const firstAvailable = items.find(i => i.isAvailable);
    if (!firstAvailable) return;
    dispatch(setGroceryItemAvailability({ id: firstAvailable.id, isAvailable: false }));
    setSubTargetItem(firstAvailable);
    setSubSheetVisible(true);
  }, [items, dispatch]);

  const handleSelectSubstitute = useCallback((sub: SubstituteItem) => {
    if (!subTargetItem) return;
    dispatch(applySubstitute({
      originalItemId: subTargetItem.id,
      substitute: {
        id: sub.id,
        name: sub.name,
        priceInPaise: sub.priceInPaise,
        weightLabel: sub.weightLabel,
        weightGrams: 500, // mock fallback
        imageUrl: 'https://via.placeholder.com/60',
        categoryId: 'dairy',
        isAvailable: true } as any,
      priceDiff: sub.priceInPaise - subTargetItem.priceInPaise
    }));
    setSubSheetVisible(false);
    toast.show(`${sub.name} added as a substitute!`, 'success');
  }, [dispatch, subTargetItem, toast]);

  const handleRemoveCoupon = useCallback((code: string) => {
    dispatch(removeGroceryCoupon(code));
    toast.show(`Coupon ${code} removed`, 'info');
  }, [dispatch, toast]);

  const handleApplyCoupon = useCallback((coupon: AvailableCoupon) => {
    if (bill.itemTotalInPaise < coupon.minimumOrderInPaise) {
      toast.show(`Min order ₹${coupon.minimumOrderInPaise / 100} needed for ${coupon.code}`, 'error');
      return;
    }
    dispatch(applyGroceryCoupon(coupon));
    setCouponModalVisible(false);
    toast.show(`${coupon.code} applied!`, 'success');
  }, [bill.itemTotalInPaise, dispatch, toast]);

  const handleTipChange = useCallback((rupees: number) => {
    dispatch(setGroceryTip(rupees));
  }, [dispatch]);

  const handleCharityToggle = useCallback(() => {
    dispatch(toggleCharityRoundUp());
  }, [dispatch]);

  const handlePlaceOrder = useCallback(() => {
    if (isCheckingOut || bill.belowMinimum || items.length === 0) return;
    setIsCheckingOut(true);
    setTimeout(() => setIsCheckingOut(false), 2000);
    router.push('/(app)/grocery-checkout' as any);
  }, [isCheckingOut, bill, items.length, router]);

  const isCheckoutDisabled = bill.belowMinimum || items.length === 0 || isCheckingOut;
  const tipRupees = tipInPaise / 100;
  const fmtRupees = (p: number) => `₹${(p / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const availableItems = items.filter(i => i.isAvailable);
  const unavailableItems = items.filter(i => !i.isAvailable);

  // Charity card shows gold gradient when active
  const charityCardBg = charityEnabled
    ? [theme.colors.warningSurface, theme.colors.warningBorder] as const
    : [theme.colors.surface, theme.colors.surface] as const;

  if (location.status === 'gps-denied') {
    return (
      <LocationDeniedScreen
        onBack={() => {
          router.back();
        }}
      />
    );
  }

  // Check if Mother Dairy Milk is in cart for simulated OOS testing
  const milkItem = items.find(i => 
    i.name.toLowerCase().includes('mother dairy toned milk') || 
    i.name.toLowerCase().includes('mother dairy milk')
  );

  if (milkItem) {
    return (
      <ItemsOosScreen
        onContinue={() => {
          dispatch(removeGroceryItem(milkItem.id));
          toast.show('Removed Mother Dairy Milk from cart.', 'info');
        }}
        onPickAlternatives={() => {
          dispatch(removeGroceryItem(milkItem.id));
          toast.show('Replaced Mother Dairy Milk with Amul Taaza Milk!', 'success');
        }}
      />
    );
  }

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.surface }}>

      {/* ── Top Nav — white, Fraunces title ────────────────────────────── */}
      <View style={[styles.topNav, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <Row align="center" gap="md" style={{ marginBottom: spacing.sm }}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backBtn,
              { backgroundColor: theme.colors.background, borderColor: theme.colors.border, opacity: pressed ? 0.7 : 1 },
            ]}
            accessibilityLabel="Go back"
          >
            <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>

          <View style={{ flex: 1 }}>
            <ThemedText variant="h1" style={[styles.navTitle, { color: theme.colors.text }]}>Cart</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.steel, marginTop: 2 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                {itemCount}
              </ThemedText>
              {` item${itemCount !== 1 ? 's' : ''} · `}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                {formatWeight(bill.totalWeightGrams)}
              </ThemedText>
            </ThemedText>
          </View>
        </Row>

        {/* ETA strip — green frost pill */}
        <Pressable
          onPress={() => router.push('/(app)/grocery-slot-picker')}
          style={({ pressed }) => [
            styles.etaStrip,
            { backgroundColor: theme.colors.successSurface, borderRadius: theme.radii.md, opacity: pressed ? 0.8 : 1 }
          ]}
        >
          <Icon icon={Zap} size="sm" color={theme.colors.primary} strokeWidth={2.2} />
          <ThemedText variant="caption" style={{ color: theme.colors.primary, flex: 1 }}>
            Delivery in{' '}
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {etaMinutes}–{etaMinutes + 5} min
            </ThemedText>
            {' '}to{' '}
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {address}
            </ThemedText>
          </ThemedText>
          <Icon icon={ChevronRight} size={14} color={theme.colors.primary} />
        </Pressable>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1, backgroundColor: theme.colors.background }}
          contentContainerStyle={{ padding: spacing.md, paddingBottom: 140 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Test Button for making an item unavailable */}
          {availableItems.length > 0 && (
            <Pressable
              onPress={handleTestUnavailable}
              style={({ pressed }) => [
                styles.testUnavailableBtn,
                { opacity: pressed ? 0.8 : 1 }
              ]}
            >
              <ThemedText style={styles.testUnavailableText}>Make the first item unavailable (Test)</ThemedText>
            </Pressable>
          )}

          {/* Day-6 expiry banner — amber gradient (mock always shown for now) */}
          {items.length > 0 && (
            <LinearGradient
              colors={[theme.colors.accent, theme.colors.warning]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={[styles.expiryBanner, { borderRadius: theme.radii.cardLg }]}
            >
              <View style={[styles.expiryIcon, { backgroundColor: theme.colors.overlayTrack, borderRadius: theme.radii.md }]}>
                <Icon icon={Clock} size="sm" color={theme.colors.text} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: theme.colors.text }}>
   
                  Your cart expires tomorrow
                </ThemedText>
                <ThemedText style={{ fontSize: 11, color: theme.colors.text, opacity: 0.82, marginTop: 2 }}>
                  Saved for{' '}
                  <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.text }}>6 days</ThemedText>
   
                  {' '}— checkout today to keep these items
                </ThemedText>
              </View>
            </LinearGradient>
          )}

          {/* Substitute Applied Banner */}
          {lastSubstitution && (
            <View style={[styles.subBanner, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
              <View style={[styles.subBannerIcon, { backgroundColor: theme.colors.primary }]}>
                <Icon icon={Check} size="sm" color={theme.colors.textOnDark} style={{ width: 14, height: 14 }} />
              </View>
              <View style={styles.subBannerContent}>
                <ThemedText style={styles.subBannerTitle}>
                  Substitute applied · {lastSubstitution.priceDiff <= 0 
                    ? `You saved ₹${Math.abs(lastSubstitution.priceDiff) / 100}`
                    : `You paid ₹${lastSubstitution.priceDiff / 100} extra`}
                </ThemedText>
                <ThemedText style={styles.subBannerText}>
                  {lastSubstitution.newName} replaces {lastSubstitution.originalName}. 
                  {lastSubstitution.priceDiff <= 0 
                    ? ` The ₹${Math.abs(lastSubstitution.priceDiff) / 100} difference will be refunded automatically.` 
                    : ` Extra amount has been added to your bill.`}
                </ThemedText>
              </View>
            </View>
          )}

          {/* Below-minimum banner — matching reference */}
          {bill.belowMinimum && (
            <GroceryBelowMinimumBanner
              shortfallRupees={bill.shortfallInPaise / 100}
              minimumRupees={99}
            />
          )}

          {/* ── Items card ───────────────────────────────────────────────── */}
          <Card shadow="cardMd" style={{ marginBottom: spacing.md }}>
            <Row align="center" justify="space-between" style={{ marginBottom: spacing.md }}>
              <Row align="center" gap="sm">
                <ThemedText variant="bodyStrong" color="text">Your items</ThemedText>
                <View style={[styles.countPill, { backgroundColor: theme.colors.background, borderRadius: theme.radii.pill }]}>
                  <ThemedText variant="caption" style={{ color: theme.colors.steel }}>
                    {itemCount} item{itemCount !== 1 ? 's' : ''}
                  </ThemedText>
                </View>
              </Row>
            </Row>

            {availableItems.length === 0 && unavailableItems.length === 0 ? (
              <View style={[styles.emptyCart, { paddingVertical: spacing.sm }]}>
                <Pressable
                  onPress={() => router.back()}
                  style={({ pressed }) => [
                    styles.addMore,
                    { borderColor: theme.colors.border, borderRadius: theme.radii.md, opacity: pressed ? 0.7 : 1, marginTop: 0 },
                  ]}
                  accessibilityLabel="Add more grocery items"
                >
                  <View style={[styles.addMoreIcon, { backgroundColor: theme.colors.background, borderRadius: radii.md }]}>
                    <Icon icon={Plus} size="sm" color={theme.colors.steel} />
                  </View>
                  <ThemedText variant="bodyStrong" style={{ color: theme.colors.steel, flex: 1 }}>
                    Add more items from grocery
                  </ThemedText>
                  <Icon icon={ChevronRight} size="sm" color={theme.colors.steel} />
                </Pressable>
              </View>
            ) : (
              <>
                {availableItems.map((item, idx) => (
                  <GroceryCartItemRow
                    key={item.id}
                    item={item}
                    isLast={idx === availableItems.length - 1 && unavailableItems.length === 0}
                    onIncrement={() => handleIncrement(item.id)}
                    onDecrement={() => handleDecrement(item.id, item.name)}
                    onRemove={() => handleRemove(item.id, item.name)}
                    onFindSimilar={() => handleFindSimilar(item)}
                  />
                ))}

                {/* Unavailable items inline */}
                {unavailableItems.map((item, idx) => (
                  <GroceryCartItemRow
                    key={item.id}
                    item={item}
                    isLast={idx === unavailableItems.length - 1}
                    onIncrement={() => {}}
                    onDecrement={() => {}}
                    onRemove={() => handleRemove(item.id, item.name)}
                    onFindSimilar={() => handleFindSimilar(item)}
                  />
                ))}

                {/* Add more items */}
                <Pressable
                  onPress={() => router.back()}
                  style={({ pressed }) => [
                    styles.addMore,
                    { borderColor: theme.colors.border, borderRadius: theme.radii.md, opacity: pressed ? 0.7 : 1 },
                  ]}
                  accessibilityLabel="Add more grocery items"
                >
                  <View style={[styles.addMoreIcon, { backgroundColor: theme.colors.background, borderRadius: radii.md }]}>
                    <Icon icon={Plus} size="sm" color={theme.colors.steel} />
                  </View>
                  <ThemedText variant="bodyStrong" style={{ color: theme.colors.steel, flex: 1 }}>
                    Add more items from grocery
                  </ThemedText>
                  <Icon icon={ChevronRight} size="sm" color={theme.colors.steel} />
                </Pressable>
              </>
            )}
          </Card>

          {/* ── Coupons — reused CouponSection ──────────────────────────── */}
              <Card shadow="cardMd" style={{ marginBottom: spacing.md }}>
                <Row align="center" justify="space-between" style={{ marginBottom: spacing.md }}>
                  <ThemedText variant="bodyStrong" color="text">Apply coupons</ThemedText>
                  <Pressable onPress={() => setCouponModalVisible(true)} hitSlop={8}>
                    <ThemedText variant="smallStrong" style={{ color: theme.colors.primary }}>
                      View All
                    </ThemedText>
                  </Pressable>
                </Row>
                <CouponSection
                  appliedCoupons={appliedCoupons}
                  onViewAll={() => setCouponModalVisible(true)}
                  onRemoveCoupon={handleRemoveCoupon}
                />
              </Card>

              {/* ── Tip — reused TipSection ──────────────────────────────────── */}
              <Card shadow="cardMd" style={{ marginBottom: spacing.md }}>
                <View style={{ marginBottom: spacing.md }}>
                  <ThemedText variant="bodyStrong" color="text">Tip your delivery partner</ThemedText>
                  <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2 }}>
                    100% goes to your partner
                  </ThemedText>
                </View>
                <TipSection activeTipRupees={tipRupees} onTipChange={handleTipChange} />
              </Card>

              {/* ── Charity card — yellow gradient when active ───────────────── */}
              <View
                style={[styles.charityCard, { backgroundColor: charityEnabled ? theme.colors.warningSurface : theme.colors.surface, borderRadius: theme.radii.cardLg, padding: spacing.lg, marginBottom: spacing.md }]}

              >
                <Row align="flex-start" gap="md">
                  <View style={[
                    { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
                    { borderRadius: radii.card, backgroundColor: theme.colors.warningBorder }
         
                  ]}>
                    <Image source={require('@assets/images/heart-icon.png')} style={{ width: 28, height: 28 }} contentFit="contain" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 16 }}>
                      Round up for charity
                    </ThemedText>
                    <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 2, lineHeight: 18, opacity: 0.9 }}>
                      Add a few rupees to support <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>The Hunger Project</ThemedText> India
    
                    </ThemedText>
                    {/* Round-up detail pill */}
                    <View style={[
                      styles.charityDetail,
                      { backgroundColor: theme.colors.warningSurface, borderRadius: radii.md, marginTop: 10, padding: spacing.sm, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
                    ]}>
                      <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: theme.colors.warning }}>$</ThemedText>
                      <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.text, flex: 1 }}>
       
                        {(() => {
                          const base = charityEnabled ? (bill.grandTotalInPaise - bill.charityAmountInPaise) : bill.grandTotalInPaise;
                          const adds = (base % 1000 === 0) ? 0 : 1000 - (base % 1000);
                          const final = base + adds;
                          const fmt = (p: number) => (p / 100).toLocaleString('en-IN', { minimumFractionDigits: p % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 });
                          return `Round up ₹${fmt(base)} → ₹${fmt(final)} · adds ₹${fmt(adds)}`;
                        })()}
                      </ThemedText>
                    </View>
                  </View>
                  <Switch
                    value={charityEnabled}
                    onValueChange={handleCharityToggle}
                    trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
                    thumbColor={theme.colors.textOnDark}
                    style={{ marginTop: 6 }}
                  />
                </Row>
              </View>

              {/* ── Bill details ─────────────────────────────────────────────── */}
              <Card shadow="cardMd" style={{ marginBottom: spacing.md }}>
                <ThemedText variant="bodyStrong" color="text" style={{ marginBottom: spacing.md }}>
                  Bill details
                </ThemedText>
                <GroceryBillDetails bill={bill} appliedCoupons={appliedCoupons} />
              </Card>
        </ScrollView>

        {/* ── Sticky footer — reused CartActionBar ──────────────────────── */}
        <CartActionBar
          bill={bill}
          appliedCoupons={appliedCoupons}
          isCheckoutDisabled={isCheckoutDisabled}
          onPlaceOrder={handlePlaceOrder}
        />
      </KeyboardAvoidingView>

      <CouponModal
        visible={couponModalVisible}
        onClose={() => setCouponModalVisible(false)}
        coupons={MOCK_COUPONS}
        appliedCoupons={appliedCoupons}
        onApply={handleApplyCoupon}
      />

      <GrocerySubstituteSheet
        visible={subSheetVisible}
        onClose={() => setSubSheetVisible(false)}
        targetItem={subTargetItem}
        substitutes={MOCK_SUBSTITUTES}
        onSelectSubstitute={handleSelectSubstitute}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Header
  topNav: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth },
  navTitle: {},
  backBtn: {
    width: 38, height: 38,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: radii.card, borderWidth: 1, flexShrink: 0 },
  etaStrip: {
    flexDirection: 'row', alignItems: 'center',
    gap: spacing.sm, padding: spacing.sm, paddingHorizontal: spacing.md },
  // Expiry
  expiryBanner: {
    flexDirection: 'row', alignItems: 'center',
    gap: 10, padding: spacing.md, marginBottom: spacing.md },
  expiryIcon: {
    width: 32, height: 32,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0 },

  // Items
  countPill: { paddingHorizontal: spacing.sm, paddingVertical: 1 },
  emptyCart: { alignItems: 'center', paddingVertical: spacing['3xl'] },
  browseBtn: { paddingHorizontal: spacing.xxl, paddingVertical: spacing.md },
  addMore: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderWidth: 1.5, borderStyle: 'dashed', padding: 10, marginTop: spacing.md },
  addMoreIcon: {
    width: 26, height: 26,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  // Charity
  charityCard: { padding: 14 },
  charityIcon: {
    width: 40, height: 40,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  charityDetail: {
    flexDirection: 'row', alignItems: 'center',
    gap: 6, padding: 6, paddingHorizontal: 10 },
  // Substitute Banner
  subBanner: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: radii.card,
    borderWidth: 1,
    alignItems: 'flex-start' },
  subBannerIcon: {
    width: 24,
    height: 24,
   
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2 },
  subBannerContent: {
    flex: 1 },
  subBannerTitle: {
    fontWeight: '700',
    fontSize: 13,
    marginBottom: spacing.xs },
  subBannerText: {
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.9 },
  testUnavailableBtn: {
    borderWidth: 1,
    padding: 10,
    borderRadius: radii.md,
    alignItems: 'center',
    marginBottom: spacing.md },
  testUnavailableText: {
    fontWeight: '700',
    fontSize: 13 } });

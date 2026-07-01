import { useCallback, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, Trash2, ArrowRight, CheckCircle2, ChevronRight, Tag, ShieldCheck, Info, MapPin, Store, Home, AlertCircle, ArrowLeft, AlertTriangle } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useToast } from '@/components/ui/toast';

import { StoreGroupCard } from '@/features/local-stores/cart/components/store-group-card';
import { MultiStoreBillCard } from '@/features/local-stores/cart/components/multi-store-bill-card';
import { CouponSheet } from '@/features/local-stores/cart/components/coupon-sheet';
import { MOCK_INITIAL_CART, AVAILABLE_COUPONS } from '@/features/local-stores/services/mock-data';
import { DYNAMIC_RADIUS_OPTIONS } from '@/features/local-stores/services/local-stores-api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  incrementLocalItem,
  decrementLocalItem,
  applyLocalCoupon,
  removeLocalCoupon,
} from '@/features/local-stores/store/local-store-cart-slice';
import {
  selectActiveStoreGroups,
  selectLocalCartTotalItems,
  selectLocalCartGrandTotal,
  selectLocalCartBelowMinimum,
  selectLocalCartCheckoutDisabled,
} from '@/features/local-stores/store/cart-selectors';

function fmt(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export function MultiStoreCartScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();

  const scrollRef = useRef<ScrollView>(null);
  const billCardY = useRef(0);
  const addStoreY = useRef(0);

  const dispatch = useAppDispatch();
  const [isCouponSheetOpen, setIsCouponSheetOpen] = useState(false);

  const activeGroups = useAppSelector(selectActiveStoreGroups);
  const appliedCoupon = useAppSelector((state) => state.localStoreCart.appliedCoupon);
  const totalItems = useAppSelector(selectLocalCartTotalItems);
  const grandTotal = useAppSelector(selectLocalCartGrandTotal);
  const isBelowMin = useAppSelector(selectLocalCartBelowMinimum);
  const isCheckoutDisabled = useAppSelector(selectLocalCartCheckoutDisabled);

  const deliveryAddress = useAppSelector((state) => state.localStoreCart.deliveryAddress);

  const handleIncrement = useCallback((itemId: string) => {
    dispatch(incrementLocalItem(itemId));
  }, [dispatch]);

  const handleDecrement = useCallback(
    (itemId: string) => {
      // Find the item to check its qty before removing for toast
      for (const group of activeGroups) {
        const item = group.items.find(i => i.id === itemId);
        if (item) {
          if (item.qty <= 1) {
            setTimeout(() => {
              if (group.items.length === 1) {
                toast.show(`${group.name} removed from cart`, 'info');
              } else {
                toast.show(`${item.name} removed`, 'info');
              }
            }, 100);
          }
          break;
        }
      }
      dispatch(decrementLocalItem(itemId));
    },
    [dispatch, activeGroups, toast],
  );

  const handleAddMore = useCallback(
    (storeId: string) => {
      router.push(`/(app)/store-listing/store/${storeId}` as any);
    },
    [router],
  );

  const handleApplyCoupon = useCallback(
    (coupon: (typeof AVAILABLE_COUPONS)[0]) => {
      dispatch(applyLocalCoupon({ code: coupon.code, discountInPaise: coupon.discountInPaise, title: coupon.title }));
      setIsCouponSheetOpen(false);
      toast.show(`${coupon.code} applied · You saved ${fmt(coupon.discountInPaise)}`, 'success');
    },
    [dispatch, toast],
  );

  const handleRemoveCoupon = useCallback(() => {
    dispatch(removeLocalCoupon());
    toast.show('Coupon removed', 'info');
  }, [dispatch, toast]);

  const handleCouponStripPress = useCallback(() => {
    if (appliedCoupon) {
      handleRemoveCoupon();
    } else {
      setIsCouponSheetOpen(true);
    }
  }, [appliedCoupon, handleRemoveCoupon]);

  const handleAddStore = useCallback(() => {
    router.replace('/(app)/store-listing/bakery' as any);
  }, [router]);

  const handleCheckout = useCallback(() => {
    if (isCheckoutDisabled) {
      toast.show('Min order not met for one or more stores', 'error');
      return;
    }
    router.push('/(app)/local-store-checkout' as any);
  }, [isCheckoutDisabled, toast, router]);

  const couponIsApplied = !!appliedCoupon;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <View
        style={[
          styles.topNav,
          {
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
            paddingTop: insets.top + 12,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.iconBtn,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
          accessibilityLabel="Go back"
        >
          <Icon icon={ArrowLeft} size="sm" color="text" strokeWidth={2.5} />
        </Pressable>

        <View style={styles.navText}>
          <ThemedText style={[styles.navTitle, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            Cart
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={styles.navSub}>
            <ThemedText variant="microStrong" color="text">{totalItems}</ThemedText>
            {' items from '}
            <ThemedText variant="microStrong" color="text">{activeGroups.length}</ThemedText>
            {' stores'}
          </ThemedText>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* Deliver-to address card */}
          <Pressable
            style={({ pressed }) => [
              styles.addressCard,
              { backgroundColor: theme.colors.surface, ...theme.shadows.card },
              pressed && { backgroundColor: theme.colors.background },
            ]}
            onPress={() => toast.show('→ Change delivery address', 'info')}
            accessibilityLabel="Change delivery address"
          >
            <View style={[styles.addressIcon, { backgroundColor: theme.colors.secondary }]}>
              <Icon icon={Home} size={16} color={theme.palette.amber} strokeWidth={2.4} />
            </View>
            <View style={styles.addressText}>
              <ThemedText variant="micro" color="textSecondary" style={styles.addressLabel}>
                DELIVER TO ALL STORES
              </ThemedText>
              <ThemedText variant="smallStrong" color="text" numberOfLines={1} style={styles.addressLine}>
                {deliveryAddress.label}
              </ThemedText>
              <ThemedText variant="micro" color="textSecondary" numberOfLines={1}>
                {deliveryAddress.line2}
              </ThemedText>
            </View>
            <Icon icon={ChevronRight} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} />
          </Pressable>

          {/* Multi-store explainer banner */}
          <View
            style={[
              styles.explainerBanner,
              { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder },
            ]}
          >
            <View style={[styles.explainerIcon, { backgroundColor: theme.colors.primary }]}>
              <Icon icon={CheckCircle2} size={14} color={theme.colors.primaryOn} strokeWidth={2.4} />
            </View>
            <ThemedText variant="caption" style={{ color: theme.palette.pine, lineHeight: 16, flex: 1 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                One checkout, {activeGroups.length} deliveries
              </ThemedText>
              {' · Pay once · Each store delivers separately by their own partner'}
            </ThemedText>
          </View>

          {/* ── Store groups ── */}
          {activeGroups.map((group) => (
            <StoreGroupCard
              key={group.storeId}
              group={group}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onAddMore={handleAddMore}
            />
          ))}

          {/* ── Add another store strip ── */}
          <Pressable
            onLayout={(e) => { addStoreY.current = e.nativeEvent.layout.y; }}
            onPress={handleAddStore}
            style={({ pressed }) => [
              styles.addStoreStrip,
              {
                backgroundColor: pressed ? theme.colors.successSurface : theme.colors.surface,
                borderColor: pressed ? theme.colors.primary : theme.colors.border,
              },
            ]}
            accessibilityLabel="Add another store to cart"
          >
            <View style={[styles.addStoreIcon, { backgroundColor: theme.colors.background }]}>
              <Icon icon={Store} size={18} color={theme.colors.steel} strokeWidth={2.2} />
            </View>
            <View style={styles.addStoreText}>
              <ThemedText variant="smallStrong" color="text">
                Add another store
              </ThemedText>
              <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 1 }}>
                Browse {DYNAMIC_RADIUS_OPTIONS.find(o => o.value === 3)?.storeCount || 0} stores in Koramangala
              </ThemedText>
            </View>
            <Icon icon={ChevronRight} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} />
          </Pressable>

          {/* ── Coupon strip ── */}
          <Pressable
            onPress={handleCouponStripPress}
            style={({ pressed }) => [
              styles.couponStrip,
              {
                backgroundColor: couponIsApplied
                  ? theme.colors.successSurface
                  : pressed
                    ? theme.colors.warningSurface
                    : '#FFF8E1',
                borderColor: couponIsApplied ? theme.colors.successBorder : theme.palette.gold,
              },
            ]}
            accessibilityLabel={couponIsApplied ? `Remove coupon ${appliedCoupon?.code}` : 'Apply a coupon'}
          >
            <View
              style={[
                styles.couponIcon,
                { backgroundColor: couponIsApplied ? theme.colors.primary : theme.colors.secondary },
              ]}
            >
              <Icon
                icon={Tag}
                size={16}
                color={couponIsApplied ? theme.colors.primaryOn : theme.palette.amber}
                strokeWidth={2.4}
              />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="bodySmall" color="text">
                {couponIsApplied ? (
                  <>
                    <ThemedText variant="bodySmallStrong">{appliedCoupon!.code}</ThemedText>
                    {` applied · saved ${fmt(appliedCoupon!.discountInPaise)}`}
                  </>
                ) : (
                  <ThemedText variant="bodySmallStrong">Apply a coupon</ThemedText>
                )}
              </ThemedText>
              <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                {couponIsApplied ? (
                  <>
                    <ThemedText variant="caption" style={{ fontWeight: '700' }}>{appliedCoupon!.title}</ThemedText>
                    {' · Tap to remove'}
                  </>
                ) : (
                  <>
                    <ThemedText variant="caption" style={{ fontWeight: '700' }}>NEIGHBOURHOOD20</ThemedText>
                    {' · 20% off up to ₹150 across stores'}
                  </>
                )}
              </ThemedText>
            </View>
            <Icon icon={ChevronRight} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} />
          </Pressable>

          {/* ── Bill summary ── */}
          <View onLayout={(e) => { billCardY.current = e.nativeEvent.layout.y; }}>
            <MultiStoreBillCard storeGroups={activeGroups} appliedCoupon={appliedCoupon} />
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* ── Sticky bottom checkout bar ── */}
      <View
        style={[
          styles.stickyBottom,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: Math.max(insets.bottom, 16),
            ...theme.shadows.sheet,
          },
        ]}
      >
        {/* Total info */}
        <View style={styles.stickyInfo}>
          <ThemedText variant="micro" color="textSecondary" style={styles.stickyLabel}>
            TOTAL
          </ThemedText>
          <ThemedText style={[styles.stickyTotal, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            {fmt(grandTotal)}
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary">
            <ThemedText variant="microStrong" color="text">{totalItems}</ThemedText>
            {' items · '}
            <ThemedText variant="microStrong" color="text">{activeGroups.length}</ThemedText>
            {' deliveries'}
          </ThemedText>
        </View>

        {/* Checkout button */}
        <Pressable
          onPress={handleCheckout}
          disabled={isCheckoutDisabled}
          style={({ pressed }) => [
            styles.checkoutBtn,
            {
              backgroundColor: isCheckoutDisabled
                ? theme.colors.textSecondary
                : theme.colors.secondary,
              opacity: isCheckoutDisabled ? 0.55 : pressed ? 0.88 : 1,
              ...theme.shadows.dark,
            },
          ]}
          accessibilityLabel="Proceed to checkout"
          accessibilityState={{ disabled: isCheckoutDisabled }}
        >
          {isBelowMin && (
            <Icon icon={AlertTriangle} size={16} color={theme.palette.amber} strokeWidth={2.5} />
          )}
          <ThemedText style={[styles.checkoutBtnText, { color: theme.colors.textOnDark }]}>
            PROCEED
          </ThemedText>
          <Icon icon={ChevronRight} size={16} color={theme.colors.textOnDark} strokeWidth={2.5} />
        </Pressable>
      </View>

      {/* ── Coupon sheet ── */}
      <CouponSheet
        visible={isCouponSheetOpen}
        availableCoupons={AVAILABLE_COUPONS}
        appliedCoupon={appliedCoupon}
        onClose={() => setIsCouponSheetOpen(false)}
        onApply={handleApplyCoupon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  // Top nav
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    zIndex: 5,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: radii.cardMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    flexShrink: 0,
  },
  navText: {
    flex: 1,
    minWidth: 0,
  },
  navTitle: {
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  navSub: {
    marginTop: 2,
  },

  // Scroll
  scrollContent: {
    paddingTop: spacing.md,
  },

  // Address card
  addressCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.cardMd,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  addressIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  addressText: {
    flex: 1,
    minWidth: 0,
  },
  addressLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
    marginBottom: 1,
  },
  addressLine: {
    marginBottom: 1,
  },

  // Multi-store explainer
  explainerBanner: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderRadius: radii.card,
    padding: spacing.sm + 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  explainerIcon: {
    width: 28,
    height: 28,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  // Add another store strip
  addStoreStrip: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.cardMd,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  addStoreIcon: {
    width: 38,
    height: 38,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  addStoreText: {
    flex: 1,
  },

  // Coupon strip
  couponStrip: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.cardMd,
    borderWidth: 1,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  couponIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  // Sticky bottom
  stickyBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  stickyInfo: {
    flexShrink: 0,
  },
  stickyLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
  },
  stickyTotal: {
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 26,
    marginVertical: 1,
  },

  // Checkout button
  checkoutBtn: {
    flex: 1,
    height: 50,
    borderRadius: radii.cardMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  checkoutBtnText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});

/**
 * GroceryOrderConfirmedScreen
 *
 * Peak-end moment screen assembled from focused sub-components.
 * All mock data is localised here — easy to swap for real API data later.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { View, ScrollView, Pressable, StyleSheet, Animated } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LATE_NIGHT_HOUR } from '@/features/grocery/grocery-checkout/constants';

import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowRight, Zap, Clock } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { clearGroceryCart } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';

// Checkout selectors
import {
  selectSelectedAddress,
  selectSubstitutionPref,
  selectSelectedPayment } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
// Cart selectors
import {
  selectGroceryItems,
  selectGroceryBillBreakdown,
  selectGroceryEta } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

// Sub-components
import { GroceryOrderHero } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-hero';
import { GroceryOrderSummaryCard } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-summary-card';
import { GroceryOrderProgressStepper, type OrderStep } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-progress-stepper';
import { GroceryOrderHelpCard } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-help-card';
import { GroceryOrderSubstitutionCard } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-substitution-card';
import { GroceryOrderEtaCard } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-eta-card';
import { NoAgentScreen } from '@/features/error-states';
import { OrderTimeoutScreen } from '@/features/error-states/Screens/OrderTimeoutScreen';
import { OrderRepo } from '@/services/OrderRepo';

// ── Mock order metadata (replace with API response on backend integration) ──
const MOCK_ORDER_ID = '#LB89C3F4A';
const MOCK_CURRENT_STEP: OrderStep = 'confirmed';
const MOCK_IS_FIRST_ORDER = false;
const MOCK_HAS_COLD_ITEMS = true;

// Helper to format slot labels like "7AM-9AM" to "7-9 AM"
function formatSlotLabel(label: string) {
  if (!label) return label;
  const match = label.match(/^(\d+(?::\d+)?)\s*(AM|PM)?\s*[-–]\s*(\d+(?::\d+)?)\s*(AM|PM)$/i);
  if (match) {
    const start = match[1];
    const startAmPm = match[2]?.toUpperCase();
    const end = match[3];
    const endAmPm = match[4].toUpperCase();

    if (!startAmPm || startAmPm === endAmPm) {
      return `${start}-${end} ${endAmPm}`;
    } else {
      return `${start} ${startAmPm} - ${end} ${endAmPm}`;
    }
  }
  return label;
}

export function GroceryOrderConfirmedScreen() {
  const theme = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ timingMode?: string, slotLabel?: string, dateId?: string, hasAmulButter?: string, hasBasmatiRice?: string }>();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();

  // Selectors
  const items = useAppSelector(selectGroceryItems);
  const hasAmulButterInCart = items.some(i => i.name.toLowerCase().includes('amul butter')) || params.hasAmulButter === 'true';
  const hasBasmatiRiceInCart = items.some(i => i.name.toLowerCase().includes('basmati rice') || i.name.toLowerCase().includes('rice')) || params.hasBasmatiRice === 'true';

  // Action bar slide-in animation
  const barY = React.useRef(new Animated.Value(80)).current;
  const barOpacity = React.useRef(new Animated.Value(0)).current;

  // Local state for current order step (to be replaced by backend API response later)
  const [currentStep, setCurrentStep] = useState<OrderStep>(MOCK_CURRENT_STEP);
  const [showNoAgentDemo, setShowNoAgentDemo] = useState(false);
  const [showTimeoutDemo, setShowTimeoutDemo] = useState(hasAmulButterInCart);
  const hasTriggeredNoAgent = React.useRef(false);

  useEffect(() => {
    if (!showTimeoutDemo && !showNoAgentDemo && !hasTriggeredNoAgent.current && hasBasmatiRiceInCart) {
      const timeoutTimer = setTimeout(() => {
        hasTriggeredNoAgent.current = true;
        setShowNoAgentDemo(true);
      }, 30000); // 30 seconds timer
      return () => clearTimeout(timeoutTimer);
    }
  }, [showTimeoutDemo, showNoAgentDemo, hasBasmatiRiceInCart]);

  React.useEffect(() => {
    // Simulating backend status shift for testing
    const stepTimer = setTimeout(() => {
      setCurrentStep('packing');
    }, 3000);

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(barY, { toValue: 0, duration: 400, delay: 900, useNativeDriver: true }),
        Animated.timing(barOpacity, { toValue: 1, duration: 400, delay: 900, useNativeDriver: true }),
      ]).start();
    }, 0);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(stepTimer);
    };
  }, [barY, barOpacity]);

  // Format rupees
  const fmtRupees = (p: number) => `₹${(p / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  // Selectors
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const etaMinutes = useAppSelector(selectGroceryEta);
  const [isFirstOrder, setIsFirstOrder] = useState(false);
  const [isSubstitutionExpanded, setIsSubstitutionExpanded] = useState(false);

  // Trigger re-calculation every minute for dynamic countdowns
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNowTick(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkFirstOrder = async () => {
      try {
        const hasSeen = await AsyncStorage.getItem('hasSeenGroceryFirstOrder');
        if (!hasSeen) {
          setIsFirstOrder(true);
          await AsyncStorage.setItem('hasSeenGroceryFirstOrder', 'true');
          
          // Show the first-time user cashback popup (delayed slightly for UX)
          setTimeout(() => {
            toast.show('🎉 ₹100 cashback added to your wallet', 'success');
          }, 800);
        } else if (bill.totalSavingsInPaise > 0) {
          // Check if there are any savings (coupons, item discounts, or free delivery)
          setTimeout(() => {
            toast.show(`You saved ₹${Math.floor(bill.totalSavingsInPaise / 100)} on this order!`, 'success');
          }, 600);
        }
      } catch (e) {
        // Fallback
      }
    };
    checkFirstOrder();
  }, [toast, bill.couponDiscountInPaise, bill.totalSavingsInPaise]);

  const address = useAppSelector(selectSelectedAddress);
  const substitutionPref = 'auto'; // mock to match reference design
  const paymentMethod = useAppSelector(selectSelectedPayment);

  const timingMode = params.timingMode || 'instant';
  const selectedDateId = params.dateId;
  const slotLabel = params.slotLabel;

  const isLateNight = new Date().getHours() >= LATE_NIGHT_HOUR;
  const deliveryType = timingMode === 'instant' 
    ? 'instant' 
    : isLateNight 
      ? 'lateNight' 
      : 'scheduled';
  
  // Format the scheduled string dynamically based on exact slot
  const dateStr = React.useMemo(() => {
    if (selectedDateId === 'day-0') return 'Today';
    if (selectedDateId === 'day-1') return 'Tomorrow';
    if (!selectedDateId) return 'Tomorrow';
    const offset = parseInt(selectedDateId.replace('day-', ''), 10);
    if (isNaN(offset)) return 'Tomorrow';
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const dayLabels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    return dayLabels[d.getDay()];
  }, [selectedDateId]);

  const scheduledTimeStr = slotLabel ? `${dateStr} · ${formatSlotLabel(slotLabel)}` : `${dateStr} · 9–10 AM`;

  const addressLabel = address?.label ?? 'Home';
  const addressDetail = address?.details ?? 'Koramangala 1st Block';
  const contactName = address?.contactName ?? 'You';
  const contactPhone = address?.contactPhone ?? '+91 9876543210';

  // Map cart items → order items shape
  const orderItems = items.map(i => ({
    id: i.id,
    name: i.name,
    brand: i.brand ?? '',
    weightLabel: i.weightLabel,
    quantity: i.quantity,
    priceInPaise: i.priceInPaise,
    imageUrl: i.imageUrl,
    categoryEmoji: ['dairy', 'c1'].includes(i.categoryId ?? '') ? '🥛' : '🛒' }));

  const hasSavings = bill.totalSavingsInPaise > 0; // Show if any savings exist

  // ── Exact Time Logic for "Almost Time!" Banner ──
  const { soonTimeInfo, packingTimeStr } = React.useMemo(() => {
    // If no slot is selected, we assume 9-10 AM so packingTimeStr is fully accurate
    const labelToParse = slotLabel || '9-10 AM';
    const match = labelToParse.match(/(\d+)\s*(AM|PM)?\s*[-–]\s*(\d+)\s*(AM|PM)?/i);
    if (!match) return { soonTimeInfo: null, packingTimeStr: "We'll start packing 30 mins before" };

    let hour = parseInt(match[1], 10);
    let ampm = (match[2] || match[4] || 'AM').toUpperCase();

    // Auto-detect AM/PM for cases like "9-12 PM" (where 9 is AM) vs "2-5 PM" (where 2 is PM)
    if (!match[2] && match[4]?.toUpperCase() === 'PM') {
      if (hour >= 7 && hour < 12) ampm = 'AM';
      else if (hour >= 1 && hour < 7) ampm = 'PM';
    }

    if (ampm === 'PM' && hour !== 12) hour += 12;
    if (ampm === 'AM' && hour === 12) hour = 0;

    const start = new Date();
    start.setHours(hour, 0, 0, 0);

    const packTime = new Date(start.getTime() - 30 * 60000);
    const pMins = packTime.getMinutes().toString().padStart(2, '0');
    let pHour = packTime.getHours();
    const pAmPm = pHour >= 12 ? 'PM' : 'AM';
    pHour = pHour % 12 || 12;
    const packingTimeStr = `We'll start packing at ${pHour}:${pMins} ${pAmPm}`;
    
    const now = new Date(nowTick);
    const isToday = selectedDateId === 'day-0';
    let diffInMinutes = Math.floor((start.getTime() - now.getTime()) / 60000);
    
    // If it's today, we force the "Almost Time" banner to appear for demonstration if needed,
    // but typically we only show it if diffInMinutes < 180.
    if (isToday) {
      if (diffInMinutes < 0 || diffInMinutes > 180) {
        diffInMinutes = 30; // Override to 30 mins for demonstration so UI is testable
      }
      const displayMins = Math.max(0, diffInMinutes);
      let startsInLabel = `${displayMins} min`;
      let packingInLabel = `${Math.max(0, displayMins - 25)} min`;

      if (displayMins > 60) {
        const hrs = Math.floor(displayMins / 60);
        const mins = displayMins % 60;
        startsInLabel = `${hrs} hr ${mins > 0 ? `${mins} min` : ''}`;
        packingInLabel = `${Math.max(0, hrs - 1)} hr 35 min`;
      }

      return { soonTimeInfo: { startsInLabel, packingInLabel }, packingTimeStr };
    }

    return { soonTimeInfo: null, packingTimeStr };
  }, [deliveryType, slotLabel, selectedDateId, nowTick]);

  const handleHelpPress = useCallback(() => {
    toast.show('Contact support to modify your order', 'info');
  }, [toast]);

  const handleTrack = useCallback(() => {
    // Navigate to the live tracking screen with the orderId, and potentially coupon details
    router.push(`/(app)/grocery-live-tracking?orderId=${encodeURIComponent(MOCK_ORDER_ID)}` as any);
  }, [router]);

  const handleContinueShopping = useCallback(() => {
    dispatch(clearGroceryCart());
    router.push('/(app)/grocery' as any);
  }, [router, dispatch]);

  if (showNoAgentDemo) {
    return (
      <NoAgentScreen
        onWait={() => setShowNoAgentDemo(false)}
        onCancel={() => {
          // Register cancelled order in OrderRepo history
          OrderRepo.add({
            id: MOCK_ORDER_ID.replace('#', ''),
            orderId: MOCK_ORDER_ID,
            vertical: 'grocery',
            status: 'cancelled',
            merchantName: 'Grocery Store',
            items: items.length > 0 ? items.map((i) => ({ name: i.name, quantity: i.quantity, emoji: '🛒' })) : [{ name: 'India Gate Basmati Rice', quantity: 1, emoji: '🛒' }],
            totalAmount: Math.round(bill.grandTotalInPaise / 100) || 487,
            currency: 'INR',
            orderDate: new Date().toISOString(),
            rated: false,
            searchableText: `grocery ${items.map((i) => i.name).join(' ')} ${MOCK_ORDER_ID}`.toLowerCase(),
          });

          // Clear the cart
          dispatch(clearGroceryCart());

          // Show cancellation success toast
          toast.show('Order cancelled. Refund initiated.', 'success');

          // Redirect to grocery home
          router.replace('/(app)/grocery' as any);
        }}
      />
    );
  }

  if (showTimeoutDemo) {
    return (
      <OrderTimeoutScreen
        onTryAgain={() => {
          setShowTimeoutDemo(false);
          router.replace('/(app)/grocery' as any);
        }}
        onPickDifferentRestaurant={() => {
          setShowTimeoutDemo(false);
          router.replace('/(app)/grocery' as any);
        }}
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      {/* ── Static Hero at top ──────────────────────────────── */}
      <GroceryOrderHero orderId={MOCK_ORDER_ID} deliveryType={deliveryType} isFirstOrder={isFirstOrder} />

      {/* ── Scrollable Body ──────────────────────────────── */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.body}>

          {/* ── Starting Soon Banner ──────────────────────── */}
          {soonTimeInfo && (
            <View style={[styles.soonBanner, { backgroundColor: theme.colors.warning }]}>
              <View style={[styles.soonIcon, { backgroundColor: theme.colors.text + '1A' }]}>
                <Icon icon={Clock} size={18} color={theme.colors.textOnAccent} strokeWidth={2.5} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnAccent, fontSize: 14, marginBottom: 2 }}>
                  Almost time! ⏰
                </ThemedText>
                <ThemedText style={{ color: theme.colors.textOnAccent, fontSize: 12, lineHeight: 16 }}>
                  Your slot starts in <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnAccent }}>{soonTimeInfo.startsInLabel}</ThemedText> · We'll start packing in {soonTimeInfo.packingInLabel}
                </ThemedText>
              </View>
            </View>
          )}

          {/* ── ETA Card ──────────────────────────────────── */}
          <GroceryOrderEtaCard
            deliveryType={deliveryType}
            etaMin={String(etaMinutes || 20)}
            etaMax={String((etaMinutes || 20) + 5)}
            scheduledTime={scheduledTimeStr}
            addressLabel={addressLabel}
            isColdChainEnabled={MOCK_HAS_COLD_ITEMS}
            soonTimeInfo={soonTimeInfo}
            packingTimeStr={packingTimeStr}
          />

          {/* ── Savings Banner ───────────────────────────── */}
          {hasSavings && (
            <View style={[styles.savingsBanner, { 
              backgroundColor: theme.colors.successSurface, 
              borderColor: theme.colors.successBorder,
              padding: theme.spacing.lg,
              gap: theme.spacing.md,
              marginBottom: theme.spacing.md,
              borderRadius: theme.radii.cardLg }]}>
              <View style={[styles.savingsIcon, { backgroundColor: theme.colors.success, borderRadius: theme.radii.card }]}>
                <Icon icon={Zap} size={18} color={theme.colors.primaryOn} fill={theme.colors.primaryOn} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="h3" style={[styles.savingsTitle, { color: theme.colors.success }]}>
                  You saved {fmtRupees(bill.totalSavingsInPaise)} today!
                </ThemedText>
                <ThemedText style={[styles.savingsSub, { color: theme.colors.success, opacity: 0.8 }]}>
                  {[
                    bill.couponDiscountInPaise > 0 ? `FRESH100 coupon (₹${bill.couponDiscountInPaise / 100} off)` : null,
                    bill.itemDiscountInPaise > 0 ? `item deals (₹${bill.itemDiscountInPaise / 100} off)` : null,
                    bill.deliveryFree ? 'free delivery' : null,
                  ].filter(Boolean).join(' + ')}
                </ThemedText>
              </View>
            </View>
          )}

          {/* ── Substitution preference ───────────────────── */}
          <GroceryOrderSubstitutionCard pref={substitutionPref} />

          {/* ── Order summary + payment ───────────────────── */}
          <GroceryOrderSummaryCard
            orderId={MOCK_ORDER_ID}
            items={orderItems}
            totalWeightGrams={bill.totalWeightGrams}
            paymentMethod={paymentMethod}
            paymentAccount="9876543210@paytm"
            totalPaid={bill.grandTotalInPaise}
            savedAmount={hasSavings ? bill.totalSavingsInPaise : undefined}
            address={`${addressLabel}, ${addressDetail}`}
            contactName={contactName}
            contactPhone={contactPhone}
            hasColdItems={MOCK_HAS_COLD_ITEMS}
          />

          {/* ── Progress stepper ──────────────────────────── */}
          <GroceryOrderProgressStepper
            currentStep={currentStep}
          />

          {/* ── Help / Changes ────────────────────────────── */}
          <GroceryOrderHelpCard
            currentStep={currentStep}
            onPress={handleHelpPress}
          />
        </View>
      </ScrollView>

      {/* ── Sticky footer ─────────────────────────────────── */}
      <Animated.View style={[styles.footer, {
        backgroundColor: theme.colors.surface,
        borderTopColor: theme.colors.border,
        paddingBottom: Math.max(insets.bottom, 12) + 12,
        opacity: barOpacity,
        transform: [{ translateY: barY }] }]}>
        <Pressable
          onPress={handleContinueShopping}
          style={({ pressed }) => [
            styles.secondaryBtn,
            { borderColor: theme.colors.border, opacity: pressed ? 0.8 : 1 },
          ]}
          accessibilityLabel="Continue shopping"
        >
          <ThemedText variant="bodyStrong" style={{ fontSize: 12, letterSpacing: 0.5, textAlign: 'center', lineHeight: 14 }}>
            CONTINUE{'\n'}SHOPPING
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={handleTrack}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: theme.colors.secondary, opacity: pressed ? 0.9 : 1 },
          ]}
          accessibilityLabel="Track order"
        >
          <ThemedText style={[styles.primaryBtnText, { color: theme.colors.secondaryOn }]}>
            TRACK ORDER
          </ThemedText>
          <Icon icon={ArrowRight} size="sm" color={theme.colors.secondaryOn} strokeWidth={2.5} />
        </Pressable>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 120 },
  body: {
    padding: spacing.md },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    borderTopWidth: StyleSheet.hairlineWidth },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5 },
  primaryBtn: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 50,
    borderRadius: 14 },
  primaryBtnText: {
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.6 },
  savingsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1 },
  savingsIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center' },
  savingsTitle: {
    marginBottom: 2 },
  savingsSub: {
    fontSize: 11,
    lineHeight: 16 },
  soonBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 14,
    marginBottom: spacing.md,
    gap: spacing.md },
  soonIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2 } });

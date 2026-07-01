import React, { useEffect, useRef, useCallback, useState } from 'react';
import {
  View, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon, ArrowLeft, ChevronRight, AlertCircle, ArrowRight } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';
import { selectGroceryItems } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { PaymentDeclinedScreen, BadAddressScreen, NetworkOfflineScreen } from '@/features/error-states';

// Checkout slice
import {
  setStep,
  selectAddress,
  setProcessing,
  setPaymentFailed,
  clearPaymentFailure,
  resetGroceryCheckout } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';

// Selectors
import {
  selectCheckoutStep,
  selectIsOutOfRange,
  selectIsCheckoutValid,
  selectIsCodDisabled,
  selectSelectedPayment,
  selectSelectedAddress,
  selectIsProcessing,
  selectPaymentFailed,
  selectPaymentFailMessage,
  selectStoreUnserviceable,
  selectSlotExpired,
  selectCouponExpiredCode,
  selectGroceryCheckoutBill,
  selectTimingMode,
  selectSelectedDateId,
  selectSelectedSlotObject } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';

// Components
import { GroceryAddressCard } from '@/features/grocery/grocery-checkout/components/grocery-address-card';
import { GroceryDeliveryTimingCard } from '@/features/grocery/grocery-checkout/components/grocery-delivery-timing-card';
import { GroceryBillSummaryCard } from '@/features/grocery/grocery-checkout/components/grocery-bill-summary-card';
import { GroceryDeliveryContextCard } from '@/features/grocery/grocery-checkout/components/grocery-delivery-context-card';
import { GrocerySubstitutionCard } from '@/features/grocery/grocery-checkout/components/grocery-substitution-card';
import { GroceryPaymentMethodsCard } from '@/features/grocery/grocery-checkout/components/grocery-payment-methods-card';
import { MOCK_GROCERY_ADDRESSES, MAX_GROCERY_RADIUS_KM } from '@/features/grocery/grocery-checkout/constants';

// API
import { usePlaceGroceryOrderMutation } from '@/features/grocery/grocery-checkout/services/grocery-checkout-api';

export function GroceryCheckoutScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const [isOffline, setIsOffline] = useState(false);

  // ── State ────────────────────────────────────────────────────────────────
  const [showPaymentFailedDemo, setShowPaymentFailedDemo] = useState(false);
  const [showBadAddressDemo, setShowBadAddressDemo] = useState(false);

  const currentStep = useAppSelector(selectCheckoutStep);

  const isOutOfRange = useAppSelector(selectIsOutOfRange);
  const isCheckoutValid = useAppSelector(selectIsCheckoutValid);
  const isCodDisabled = useAppSelector(selectIsCodDisabled);
  const selectedPayment = useAppSelector(selectSelectedPayment);
  const selectedAddress = useAppSelector(selectSelectedAddress);
  const isProcessing = useAppSelector(selectIsProcessing);
  const paymentFailed = useAppSelector(selectPaymentFailed);
  const paymentFailMessage = useAppSelector(selectPaymentFailMessage);
  const storeUnserviceable = useAppSelector(selectStoreUnserviceable);
  const slotExpired = useAppSelector(selectSlotExpired);
  const couponExpiredCode = useAppSelector(selectCouponExpiredCode);
  const bill = useAppSelector(selectGroceryCheckoutBill);
  const timingMode = useAppSelector(selectTimingMode);
  const selectedDateId = useAppSelector(selectSelectedDateId);
  const selectedSlotObj = useAppSelector(selectSelectedSlotObject);
  const cartItems = useAppSelector(selectGroceryItems);

  const [placeOrder] = usePlaceGroceryOrderMutation();

  // ── Derived ──────────────────────────────────────────────────────────────
  const fmtRupees = (p: number) =>
    `₹${(p / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const paymentMethodNames: Record<string, string> = {
    upi: 'UPI', card: 'Card', netbanking: 'Net Banking', wallet: 'Wallet', cod: 'COD' };

  // ── Edge case: slot expiry → route back to Step 1 ────────────────────────
  useEffect(() => {
    if (slotExpired && currentStep === 2) {
      toast.show('Slot now full. Please pick another.', 'error');
      dispatch(setStep(1));
    }
  }, [slotExpired, currentStep, dispatch, toast]);

  // ── Edge case: coupon expired → inline alert ─────────────────────────────
  useEffect(() => {
    if (couponExpiredCode) {
      toast.show(`Coupon ${couponExpiredCode} has expired. Bill updated.`, 'error');
    }
  }, [couponExpiredCode, toast]);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleBack = useCallback(() => {
    if (currentStep === 2) {
      dispatch(setStep(1));
      setTimeout(() => scrollViewRef.current?.scrollTo({ y: 0, animated: true }), 0);
    } else {
      router.back();
    }
  }, [currentStep, dispatch, router]);

  const handleProceed = useCallback(async () => {
    const hasAmulButter = cartItems.some(i => i.name.toLowerCase().includes('amul butter'));
    const hasBasmatiRice = cartItems.some(i => i.name.toLowerCase().includes('basmati rice') || i.name.toLowerCase().includes('rice'));
    const isAllowed = isCheckoutValid || (hasAmulButter && isOutOfRange);
    if (!isAllowed || !selectedAddress) return;

    // Step 1 → Step 2
    if (currentStep === 1) {
      if (hasAmulButter && isOutOfRange) {
        setShowBadAddressDemo(true);
        return;
      }
      dispatch(setStep(2));
      setTimeout(() => scrollViewRef.current?.scrollTo({ y: 0, animated: true }), 0);
      return;
    }

    // Scenario 1: Amul Butter + Net Banking payment decline simulation
    if (hasAmulButter && selectedPayment === 'netbanking') {
      setShowPaymentFailedDemo(true);
      return;
    }

    // Step 2: COD cap guard
    if (selectedPayment === 'cod' && isCodDisabled) {
      toast.show('Cash on Delivery is disabled for orders above ₹2,000.', 'error');
      return;
    }

    // Step 2: Double-tap prevention — disable immediately
    dispatch(setProcessing(true));
    dispatch(clearPaymentFailure());

    try {
      const result = await placeOrder({
        timingMode,
        selectedSlotLabel: selectedSlotObj?.label ?? null,
        selectedPayment,
        substitutionPref: 'ask',
        address: {
          type: selectedAddress.type,
          label: selectedAddress.label,
          details: selectedAddress.details,
          contactName: selectedAddress.contactName,
          contactPhone: selectedAddress.contactPhone },
        items: cartItems.map((i) => ({
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          priceInPaise: i.priceInPaise,
          weightGrams: i.weightGrams,
          imageUrl: i.imageUrl })),
        totalToPayInPaise: bill.checkoutGrandTotalInPaise }).unwrap();

      toast.show('Order placed successfully!', 'success');
      
      const routeParams = {
        timingMode,
        slotLabel: selectedSlotObj?.label || '',
        dateId: selectedDateId || '',
        hasAmulButter: hasAmulButter ? 'true' : 'false',
        hasBasmatiRice: hasBasmatiRice ? 'true' : 'false'
      };
      
      dispatch(resetGroceryCheckout());
      router.replace({
        pathname: '/(app)/grocery-order-confirmed',
        params: routeParams } as any);
    } catch {
      // Payment failure — stay on Step 2, show banner, allow retry
      dispatch(setPaymentFailed('Payment failed. Please try again or use a different method.'));
    }
  }, [
    isCheckoutValid, selectedAddress, currentStep, selectedPayment, isCodDisabled,
    timingMode, selectedDateId, selectedSlotObj, cartItems, bill, dispatch, placeOrder, router, toast,
  ]);

  // ── Render ───────────────────────────────────────────────────────────────
  if (isOffline) {
    return (
      <NetworkOfflineScreen
        onTryReconnecting={() => setIsOffline(false)}
      />
    );
  }

  if (showPaymentFailedDemo) {
    return (
      <PaymentDeclinedScreen
        onTryDifferentMethod={() => setShowPaymentFailedDemo(false)}
        onRetrySameCard={() => {
          toast.show('Retrying payment authorization...', 'success');
        }}
      />
    );
  }

  if (showBadAddressDemo) {
    return (
      <BadAddressScreen
        onPickDifferentAddress={() => {
          setShowBadAddressDemo(false);
          dispatch(setStep(1));
        }}
      />
    );
  }

  const hasAmulButter = cartItems.some(i => i.name.toLowerCase().includes('amul butter'));

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.surface }}>
      {/* ── Top nav ───────────────────────────────────────────────────── */}
      <View style={{ backgroundColor: theme.colors.surface, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.lg }}>
        <Row align="center" gap="md">
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [
              styles.backBtn,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.background,
                opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h1" color="text">Checkout</ThemedText>
            <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2 }}>
              Step <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>{currentStep}</ThemedText> of 2 ·{' '}
              {currentStep === 1 ? 'Address & Delivery time' : 'Payment & Substitution'}
            </ThemedText>
          </View>
          <Pressable
            onPress={() => setIsOffline(true)}
            style={({ pressed }) => [
              {
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                backgroundColor: theme.colors.dangerSurface,
                opacity: pressed ? 0.8 : 1,
              }
            ]}
          >
            <ThemedText variant="captionStrong" style={{ color: theme.colors.danger }}>
              Set Offline
            </ThemedText>
          </Pressable>
        </Row>
        {/* Progress bar */}
        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: currentStep === 1 ? theme.colors.text : theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: currentStep === 2 ? theme.colors.text : theme.colors.border }]} />
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: 240 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Edge case: store unserviceable on Step 2 ──────────────── */}
          {storeUnserviceable && currentStep === 2 && (
            <Row
              align="flex-start"
              gap="md"
              style={[styles.errorBanner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}
            >
              <View style={[styles.errorIcon, { backgroundColor: theme.colors.danger }]}>
                <Icon icon={AlertCircle} size={18} color={theme.colors.textOnDark} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" color="danger">Outside delivery radius</ThemedText>
                <ThemedText variant="caption" color="danger" style={{ marginTop: 2, marginBottom: spacing.sm }}>
                  Store availability changed. Your address is no longer serviceable.
                </ThemedText>
                <Pressable
                  onPress={() => {
                    dispatch(selectAddress('home'));
                    dispatch(setStep(1));
                  }}
                  style={{ backgroundColor: theme.colors.danger, paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.md, alignSelf: 'flex-start' }}
                >
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.textOnDark }}>
                    Change Address
                  </ThemedText>
                </Pressable>
              </View>
            </Row>
          )}

          {/* ── Edge case: outside radius on Step 1 ───────────────────── */}
          {isOutOfRange && selectedAddress && currentStep === 1 && (
            <Row
              align="flex-start"
              gap="md"
              style={[styles.errorBanner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}
            >
              <View style={[styles.errorIcon, { backgroundColor: theme.colors.danger }]}>
                <Icon icon={AlertCircle} size={18} color={theme.colors.textOnDark} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" color="danger">
                  Outside grocery delivery radius
                </ThemedText>
                <ThemedText variant="caption" color="danger" style={{ marginTop: 2, marginBottom: spacing.sm }}>
                  This address is <ThemedText variant="captionStrong">{selectedAddress.distanceKm} km</ThemedText> from our nearest dark store. Grocery delivers within {MAX_GROCERY_RADIUS_KM} km.
                </ThemedText>
                <Pressable
                  onPress={() => dispatch(selectAddress('home'))}
                  style={{ backgroundColor: theme.colors.danger, paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.md, alignSelf: 'flex-start' }}
                >
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.textOnDark }}>
                    Change Address
                  </ThemedText>
                </Pressable>
              </View>
            </Row>
          )}

          {/* ── Edge case: payment failure banner ────────────────────── */}
          {paymentFailed && currentStep === 2 && (
            <Row
              align="flex-start"
              gap="md"
              style={[styles.errorBanner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}
            >
              <View style={[styles.errorIcon, { backgroundColor: theme.colors.danger }]}>
                <Icon icon={AlertCircle} size={18} color={theme.colors.textOnDark} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" color="danger">Transaction Failed</ThemedText>
                <ThemedText variant="caption" color="danger" style={{ marginTop: 2 }}>
                  {paymentFailMessage || 'Something went wrong. Please try again.'}
                </ThemedText>
              </View>
            </Row>
          )}

          {/* ── Edge case: coupon expired ────────────────────────────── */}
          {couponExpiredCode && (
            <Row
              align="center"
              gap="sm"
              style={{
                backgroundColor: theme.colors.warningSurface,
                padding: 10,
                borderRadius: radii.lg,
                marginBottom: spacing.md,
                borderWidth: 1,
                borderColor: theme.colors.warningBorder }}
            >
              <Icon icon={AlertCircle} size={14} color={theme.colors.warning} />
              <ThemedText variant="captionStrong" style={{ color: theme.colors.warning, flex: 1 }}>
                Coupon {couponExpiredCode} has expired. Bill has been updated.
              </ThemedText>
            </Row>
          )}

          {/* ── Step 1: Address & Delivery ────────────────────────────── */}
          {currentStep === 1 && (
            <>
              <GroceryAddressCard />
              <GroceryDeliveryTimingCard />
              <GroceryBillSummaryCard />
            </>
          )}

          {/* ── Step 2: Payment & Substitution ────────────────────────── */}
          {currentStep === 2 && (
            <>
              <GroceryDeliveryContextCard />
              <GrocerySubstitutionCard />
              <GroceryPaymentMethodsCard />
              <GroceryBillSummaryCard />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ── Sticky bottom action bar ──────────────────────────────────── */}
      <View
        style={[
          styles.actionBar,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: Math.max(24, insets.bottom + 8),
            ...theme.shadows.sheet },
        ]}
      >
        <Row align="center" gap="md">
          <View style={styles.totalBlock}>
            <ThemedText variant="caption" color="textMuted" style={styles.totalLabel}>
              {currentStep === 1 ? 'TOTAL' : 'PAY'}
            </ThemedText>
            <ThemedText variant="h1" color="text">
              {fmtRupees(bill.checkoutGrandTotalInPaise)}
            </ThemedText>
            {currentStep === 2 && (
              <ThemedText variant="caption" color="primary" style={{ fontWeight: '700', marginTop: 2 }}>
                via {paymentMethodNames[selectedPayment] || 'UPI'}
              </ThemedText>
            )}
          </View>
          <Button
            title={
              currentStep === 1
                ? 'CONTINUE TO PAYMENT'
                : isProcessing
                  ? 'Processing...'
                  : `PAY ${fmtRupees(bill.checkoutGrandTotalInPaise)}`
            }
            variant="ink"
            size="lg"
            loading={isProcessing}
            disabled={
              (!isCheckoutValid && !(hasAmulButter && isOutOfRange)) ||
              isProcessing ||
              (currentStep === 2 && selectedPayment === 'cod' && isCodDisabled) ||
              storeUnserviceable
            }
            onPress={handleProceed}
            rightIcon={!isProcessing ? ChevronRight : undefined}
            style={{ flex: 1, height: 52 }}
          />
        </Row>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radii.card },
  stepProgress: {
    flexDirection: 'row',
    height: 4,
    marginTop: spacing.lg,
    marginHorizontal: -16 },
  stepBar: { flex: 1 },
  actionBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth },
  totalBlock: { flexShrink: 0 },
  totalLabel: {
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    fontWeight: '600' },
  errorBanner: {
    padding: spacing.md,
    borderRadius: 14,
    marginBottom: spacing.md,
    borderWidth: 1 },
  errorIcon: {
    width: 32,
    height: 32,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center' } });

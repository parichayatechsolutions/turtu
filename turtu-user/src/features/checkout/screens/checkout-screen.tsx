import React, { useState, useEffect, useMemo } from 'react';
import {
  View, ScrollView, Pressable, Alert, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon, ArrowLeft, Clock, Store, Home, ChevronRight, AlertCircle } from '@/icons';
import { useTheme } from '@/theme';
import { useAppSelector } from '@/store/hooks';
import { selectCartItems, selectBillBreakdown, selectRestaurantName, selectEtaMinutes } from '@/features/cart/store/selectors';
import { useToast } from '@/components/ui/toast';

import { CheckoutStep, TimingMode, PaymentMethod } from '@/features/checkout/types';
import { MAX_DELIVERY_RADIUS_KM, MOCK_ADDRESSES, MOCK_TIME_SLOTS } from '@/features/checkout/constants';
import { DeliveryAddressCard } from '@/features/checkout/components/delivery-address-card';
import { DeliveryTimingCard } from '@/features/checkout/components/delivery-timing-card';
import { PaymentMethodsCard } from '@/features/checkout/components/payment-methods-card';
import { BillSummaryCard } from '@/features/checkout/components/bill-summary-card';
import { DeliveryPreferencesCard } from '@/features/checkout/components/delivery-preferences-card';
import { usePlaceOrderMutation } from '@/features/checkout/services/checkout-api';

// ── Debounce hook ─────────────────────────────────────────────────────────────

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ── Screen ────────────────────────────────────────────────────────────────────

export function CheckoutScreen() {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  const insets = useSafeAreaInsets();

  const bill = useAppSelector(selectBillBreakdown);
  const cartItems = useAppSelector(selectCartItems);
  const restaurantName = useAppSelector(selectRestaurantName) || 'Restaurant';
  const etaMinutes = useAppSelector(selectEtaMinutes);

  const [placeOrder, { isLoading: isProcessingPayment }] = usePlaceOrderMutation();

  // ── Form state ────────────────────────────────────────────────────────────
  const [currentStep, setCurrentStep] = useState<CheckoutStep>(1);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [timingMode, setTimingMode] = useState<TimingMode>('now');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [isContactless, setIsContactless] = useState(false);
  const [gateInstructions, setGateInstructions] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('upi');
  const [isRestaurantOffline, setIsRestaurantOffline] = useState(false);
  const [contactlessCardY, setContactlessCardY] = useState(0);
  const [deliveryFeeInPaise, setDeliveryFeeInPaise] = useState(0);

  const scrollViewRef = React.useRef<ScrollView>(null);

  const selectedAddress = useMemo(
    () => MOCK_ADDRESSES.find((a) => a.id === selectedAddressId),
    [selectedAddressId],
  );
  const debouncedAddressId = useDebounce(selectedAddressId, 500);

  // ── Delivery fee calculation (replace with RTK Query when backend ready) ──
  useEffect(() => {
    if (!debouncedAddressId) { setDeliveryFeeInPaise(0); return; }
    let cancelled = false;
    (async () => {
      await new Promise((r) => setTimeout(r, 500));
      if (cancelled) return;
      const addr = MOCK_ADDRESSES.find((a) => a.id === debouncedAddressId);
      if (addr) {
        if (bill.deliveryFree) {
          setDeliveryFeeInPaise(0);
        } else {
          setDeliveryFeeInPaise(Math.round(addr.distanceKm * 10 * 100));
        }
      }
    })();
    return () => { cancelled = true; };
  }, [debouncedAddressId, bill.deliveryFree]);

  // ── Edge case alerts on address change ───────────────────────────────────
  useEffect(() => {
    if (!selectedAddress) return;
    if (selectedAddress.isOutOfState) {
      Alert.alert(
        'Jurisdictional Boundary Notice',
        'Your selected address crosses state lines. Some items may be restricted.',
        [{ text: 'OK' }],
      );
    }
    if (selectedAddress.isRestrictedGate) {
      toast.show('Restricted area selected. Gate instructions might be required.', 'info');
    }
  }, [selectedAddress, toast]);

  useEffect(() => {
    if (isContactless && selectedAddress?.isRestrictedGate) {
      Alert.alert(
        'Restricted Access Warning',
        'Physical hand-off may still be required by building security.',
        [{ text: 'Understood' }],
      );
    }
  }, [isContactless, selectedAddress?.isRestrictedGate]);

  useEffect(() => {
    if (!isContactless) setGateInstructions('');
  }, [isContactless]);

  // ── Derived ───────────────────────────────────────────────────────────────
  const subtotalInPaise = bill.itemTotalInPaise;
  const taxesAndChargesInPaise = 
    bill.taxInPaise + 
    bill.platformFeeInPaise + 
    bill.packagingInPaise + 
    bill.surgeFeeInPaise + 
    bill.smallOrderFeeInPaise + 
    bill.tipInPaise;
  const totalToPayInPaise = subtotalInPaise - bill.couponDiscountInPaise + taxesAndChargesInPaise + deliveryFeeInPaise;
  const isOutOfRange = selectedAddress ? selectedAddress.distanceKm > MAX_DELIVERY_RADIUS_KM : false;
  const isCodDisabled = totalToPayInPaise / 100 > 2000;
  const isCheckoutValid =
    selectedAddressId !== null &&
    (timingMode === 'now' || (timingMode === 'schedule' && selectedTimeSlot !== null)) &&
    !isOutOfRange &&
    !isRestaurantOffline;

  const fmtRupees = (p: number) =>
    `₹${(p / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  // ── Address summary helpers for step 2 ───────────────────────────────────
  const commaIdx = selectedAddress?.details.indexOf(',') ?? -1;
  const addrBold = commaIdx !== -1 && selectedAddress
    ? selectedAddress.details.substring(0, commaIdx) : selectedAddress?.details;
  const addrRest = commaIdx !== -1 && selectedAddress
    ? selectedAddress.details.substring(commaIdx) : '';

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleTimeSlotSelect = (slot: typeof MOCK_TIME_SLOTS[0]) => {
    if (slot.status === 'full' || slot.status === 'past') {
      toast.show('This slot just reached capacity. Please select another.', 'error');
      return;
    }
    setSelectedTimeSlot(slot.id);
  };

  const handlePlaceOrder = async () => {
    if (!isCheckoutValid || !selectedAddress) return;
    if (currentStep === 1) {
      setCurrentStep(2);
      setTimeout(() => scrollViewRef.current?.scrollTo({ y: 0, animated: true }), 0);
      return;
    }
    if (selectedPayment === 'cod' && isCodDisabled) {
      toast.show('Cash on Delivery is disabled for orders above ₹2,000.', 'error');
      return;
    }

    try {
      const result = await placeOrder({
        restaurantName,
        restaurantLocation: selectedAddress.details.split(',').slice(-2).join(',').trim(),
        etaMinutes,
        timingMode,
        selectedTimeSlotId: selectedTimeSlot,
        isContactless,
        gateInstructions,
        selectedPayment,
        address: { type: selectedAddress.type, details: selectedAddress.details },
        items: cartItems.map((i) => ({
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          priceInPaise: i.priceInPaise,
          customisation: i.customisation,
          imageUrl: i.imageUrl,
        })),
        totalToPayInPaise,
      }).unwrap();

      toast.show('Order placed successfully!', 'success');
      // Pass orderId so the confirmed screen can fetch it. Stub uses result.id.
      router.replace(`/(app)/order-confirmed?orderId=${encodeURIComponent(result.id)}` as any);
    } catch {
      toast.show('Failed to place order. Please try again.', 'error');
    }
  };

  const handleBack = () => {
    if (currentStep === 2) setCurrentStep(1);
    else router.back();
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.surface }}>
      <View style={{ backgroundColor: theme.colors.surface, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 }}>
        <Row align="center" gap="md">
          <Pressable
            onPress={handleBack}
            style={({ pressed }) => [styles.backBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.background, opacity: pressed ? 0.7 : 1 }]}
          >
            <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h1" color="text">Checkout</ThemedText>
            <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2 }}>
              Step {currentStep} of 2 · {currentStep === 1 ? 'Address & Delivery' : 'Payment'}
            </ThemedText>
          </View>
        </Row>
        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: currentStep === 1 ? theme.colors.text : theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: currentStep === 2 ? theme.colors.text : theme.colors.border }]} />
        </View>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 240 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {isRestaurantOffline && (
            <Row align="flex-start" gap="sm" style={[styles.banner, { backgroundColor: theme.colors.surfaceInverse }]}>
              <Icon icon={AlertCircle} size={20} color={theme.colors.warning} />
              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnDark }}>
                  {restaurantName} is now offline
                </ThemedText>
                <ThemedText variant="small" style={{ color: theme.colors.textOverlaySecondary, marginTop: 4 }}>
                  The restaurant has temporarily stopped accepting new orders.
                </ThemedText>
                <Pressable
                  onPress={() => router.replace('/(app)/food' as any)}
                  style={{ marginTop: 12, backgroundColor: theme.colors.accent, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, alignSelf: 'flex-start' }}
                >
                  <ThemedText variant="small" style={{ color: theme.colors.textOnAccent, fontWeight: '900' }}>
                    Choose Alternative
                  </ThemedText>
                </Pressable>
              </View>
            </Row>
          )}

          {isOutOfRange && selectedAddress && (
            <Row align="flex-start" style={[styles.banner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder, borderWidth: 1 }]}>
              <Row align="flex-start" gap="md" style={{ flex: 1, paddingRight: 16 }}>
                <Image source={require('@assets/images/outside-delivery-radius-icon.png')} style={{ width: 44, height: 44 }} contentFit="contain" />
                <View style={{ flex: 1 }}>
                  <ThemedText variant="bodyStrong" color="danger">Outside delivery radius</ThemedText>
                  <ThemedText variant="small" color="danger" style={{ marginTop: 2, marginBottom: 12 }}>
                    This address is {selectedAddress.distanceKm} km away. Max {MAX_DELIVERY_RADIUS_KM} km.
                  </ThemedText>
                  <Pressable
                    onPress={() => setSelectedAddressId('1')}
                    style={{ backgroundColor: theme.colors.danger, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, alignSelf: 'flex-start' }}
                  >
                    <ThemedText variant="small" style={{ color: theme.colors.textOnDark, fontWeight: '700' }}>Change Address</ThemedText>
                  </Pressable>
                </View>
              </Row>
            </Row>
          )}

          {currentStep === 1 && (
            <>
              <DeliveryAddressCard selectedAddressId={selectedAddressId} onSelectAddress={setSelectedAddressId} />
              <DeliveryTimingCard
                timingMode={timingMode}
                setTimingMode={setTimingMode}
                selectedTimeSlot={selectedTimeSlot}
                onSelectTimeSlot={handleTimeSlotSelect}
              />
              <DeliveryPreferencesCard
                isContactless={isContactless}
                onContactlessChange={setIsContactless}
                gateInstructions={gateInstructions}
                onGateInstructionsChange={setGateInstructions}
                selectedAddress={selectedAddress}
                scrollViewRef={scrollViewRef}
                cardY={contactlessCardY}
                onCardLayout={setContactlessCardY}
              />
              <BillSummaryCard
                currentStep={1}
                itemCount={cartItems.length}
                subtotalInPaise={subtotalInPaise}
                couponDiscountInPaise={bill.couponDiscountInPaise}
                deliveryFeeInPaise={deliveryFeeInPaise}
                taxesAndChargesInPaise={taxesAndChargesInPaise}
                totalToPayInPaise={totalToPayInPaise}
              />
            </>
          )}

          {currentStep === 2 && (
            <>
              <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
                <Row align="center" justify="space-between" style={{ marginBottom: 12 }}>
                  <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, letterSpacing: 1, textTransform: 'uppercase', fontWeight: '900' }}>
                    Delivering to
                  </ThemedText>
                  <Pressable onPress={() => setCurrentStep(1)}>
                    <ThemedText variant="small" color="primary" style={{ fontWeight: '900' }}>Change</ThemedText>
                  </Pressable>
                </Row>
                <Row align="flex-start" gap="md" style={{ backgroundColor: theme.colors.background, padding: 12, borderRadius: 12 }}>
                  <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.successSurface }]}>
                    <Icon
                      icon={selectedAddress?.type === 'work' ? Store : selectedAddress?.type === 'other' ? Clock : Home}
                      size="sm"
                      color={theme.colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Row align="center" gap="sm" style={{ marginBottom: 4 }}>
                      <View style={[styles.addressLabel, {
                        backgroundColor: selectedAddress?.type === 'work'
                          ? theme.colors.infoSurface
                          : selectedAddress?.type === 'other'
                            ? theme.colors.warningSurface
                            : theme.colors.successSurface,
                      }]}>
                        <ThemedText variant="caption" style={{
                          color: selectedAddress?.type === 'work'
                            ? theme.colors.info
                            : selectedAddress?.type === 'other'
                              ? theme.colors.warning
                              : theme.colors.success,
                          fontWeight: '700',
                          textTransform: 'uppercase',
                        }}>
                          {selectedAddress?.label}
                        </ThemedText>
                      </View>
                    </Row>
                    <ThemedText variant="small" color="text">
                      <ThemedText variant="small" style={{ fontWeight: '900', color: theme.palette.black }}>{addrBold}</ThemedText>
                      {addrRest}
                    </ThemedText>
                    <Row align="center" gap="sm" style={{ marginTop: 6 }}>
                      <ThemedText variant="caption" color="textSecondary">
                        Delivery in{' '}
                        <ThemedText variant="caption" style={{ fontWeight: '900', color: theme.palette.black }}>
                          {timingMode === 'now' ? '28 min' : selectedTimeSlot}
                        </ThemedText>
                      </ThemedText>
                      <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
                      <ThemedText variant="caption" color="textSecondary">
                        Contactless: {isContactless ? 'On' : 'Off'}
                      </ThemedText>
                    </Row>
                  </View>
                </Row>
              </Card>

              <PaymentMethodsCard
                selectedPayment={selectedPayment}
                setSelectedPayment={setSelectedPayment}
                isCodDisabled={isCodDisabled}
              />
              <BillSummaryCard
                currentStep={2}
                itemCount={cartItems.length}
                subtotalInPaise={subtotalInPaise}
                couponDiscountInPaise={bill.couponDiscountInPaise}
                deliveryFeeInPaise={deliveryFeeInPaise}
                taxesAndChargesInPaise={taxesAndChargesInPaise}
                totalToPayInPaise={totalToPayInPaise}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.actionBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(24, insets.bottom + 8), ...theme.shadows.sheet }]}>
        <Row align="center" gap="md">
          <View style={styles.totalBlock}>
            <ThemedText variant="caption" color="textMuted" style={styles.totalLabel}>
              {currentStep === 1 ? 'TOTAL' : 'PAY'}
            </ThemedText>
            <ThemedText variant="h1" color="text">{fmtRupees(totalToPayInPaise)}</ThemedText>
            {currentStep === 2 && (
              <ThemedText variant="caption" color="primary" style={{ fontWeight: '700', marginTop: 2 }}>
                via {selectedPayment.toUpperCase()}
              </ThemedText>
            )}
          </View>
          <Button
            title={
              currentStep === 1
                ? 'CONTINUE TO PAYMENT'
                : isProcessingPayment
                  ? 'Processing...'
                  : `PAY ${fmtRupees(totalToPayInPaise)}`
            }
            variant="ink"
            size="lg"
            disabled={!isCheckoutValid || isProcessingPayment || (currentStep === 2 && selectedPayment === 'cod' && isCodDisabled)}
            onPress={handlePlaceOrder}
            rightIcon={ChevronRight}
            style={{ flex: 1, height: 52 }}
          />
        </Row>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderRadius: 12 },
  stepProgress: { flexDirection: 'row', height: 4, marginTop: 16, marginHorizontal: -16 },
  stepBar: { flex: 1 },
  actionBar: { paddingHorizontal: 16, paddingTop: 16, borderTopWidth: StyleSheet.hairlineWidth },
  totalBlock: { flexShrink: 0 },
  totalLabel: { letterSpacing: 0.06, textTransform: 'uppercase', fontWeight: '600' },
  banner: { padding: 12, borderRadius: 14, marginBottom: 16 },
  dot: { width: 3, height: 3, borderRadius: 1.5 },
  cardIconWrap: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  addressLabel: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
});

import { useState, useCallback, useMemo } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, TextInput, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { Icon, Info } from '@/icons';

import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { initializeTrackingFromCart } from '@/features/local-stores/store/local-store-tracking-slice';
import { clearLocalCart } from '@/features/local-stores/store/local-store-cart-slice';
import { OrderRepo } from '@/services/OrderRepo';
import {
  selectActiveStoreGroups,
  selectLocalCartTotalItems,
  selectLocalCartSubtotal,
  selectLocalCartDeliveryTotal,
  selectLocalCartDiscount,
  selectLocalCartGst,
  selectLocalCartGrandTotal,
} from '@/features/local-stores/store/cart-selectors';

import { CheckoutHeader } from '@/features/local-stores/checkout/components/CheckoutHeader';
import { AddressCard } from '@/features/local-stores/checkout/components/AddressCard';
import { StoreNotes } from '@/features/local-stores/checkout/components/StoreNotes';
import { StoreNoteModal } from '@/features/local-stores/checkout/components/StoreNoteModal';
import { PaymentMethods, PaymentMethod } from '@/features/local-stores/checkout/components/PaymentMethods';
import { TipSelector } from '@/features/local-stores/checkout/components/TipSelector';
import { RejectHandlingCard } from '@/features/local-stores/checkout/components/RejectHandlingCard';
import { BillSummary } from '@/features/local-stores/checkout/components/BillSummary';
import { StickyFooter } from '@/features/local-stores/checkout/components/StickyFooter';

export function LocalStoreCheckoutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const dispatch = useAppDispatch();

  // Redux state
  const storeGroups = useAppSelector(selectActiveStoreGroups);
  const totalItems = useAppSelector(selectLocalCartTotalItems);
  const subtotal = useAppSelector(selectLocalCartSubtotal);
  const deliveryTotal = useAppSelector(selectLocalCartDeliveryTotal);
  const discount = useAppSelector(selectLocalCartDiscount);
  const gst = useAppSelector(selectLocalCartGst);
  const baseGrandTotal = useAppSelector(selectLocalCartGrandTotal);
  const deliveryAddress = useAppSelector((state) => state.localStoreCart.deliveryAddress);
  const appliedCoupon = useAppSelector((state) => state.localStoreCart.appliedCoupon);

  // Local state
  const [selectedPay, setSelectedPay] = useState<PaymentMethod>('upi');
  const [selectedTip, setSelectedTip] = useState(0);
  const [billExpanded, setBillExpanded] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Note Modal state
  const [activeNoteStoreId, setActiveNoteStoreId] = useState<string | null>(null);

  // Derived totals
  const totalStores = storeGroups.length;
  const totalTipInPaise = selectedTip * totalStores * 100;
  const grandTotal = baseGrandTotal + totalTipInPaise;

  const paymentLabels: Record<PaymentMethod, string> = {
    upi: 'Pay via UPI',
    card: 'Pay via Card',
    wallet: 'Pay via Wallet',
    netbanking: 'Pay via Net Banking',
    cod: 'Cash on Delivery',
  };

  // Handlers
  const handleOpenNoteModal = useCallback((storeId: string) => {
    setActiveNoteStoreId(storeId);
  }, []);

  const handleSaveNote = useCallback((note: string) => {
    if (activeNoteStoreId) {
      setNotes(prev => ({ ...prev, [activeNoteStoreId]: note.trim() }));
    }
    setActiveNoteStoreId(null);
  }, [activeNoteStoreId]);

  const handlePlaceOrder = useCallback(() => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Initialize tracking from cart
      dispatch(initializeTrackingFromCart({ storeGroups }));

      // Add to global order history to reflect the new order
      const newOrderId = 'LBM' + Math.random().toString(36).slice(2, 8).toUpperCase();
      OrderRepo.add({
        id: newOrderId,
        orderId: '#' + newOrderId,
        vertical: 'stores',
        status: 'live',
        merchantName: storeGroups.map((g) => g.name).join(' + '),
        items: storeGroups.flatMap((g) => g.items).map((i) => ({
          name: i.name,
          quantity: i.qty,
          imageUrl: i.image,
        })),
        totalAmount: Math.round(grandTotal / 100),
        currency: 'INR',
        orderDate: new Date().toISOString(),
        rated: false,
        storeCount: storeGroups.length,
        storeNames: storeGroups.map((g) => g.name),
        searchableText: `local store ${storeGroups.map(g => g.name).join(' ')} ${newOrderId}`.toLowerCase(),
      });

      // Clear the local store cart
      dispatch(clearLocalCart());

      setTimeout(() => {
        // Navigate to the multi-store order confirmed screen
        router.replace({
          pathname: '/(app)/local-store-order-confirmed',
          params: { orderId: newOrderId, totalTipInPaise: totalTipInPaise.toString(), paymentMethod: selectedPay }
        } as any);
      }, 1500);
    }, 2000);
  }, [router, dispatch, storeGroups, grandTotal, totalTipInPaise, selectedPay]);

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <CheckoutHeader
        insets={insets}
        totalStores={totalStores}
        totalItems={totalItems}
        grandTotal={grandTotal}
      />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: 140 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <AddressCard
            address={deliveryAddress}
            totalStores={totalStores}
            onPress={() => { }}
          />

          <StoreNotes
            storeGroups={storeGroups}
            notes={notes}
            onOpenNoteModal={handleOpenNoteModal}
          />

          <PaymentMethods
            selectedPay={selectedPay}
            onSelectPay={setSelectedPay}
            totalStores={totalStores}
          />

          <TipSelector
            selectedTip={selectedTip}
            onSelectTip={setSelectedTip}
            totalStores={totalStores}
          />

          <RejectHandlingCard />

          <BillSummary
            storeGroups={storeGroups}
            appliedCoupon={appliedCoupon}
            totalTip={totalTipInPaise}
            subtotal={subtotal}
            deliveryTotal={deliveryTotal}
            discount={discount}
            gst={gst}
            grandTotal={grandTotal}
            expanded={billExpanded}
            onToggleExpand={() => setBillExpanded(!billExpanded)}
          />

          <View style={styles.cancelStrip}>
            <Icon icon={Info} size={14} color={theme.colors.steel} style={{ marginTop: 3 }} />
            <ThemedText style={{ fontSize: 10.5, color: theme.colors.textSecondary, flex: 1, lineHeight: 16 }}>
              <ThemedText
                variant={'smallStrong'}
                style={{ color: theme.colors.text }}>Cancellation:</ThemedText> Free until store accepts (5 min window) · After accept, partial refund for unprepared items only · Each store cancels independently. <ThemedText
                  variant={'smallStrong'}
                  style={{ color: theme.colors.steel, textDecorationLine: 'underline' }}>Full terms</ThemedText>
            </ThemedText>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      <StickyFooter
        insets={insets}
        grandTotal={grandTotal}
        totalStores={totalStores}
        paymentMethodLabel={paymentLabels[selectedPay]}
        isProcessing={isProcessing}
        isSuccess={isSuccess}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Note Modal */}
      <StoreNoteModal
        visible={!!activeNoteStoreId}
        onClose={() => setActiveNoteStoreId(null)}
        onSave={handleSaveNote}
        initialNote={activeNoteStoreId ? (notes[activeNoteStoreId] || '') : ''}
        storeGroup={storeGroups.find(g => g.storeId === activeNoteStoreId) || null}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.md,
  },
  noteInput: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 14,
    marginBottom: spacing.md,
  },
  saveNoteBtn: {
    padding: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  cancelStrip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: 8,
  },
});

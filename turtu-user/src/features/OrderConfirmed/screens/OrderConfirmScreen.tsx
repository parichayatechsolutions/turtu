/**
 * OrderConfirmScreen — displays order details after successful checkout.
 *
 * Data flow:
 *   checkout-screen  →  usePlaceOrderMutation  →  result.id  →  orderId route param
 *   order-confirmed route  →  orderId prop  →  useGetOrderQuery(orderId)
 *
 * BACKEND: when GET /orders/:id is live, remove the queryFn stub in
 *   order-confirmed-api.ts — this screen requires zero changes.
 */
import { useRef, useState, useEffect } from 'react';
import { animation } from '@/theme/animations';
import { palette } from '@/theme/colors';
import { Animated, Pressable, ScrollView, StyleSheet, View, Alert, Clipboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useTheme, spacing, radii, hairline1 } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Home, ArrowRight } from '@/icons';

import { useGetOrderQuery } from '@/features/OrderConfirmed/services/order-confirmed-api';
import { OrderHero } from '@/features/OrderConfirmed/components/OrderConfirmHero';
import { EtaCard } from '@/features/OrderConfirmed/components/EtaCard';
import { OrderSummaryCard } from '@/features/OrderConfirmed/components/OrderSummaryCard';
import { AddressCard } from '@/features/OrderConfirmed/components/AddressCard';
import { PaymentCard } from '@/features/OrderConfirmed/components/PaymentCard';
import { CashbackCard } from '@/features/OrderConfirmed/components/CashbackCard';
import { SlowCard } from '@/features/OrderConfirmed/components/SlowCard';
import { RejectedCard } from '@/features/OrderConfirmed/components/RejectedCard';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

// ── Fallback displayed while stub returns null / backend not yet wired ─────────

const MOCK_ORDER: OrderConfirmed = {
  id: '#TB28A4F71',
  status: 'confirmed',
  restaurantName: 'Meghana Foods',
  restaurantCuisine: 'Andhra',
  restaurantLocation: 'Koramangala 4th Block',
  etaMinutes: 28,
  etaTime: '10:09 AM',
  items: [
    { id: '1', name: 'Chicken Biryani', qty: 2, price: 610, customisationLabel: 'Full · raita · egg' },
    { id: '2', name: 'Chicken 65', qty: 1, price: 240 },
    { id: '3', name: 'Butter Naan', qty: 2, price: 50 },
  ],
  address: {
    label: 'HOME',
    line1: 'Koramangala 1st Block, 5th Cross',
    line2: 'Bengaluru 560034',
    contactName: 'Arjun',
    contactPhone: '+91 9876543210',
  },
  payment: { method: 'upi', identifier: '9876543210@paytm', totalAmount: 1430 },
};

// ── Props ──────────────────────────────────────────────────────────────────────

type Props = {
  orderId: string;
  onGoHome: () => void;
  onTrackOrder: () => void;
};

// ── Screen ─────────────────────────────────────────────────────────────────────

export function OrderConfirmScreen({ orderId, onGoHome, onTrackOrder }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { data } = useGetOrderQuery(orderId, { skip: !orderId });
  // While backend stub returns null, fall back to MOCK_ORDER for visual fidelity.
  const baseOrder: OrderConfirmed = data ?? MOCK_ORDER;

  // Simulate a robust 2-second waiting phase purely in the UI 
  // so the user always sees the "Confirming" screen on entry.
  const [isSimulatingWaiting, setIsSimulatingWaiting] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSimulatingWaiting(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const displayOrder: OrderConfirmed = isSimulatingWaiting
    ? { ...baseOrder, status: 'waiting' }
    : baseOrder;

  // Action bar slide-in animation
  const barY = useRef(new Animated.Value(80)).current;
  const barOpacity = useRef(new Animated.Value(0)).current;
  setTimeout(() => {
    Animated.parallel([
      Animated.timing(barY, { toValue: 0, duration: animation.durations.layout, delay: 900, useNativeDriver: true }),
      Animated.timing(barOpacity, { toValue: 1, duration: animation.durations.layout, delay: 900, useNativeDriver: true }),
    ]).start();
  }, 0);

  const handleCopyOrderId = () => Clipboard.setString(displayOrder.id);
  const handleChooseAlternative = () => router.replace('/(app)/food' as any);

  const isRejected = displayOrder.status === 'rejected';

  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />
      
      <OrderHero order={displayOrder} onCopyOrderId={handleCopyOrderId} />

      <View style={[styles.body, { backgroundColor: theme.colors.background, flex: 1, overflow: 'hidden' }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={true}
          contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        >
          <EtaCard order={displayOrder} animDelay={500} />

          {displayOrder.status === 'slow' && (
            <SlowCard onContactSupport={() => Alert.alert('Support', 'Support chat would open here.')} />
          )}
          {displayOrder.status === 'rejected' && (
            <RejectedCard
              restaurantName={displayOrder.restaurantName}
              refundAmount={displayOrder.payment.totalAmount}
              onChooseAlternative={handleChooseAlternative}
              onViewRefund={() => Alert.alert('Refund', 'Refund details would show here.')}
            />
          )}
          {displayOrder.status === 'cashback' && displayOrder.cashbackAmount && (
            <CashbackCard amount={displayOrder.cashbackAmount} />
          )}

          <OrderSummaryCard order={displayOrder} />
          <AddressCard order={displayOrder} />
          <PaymentCard order={displayOrder} />
        </ScrollView>
      </View>

      <Animated.View
        style={[
          styles.actionBar,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            paddingBottom: Math.max(insets.bottom, spacing.lg),
            opacity: barOpacity,
            transform: [{ translateY: barY }],
          },
        ]}
      >
        <Row gap="sm">
          <Pressable
            onPress={onGoHome}
            style={({ pressed }) => [styles.secondaryBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border, opacity: pressed ? 0.8 : 1 }]}
          >
            <Icon icon={Home} size="sm" color="textSecondary" />
            <ThemedText variant="smallStrong" color="textSecondary">Back to Home</ThemedText>
          </Pressable>

          <Pressable
            onPress={isRejected ? onGoHome : onTrackOrder}
            style={({ pressed }) => [
              styles.primaryBtn,
              {
                backgroundColor: isRejected ? palette.danger : palette.midnight,
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.98 : 1 }],
                shadowColor: isRejected ? palette.danger : palette.midnight,
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.2,
                shadowRadius: 20,
                elevation: 8,
              },
            ]}
          >
            <ThemedText variant="smallStrong" style={{ color: palette.white, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              {isRejected ? 'Choose Alternative' : 'Track Order'}
            </ThemedText>
            <Icon icon={ArrowRight} size="sm" color={palette.white} strokeWidth={2.5} />
          </Pressable>
        </Row>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  body: {
    marginTop: -28,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    zIndex: 10,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: hairline1,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 10,
  },
  secondaryBtn: {
    flex: 1, height: 52,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, borderWidth: 1.5, borderRadius: radii.card,
  },
  primaryBtn: {
    flex: 1.4, height: 52,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.sm, borderRadius: radii.card,
  },
});

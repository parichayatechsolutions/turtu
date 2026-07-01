import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

import { useGetLiveOrderQuery, useCancelOrderMutation } from '@/features/live-tracking/services/live-tracking-api';
import { LiveMap } from '@/features/live-tracking/components/LiveMap';
import { LiveMapOverlay } from '@/features/live-tracking/components/LiveMapOverlay';
import { DelayBanner } from '@/features/live-tracking/components/DelayBanner';
import { EtaHeroCard } from '@/features/live-tracking/components/EtaHeroCard';
import { PartnerCard } from '@/features/live-tracking/components/PartnerCard';
import { OrderSummaryStrip } from '@/features/live-tracking/components/OrderSummaryStrip';
import { ActionButtonsCard } from '@/features/live-tracking/components/ActionButtonsCard';
import { CancelledCard } from '@/features/live-tracking/components/CancelledCard';
import { DeliveredCard } from '@/features/live-tracking/components/DeliveredCard';
import type { TrackingPhase } from '@/features/live-tracking/types';

const PHASE_SEQUENCE: TrackingPhase[] = ['confirmed', 'preparing', 'picked-up', 'on-way', 'delivered'];

type Props = {
  orderId?: string;
  onBack: () => void;
  onGoHome: () => void;
};

export function LiveTrackingScreen({ orderId, onBack, onGoHome }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: order, isLoading, isError } = useGetLiveOrderQuery(orderId);
  
  const [cancelOrder] = useCancelOrderMutation();

  const phase = order?.phase ?? 'confirmed';

  const bodyY       = useRef(new Animated.Value(animation.liveTracking.bodyEnterInitialY)).current;
  const bodyOpacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(bodyY,       { toValue: 0, duration: animation.liveTracking.bodyEnterDuration, delay: animation.liveTracking.bodyEnterDelay, useNativeDriver: true }),
      Animated.timing(bodyOpacity, { toValue: 1, duration: animation.liveTracking.bodyEnterDuration, delay: animation.liveTracking.bodyEnterDelay, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleContactRestaurant = () => Alert.alert('Calling', `Calling ${order?.restaurantName ?? 'restaurant'} via masked number…`);
  const handleHelp              = () => Alert.alert('Support', '24×7 support chat opens here.');
  const handleCall              = () => Alert.alert('Calling', `Calling ${order?.courier.name ?? 'partner'} via masked number…`);
  const handleMessage           = () => Alert.alert('Message', 'In-app chat with delivery partner.');
  const handleOrderDetail       = () => Alert.alert('Order Detail', 'Full order detail screen.');
  const handleRate              = () => Alert.alert('Rate', 'Rate this order.');
  const handleReportNotReceived = () => Alert.alert('Report', 'Report missing order — opens issue form.');
  const handleViewRefund        = () => Alert.alert('Refund', 'Refund details would appear here.');
  const handleChooseAlternative  = () => router.replace('/(app)/food' as any);

  const handleCancel = () =>
    Alert.alert('Cancel Order', 'Are you sure you want to cancel?', [
      { text: 'No', style: 'cancel' },
      { text: 'Yes, Cancel', style: 'destructive', onPress: () => { if (orderId) cancelOrder(orderId); } },
    ]);

  if (!order) return null;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="dark" />

      <View style={styles.mapContainer}>
        <LiveMap phase={phase} />
        <LiveMapOverlay phase={phase} onBack={onBack} />
        <DelayBanner visible={phase === 'delayed'} />
      </View>

      <Animated.View style={[styles.body, { backgroundColor: theme.colors.background, opacity: bodyOpacity, transform: [{ translateY: bodyY }] }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces
          contentContainerStyle={[styles.scrollContent, { paddingBottom: spacing.xxl }]}
        >
          <EtaHeroCard phase={phase} />

          {phase === 'cancelled' && (
            <CancelledCard
              restaurantName={order.restaurantName}
              refundAmount={order.totalAmount}
              onChooseAlternative={handleChooseAlternative}
              onViewRefund={handleViewRefund}
            />
          )}

          {(phase === 'delivered' || phase === 'not-received') && (
            <DeliveredCard phase={phase} onRate={handleRate} onReportNotReceived={handleReportNotReceived} />
          )}

          <PartnerCard phase={phase} courier={order.courier} onCall={handleCall} onMessage={handleMessage} />

          <OrderSummaryStrip order={order} onPress={handleOrderDetail} />

          <ActionButtonsCard
            phase={phase}
            onContactRestaurant={handleContactRestaurant}
            onHelp={handleHelp}
            onCancel={handleCancel}
          />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root:         { flex: 1 },
  mapContainer: { height: 380, flexShrink: 0, position: 'relative' },
  body: {
    flex: 1,
    marginTop: -spacing.xxl,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    overflow: 'hidden',
  },
  scrollContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
});

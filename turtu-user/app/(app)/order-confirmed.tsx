import { useLocalSearchParams, useRouter } from 'expo-router';
import { OrderConfirmScreen } from '@/features/OrderConfirmed/screens/OrderConfirmScreen';

/** Thin route wrapper — receives orderId from checkout and hands it to the screen. */
export default function OrderConfirmedRoute() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  return (
    <OrderConfirmScreen
      orderId={orderId}
      onGoHome={() => router.replace('/(app)/(tabs)' as any)}
      onTrackOrder={() => router.replace({ pathname: '/(app)/live-tracking', params: { orderId } } as any)}
    />
  );
}

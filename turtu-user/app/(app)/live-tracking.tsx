import { useLocalSearchParams, useRouter } from 'expo-router';
import { LiveTrackingScreen } from '@/features/live-tracking/screens/live-tracking-screen';

export default function LiveTrackingRoute() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();

  return (
    <LiveTrackingScreen
      orderId={orderId}
      onBack={() => router.back()}
      onGoHome={() => router.replace('/(app)/(tabs)' as any)}
    />
  );
}

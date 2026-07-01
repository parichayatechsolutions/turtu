import { useLocalSearchParams } from 'expo-router';
import { LocalStoreOrderConfirmedScreen } from '@/features/local-stores/order-confirmed/screens/local-store-order-confirmed-screen';

/**
 * Thin route wrapper
 * Path: /(app)/local-store-order-confirmed
 * Sprint 5 · Screen 33 · Local Stores Order Confirmed
 */
export default function LocalStoreOrderConfirmedRoute() {
  const { orderId, totalTipInPaise, paymentMethod } = useLocalSearchParams<{ orderId: string; totalTipInPaise?: string; paymentMethod?: string }>();
  const isCOD = paymentMethod === 'cod';
  return <LocalStoreOrderConfirmedScreen orderId={orderId} totalTipInPaise={totalTipInPaise} isCOD={isCOD} />;
}

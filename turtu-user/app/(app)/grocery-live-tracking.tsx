import { useLocalSearchParams, useRouter } from 'expo-router';
import { GroceryTrackingScreen } from '@/features/grocery/grocery-tracking/screens/grocery-tracking-screen';
import { useAppDispatch } from '@/store/hooks';
import { clearGroceryCart } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';

export default function GroceryLiveTrackingRoute() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { orderId, autoSubstitute, couponCode, couponDiscount } = useLocalSearchParams<{ 
    orderId: string, 
    autoSubstitute: string,
    couponCode: string,
    couponDiscount: string
  }>();

  return (
    <GroceryTrackingScreen
      orderId={orderId ? orderId : '#LB89C3F4A'}
      autoSubstitute={autoSubstitute === 'true'}
      couponCode={couponCode}
      couponDiscount={couponDiscount ? parseInt(couponDiscount, 10) : undefined}
      onBack={() => router.back()}
      onGoHome={() => {
        dispatch(clearGroceryCart());
        router.replace('/(app)/grocery' as any);
      }}
    />
  );
}

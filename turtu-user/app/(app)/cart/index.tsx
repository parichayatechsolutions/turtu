import { CartReviewScreen } from '@/features/cart/screens/cart-review-screen';

/**
 * Thin route wrapper — all logic lives in CartReviewScreen.
 * Path: /(app)/cart/index
 */
export default function CartRoute() {
  return <CartReviewScreen />;
}

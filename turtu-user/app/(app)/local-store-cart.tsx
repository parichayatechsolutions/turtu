import { MultiStoreCartScreen } from '@/features/local-stores/cart/screens/multi-store-cart-screen';

/**
 * Thin route wrapper — all logic lives in MultiStoreCartScreen.
 * Path: /(app)/local-store-cart
 * Sprint 5 · Screen 31 of 34 · Local Stores Flow
 */
export default function LocalStoreCartRoute() {
  return <MultiStoreCartScreen />;
}

import { useLocalSearchParams } from 'expo-router';
import { ProductDetailScreen } from '@/features/local-stores/product-detail/screens/product-detail-screen';

export default function ProductDetailRoute() {
  const { storeId, productId } = useLocalSearchParams<{ storeId: string; productId: string }>();
  return <ProductDetailScreen storeId={storeId} productId={productId} />;
}

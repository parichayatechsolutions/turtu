import { useLocalSearchParams } from 'expo-router';
import { StoreDetailScreen } from '@/features/local-stores/store-detail/screens/store-detail-screen';

export default function StoreDetailRoute() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  return <StoreDetailScreen storeId={storeId} />;
}

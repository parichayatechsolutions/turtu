import { useLocalSearchParams } from 'expo-router';
import { StoreListingScreen } from '@/features/local-stores/store-listing/screens/store-listing-screen';

export default function StoreListingRoute() {
  const { category, name } = useLocalSearchParams<{ category: string; name?: string }>();
  return <StoreListingScreen categoryId={category} categoryName={name ?? 'Stores'} />;
}

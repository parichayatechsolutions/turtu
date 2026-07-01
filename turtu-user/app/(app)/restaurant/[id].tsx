import { useLocalSearchParams } from 'expo-router';
import { RestaurantDetailScreen } from '@/features/restaurants/screens/RestaurantDetailScreen';

/** Thin route wrapper — business logic and UI live in the feature screen. */
export default function RestaurantDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RestaurantDetailScreen id={id} />;
}

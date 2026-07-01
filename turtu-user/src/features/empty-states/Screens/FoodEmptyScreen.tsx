/**
 * Scenario 1: Empty Food Orders & Location Onboarding
 * PRD 10.1 — "Hungry? Let's fix that"
 */
import { Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch } from '@/store/hooks';
import { setCuisine, setSearchQuery } from '@/features/restaurants/store/restaurants-slice';
import { EmptyStateView, EmptyStateButton } from '../Components/EmptyStateView';
import { FoodBowlIllustration } from '../Components/EmptyStateIllustrations';
import { Search, MapPin } from '@/icons';

export function FoodEmptyScreen() {
  const router = useRouter();
  const toast = useToast();
  const dispatch = useAppDispatch();

  return (
    <EmptyStateView
      illustration={<FoodBowlIllustration />}
      blobColor="amber"
      headline="Hungry? Let's fix that"
      headlineEmphasis="fix that"
      headlineEmphasisStyle={{
        fontFamily: Platform.select({ ios: 'Times New Roman', android: 'serif', default: 'Times New Roman, serif' }),
        fontStyle: 'italic',
      }}
      body="No food orders yet. Bengaluru's best — Meghana Foods, Truffles, Empire — is just a few taps away. Hot, fast, often discounted."
      bodyBold={['Meghana Foods, Truffles, Empire']}
      suggestions={{
        title: 'POPULAR NEAR YOU',
        chips: [
          {
            label: 'Biryani',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('biryani'));
              router.push('/(app)/food' as any);
            },
          },
          {
            label: 'Pizza',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('pizza'));
              router.push('/(app)/food' as any);
            },
          },
          {
            label: 'South Indian',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('south-indian'));
              router.push('/(app)/food' as any);
            },
          },
          {
            label: 'North Indian',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('north-indian'));
              router.push('/(app)/food' as any);
            },
          },
          {
            label: 'Chinese',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('chinese'));
              router.push('/(app)/food' as any);
            },
          },
          {
            label: 'Desserts',
            onPress: () => {
              dispatch(setSearchQuery(''));
              dispatch(setCuisine('desserts'));
              router.push('/(app)/food' as any);
            },
          },
        ],
      }}
    >
      <EmptyStateButton
        label="Browse restaurants"
        icon={Search}
        variant="amber"
        onPress={() => {
          toast.show('✓ Browse restaurants', 'success');
          router.push('/(app)/food' as any);
        }}
      />
      <EmptyStateButton
        label="Or set a delivery address first"
        icon={MapPin}
        variant="ink"
        onPress={() => {
          router.push('/(app)/saved-addresses?openAdd=true' as any);
        }}
      />
    </EmptyStateView>
  );
}

/**
 * Scenario 4: Empty Favourites & Trending Discovery
 * PRD 10.1 — "Heart your favourites"
 */
import { Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { HeartFavIllustration } from '../Components/EmptyStateIllustrations';
import { Star } from '@/icons';

export function FavouritesEmptyScreen() {
  const router = useRouter();
  const toast = useToast();
  const theme = useTheme();

  return (
    <EmptyStateView
      illustration={<HeartFavIllustration />}
      blobColor="pink"
      headline="Heart your favourites"
      headlineEmphasis="favourites"
      body={
        <ThemedText
          variant="small"
          style={{ color: theme.colors.textSecondary, lineHeight: 20.5, textAlign: 'center', paddingHorizontal: theme.spacing.xs }}
        >
          Tap the{' '}
          <Image
            source={require('@assets/images/emojis/favs.png')}
            style={{ width: 14, height: 14 }}
            resizeMode="contain"
          />{' '}
          on any restaurant, store, or item to save it here. Never forget that perfect Magnolia chocolate cake again.
        </ThemedText>
      }
      suggestions={{
        title: 'TRENDING THIS WEEK',
        chips: [
          { label: 'Magnolia Bakery', onPress: () => toast.show('Searching Magnolia Bakery', 'success') },
          { label: "Glen's Bakehouse", onPress: () => toast.show("Searching Glen's Bakehouse", 'success') },
          { label: 'Truffles', onPress: () => toast.show('Searching Truffles', 'success') },
          { label: 'Sapna Books', onPress: () => toast.show('Searching Sapna Books', 'success') },
        ],
      }}
    >
      <EmptyStateButton
        label="Discover stores"
        icon={Star}
        variant="ink"
        onPress={() => {
          toast.show('✓ Discover stores', 'success');
          router.push('/(app)/(tabs)' as any);
        }}
      />
      <EmptyStateSecondaryLink
        label="Browse trending stores"
        onPress={() => {
          toast.show('→ Browse trending stores', 'success');
        }}
      />
    </EmptyStateView>
  );
}

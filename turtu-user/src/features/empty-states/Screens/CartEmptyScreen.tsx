/**
 * Scenario 2: Empty Cart & Reorder Shortcuts
 * PRD 10.1 — "Your cart's looking lonely"
 */
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { CartBagIllustration } from '../Components/EmptyStateIllustrations';
import { ShoppingCart } from '@/icons';

export function CartEmptyScreen() {
  const router = useRouter();
  const toast = useToast();

  return (
    <EmptyStateView
      illustration={<CartBagIllustration />}
      blobColor="forest"
      headline="Your cart's looking lonely"
      headlineEmphasis="looking lonely"
      body="Add a few favourites and we'll get them to your door. Tip: combine items from multiple stores — only ₹49 delivery for the whole order."
      bodyBold={['₹49 delivery']}
      suggestions={{
        title: 'QUICK ADD',
        chips: [
          { label: 'Reorder last meal', onPress: () => toast.show('Searching Reorder last meal', 'success') },
          { label: 'Weekly groceries', onPress: () => toast.show('Searching Weekly groceries', 'success') },
          { label: 'Trending in Koramangala', onPress: () => toast.show('Searching Trending in Koramangala', 'success') },
        ],
      }}
    >
      <EmptyStateButton
        label="Start shopping"
        icon={ShoppingCart}
        variant="forest"
        onPress={() => {
          toast.show('✓ Start shopping', 'success');
          router.push('/(app)/(tabs)' as any);
        }}
      />
      <EmptyStateSecondaryLink
        label="View past orders to reorder"
        onPress={() => {
          router.push('/(app)/order-history' as any);
        }}
      />
    </EmptyStateView>
  );
}

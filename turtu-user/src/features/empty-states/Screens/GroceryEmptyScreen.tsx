/**
 * Scenario: Empty Grocery Orders
 */
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton } from '../Components/EmptyStateView';
import { CartBagIllustration } from '../Components/EmptyStateIllustrations';
import { Search } from '@/icons';

export function GroceryEmptyScreen() {
  const router = useRouter();
  const toast = useToast();

  return (
    <EmptyStateView
      illustration={<CartBagIllustration />}
      blobColor="forest"
      headline="Need groceries?"
      headlineEmphasis="groceries?"
      body="No grocery orders yet. Fresh vegetables, fruits, and daily essentials from BigBasket and Zepto delivered in 10 minutes."
      bodyBold={['BigBasket and Zepto']}
    >
      <EmptyStateButton
        label="Shop groceries"
        icon={Search}
        variant="forest"
        onPress={() => {
          toast.show('✓ Browse groceries', 'success');
          router.push('/(app)/(tabs)' as any);
        }}
      />
    </EmptyStateView>
  );
}

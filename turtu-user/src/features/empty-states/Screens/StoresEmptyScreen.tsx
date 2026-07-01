/**
 * Scenario: Empty Stores Orders
 */
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton } from '../Components/EmptyStateView';
import { CartBagIllustration } from '../Components/EmptyStateIllustrations';
import { Search } from '@/icons';

export function StoresEmptyScreen() {
  const router = useRouter();
  const toast = useToast();

  return (
    <EmptyStateView
      illustration={<CartBagIllustration />}
      blobColor="purple"
      headline="Explore local stores"
      headlineEmphasis="local stores"
      body="No store orders yet. Books, electronics, gifts, and more from your favourite neighborhood stores delivered instantly."
      bodyBold={['neighborhood stores']}
    >
      <EmptyStateButton
        label="Browse stores"
        icon={Search}
        variant="ink"
        onPress={() => {
          toast.show('✓ Browse stores', 'success');
          router.push('/(app)/(tabs)' as any);
        }}
      />
    </EmptyStateView>
  );
}

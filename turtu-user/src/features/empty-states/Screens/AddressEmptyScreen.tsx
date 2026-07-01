/**
 * Scenario 8: Empty Address Management
 * PRD 10.1 — "Add your first address"
 */
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { MapPinIllustration } from '../Components/EmptyStateIllustrations';
import { Plus } from '@/icons';

export function AddressEmptyScreen({ onAddAddress }: { onAddAddress?: () => void } = {}) {
  const router = useRouter();
  const toast = useToast();

  return (
    <EmptyStateView
      illustration={<MapPinIllustration />}
      blobColor="amber"
      headline="Add your first address"
      headlineEmphasis="first address"
      body="Save Home, Work, and Mom's — switch in one tap at checkout. We'll auto-detect Koramangala 1st Block from your phone's GPS, you just confirm the door number."
      bodyBold={['Koramangala 1st Block']}
    >
      <EmptyStateButton
        label="Add address"
        icon={Plus}
        variant="amber"
        onPress={() => {
          if (onAddAddress) {
            onAddAddress();
          } else {
            toast.show('✓ Add address', 'success');
          }
        }}
      />
      <EmptyStateSecondaryLink
        label="Use current location instead"
        onPress={() => {
          toast.show('✓ Use current location instead', 'success');
        }}
      />
    </EmptyStateView>
  );
}

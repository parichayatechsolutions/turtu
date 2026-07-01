/**
 * Scenario 3: No Parcels (Logistics Utility)
 * PRD 10.1 — "Send your first parcel"
 */
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { EmptyStateView, EmptyStateButton } from '../Components/EmptyStateView';
import { PaperPlaneIllustration } from '../Components/EmptyStateIllustrations';
import { Send } from '@/icons';

export function ParcelEmptyScreen() {
  const router = useRouter();
  const toast = useToast();

  return (
    <EmptyStateView
      illustration={<PaperPlaneIllustration />}
      blobColor="steel"
      headline="Send your first parcel"
      headlineEmphasis="first parcel"
      body="Documents, gifts, forgotten lunchboxes — anywhere in Bengaluru in 30-60 min. Live tracking, OTP delivery, fully insured up to ₹5,000."
      bodyBold={['30-60 min']}
    >
      <EmptyStateButton
        label="Schedule pickup"
        icon={Send}
        variant="ink"
        onPress={() => {
          toast.show('✓ Schedule pickup', 'success');
          router.push('/(app)/pick-and-drop' as any);
        }}
      />
      <EmptyStateButton
        label="See sample pricing"
        variant="amber"
        onPress={() => {
          toast.show('✓ See sample pricing', 'success');
          router.push('/(app)/pick-and-drop' as any);
        }}
      />
    </EmptyStateView>
  );
}

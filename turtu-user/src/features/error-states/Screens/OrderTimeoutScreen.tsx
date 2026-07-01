import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { OrderTimeoutIllustration } from '../Components/ErrorStateIllustrations';
import { RefreshCw, Search } from '@/icons';
import { useTheme } from '@/theme';

export type OrderTimeoutScreenProps = {
  onTryAgain?: () => void;
  onPickDifferentRestaurant?: () => void;
};

export function OrderTimeoutScreen({ onTryAgain, onPickDifferentRestaurant }: OrderTimeoutScreenProps) {
  const theme = useTheme();
  const toast = useToast();
  const router = useRouter();
  const [retries, setRetries] = useState(2);

  const handlePrimary = () => {
    if (onTryAgain) {
      onTryAgain();
    } else {
      if (retries >= 3) {
        toast.show('Maximum retry attempts reached.', 'error');
        return;
      }
      const nextRetry = retries + 1;
      setRetries(nextRetry);
      toast.show(`Re-initiating fresh request to Meghana Foods (Attempt ${nextRetry}/3)...`, 'success');
    }
  };

  const handleSecondary = () => {
    if (onPickDifferentRestaurant) {
      onPickDifferentRestaurant();
    } else {
      toast.show('Navigating back to Discovery Screen (Cart items saved)', 'success');
    }
  };

  const handleSupport = () => {
    toast.show('Sharing Timeout Code: E_ORD_TIMEOUT_504 to support...', 'success');
  };

  return (
    <ErrorStateView
      severity="warn"
      severityLabel="ORDER PLACEMENT TIMEOUT"
      errorCode="E_ORD_TIMEOUT_504"
      illustration={<OrderTimeoutIllustration />}
      headline="Took longer than expected."
      headlineEmphasis="longer than expected"
      body="We couldn't reach Meghana Foods, Koramangala in 30 seconds. They might be busy with peak-hour orders. We've already retried twice."
      bodyBold={['Meghana Foods, Koramangala']}
      header={{
        title: 'Placing order',
        subtitle: 'Step 4 of 4 · Confirming with restaurant',
        onBack: () => {
          if (onPickDifferentRestaurant) {
            onPickDifferentRestaurant();
          } else {
            router.back();
          }
        }
      }}
      reassure={{
        icon: 'success',
        text: "No charge yet. Your wallet, UPI, and cards are untouched · we'll only debit if the order is confirmed",
        boldParts: ['No charge yet.']
      }}
      diagnosticChips={[
        { text: 'Meghana Foods', icon: require('@assets/images/emojis/store.png') },
        { text: `Retried ${retries}/3`, icon: require('@assets/images/emojis/retry_loop.png') },
        { text: 'Peak 19:30-21:30', icon: require('@assets/images/emojis/red_circle.png'), isLive: true }
      ]}
      primaryCta={{
        text: 'Try once more',
        icon: RefreshCw,
        style: 'amber',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Pick a different restaurant',
        icon: Search,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
      disableScroll={true}
    />
  );
}

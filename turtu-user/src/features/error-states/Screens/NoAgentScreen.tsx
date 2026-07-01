import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { NoAgentIllustration } from '../Components/ErrorStateIllustrations';
import { Clock, X } from '@/icons';

export type NoAgentScreenProps = {
  onWait?: () => void;
  onCancel?: () => void;
};

export function NoAgentScreen({ onWait, onCancel }: NoAgentScreenProps) {
  const toast = useToast();
  const router = useRouter();

  const handlePrimary = () => {
    if (onWait) {
      onWait();
    } else {
      toast.show('Order kept active. Monitoring rider dispatch...', 'success');
    }
  };

  const handleSecondary = () => {
    if (onCancel) {
      onCancel();
    } else {
      toast.show('Order #LB28A4F71 cancelled. 100% refund initiated to source.', 'success');
    }
  };

  const handleSupport = () => {
    toast.show('Shared Order ID: #LB28A4F71 and status "No Agent" with agent.', 'success');
  };

  return (
    <ErrorStateView
      severity="warn"
      severityLabel="NO AGENTS NEAR YOU"
      errorCode="E_AGT_NONE_NEAR"
      illustration={<NoAgentIllustration />}
      headline="No delivery agents nearby"
      headlineEmphasis="delivery agents"
      body="All agents within 3 km of Meghana Foods are currently busy. Peak hours mean longer waits — we're actively dispatching one for your order."
      bodyBold={['Meghana Foods']}
      header={{
        title: 'Order placed',
        subtitle: '#LB28A4F71 · Awaiting agent',
        onBack: () => {
          if (onCancel) {
            onCancel();
          } else {
            router.back();
          }
        }
      }}
      reassure={{
        icon: 'success',
        text: "Order is confirmed. Restaurant has started preparing · we'll auto-assign an agent within 5 minutes",
        boldParts: ['Order is confirmed.']
      }}
      diagnosticChips={[
        { text: '0 available', icon: require('@assets/images/emojis/agent.png') },
        { text: 'Within 3 km', icon: require('@assets/images/emojis/address.png') },
        { text: 'Peak 20:15', icon: require('@assets/images/emojis/red_circle.png'), isLive: true }
      ]}
      primaryCta={{
        text: 'Wait for auto-assign',
        icon: Clock,
        style: 'amber',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Cancel & full refund',
        icon: X,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
      disableScroll={true}
    />
  );
}

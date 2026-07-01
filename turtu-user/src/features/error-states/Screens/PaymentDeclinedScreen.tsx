import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { PaymentDeclinedIllustration } from '../Components/ErrorStateIllustrations';
import { CreditCard, RefreshCw } from '@/icons';

export type PaymentDeclinedScreenProps = {
  onTryDifferentMethod?: () => void;
  onRetrySameCard?: () => void;
};

export function PaymentDeclinedScreen({ onTryDifferentMethod, onRetrySameCard }: PaymentDeclinedScreenProps) {
  const toast = useToast();
  const router = useRouter();
  const [retryCount, setRetryCount] = useState(0);

  const handlePrimary = () => {
    if (onTryDifferentMethod) {
      onTryDifferentMethod();
    } else {
      toast.show('Returning to Payment Selection screen', 'success');
    }
  };

  const handleSecondary = () => {
    if (onRetrySameCard) {
      onRetrySameCard();
    } else {
      const nextCount = retryCount + 1;
      setRetryCount(nextCount);
      if (nextCount >= 2) {
        toast.show('Declined again. Try a different method recommended.', 'error');
      } else {
        toast.show('Triggering fresh authorization attempt with same card...', 'success');
      }
    }
  };

  const handleSupport = () => {
    toast.show('Opening live chat with error details: E_PAY_DECLINED_402, Txn: TXN_HDFC_4729', 'success');
  };

  return (
    <ErrorStateView
      severity="warn"
      severityLabel="PAYMENT DECLINED"
      errorCode="E_PAY_DECLINED_402"
      illustration={<PaymentDeclinedIllustration />}
      headline="Your payment was declined"
      headlineEmphasis="payment was declined"
      body="Your bank refused the transaction for ₹487. This usually means insufficient balance, a daily limit hit, or your bank temporarily blocking online payments."
      bodyBold={['₹487']}
      header={{
        title: 'Payment',
        subtitle: 'Step 4 of 4 · Final review',
        onBack: () => {
          if (onTryDifferentMethod) {
            onTryDifferentMethod();
          } else {
            router.back();
          }
        }
      }}
      reassure={{
        icon: 'success',
        text: 'No money was charged. Your cart and address are saved · the order will place once payment goes through',
        boldParts: ['No money was charged.']
      }}
      diagnosticChips={[
        { text: 'HDFC •••• 4729', icon: require('@assets/images/emojis/store.png') },
        { text: '2 sec ago', icon: require('@assets/images/emojis/timeout.png') },
        { text: '₹487 · COD ineligible' }
      ]}
      primaryCta={{
        text: 'Try a different method',
        icon: CreditCard,
        style: 'amber',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Retry with same card',
        icon: RefreshCw,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
      disableScroll={true}
    />
  );
}

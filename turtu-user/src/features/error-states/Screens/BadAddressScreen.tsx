import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { BadAddressIllustration } from '../Components/ErrorStateIllustrations';
import { MapPin, Bell } from '@/icons';

export type BadAddressScreenProps = {
  onPickDifferentAddress?: () => void;
};

export function BadAddressScreen({ onPickDifferentAddress }: BadAddressScreenProps) {
  const toast = useToast();
  const router = useRouter();
  const [isWaitlisted, setIsWaitlisted] = useState(false);

  const handlePrimary = () => {
    if (onPickDifferentAddress) {
      onPickDifferentAddress();
    } else {
      toast.show('Navigating to Address Selection Screen...', 'success');
    }
  };

  const handleSecondary = () => {
    setIsWaitlisted(true);
    toast.show('Pin code 560066 added to waitlist! We\'ll notify you.', 'success');
  };

  const handleSupport = () => {
    toast.show('Opening live chat with support about location serviceability...', 'success');
  };

  return (
    <ErrorStateView
      severity="warn"
      severityLabel="ADDRESS NOT DELIVERABLE"
      errorCode="E_ADDR_INVALID"
      illustration={<BadAddressIllustration />}
      headline="We don't deliver here yet"
      headlineEmphasis="deliver here yet"
      body="Your address Whitefield Main Road, 560066 is outside our current 6 km service radius from Meghana Foods Koramangala. We're expanding fast — usually 2–3 new pin codes per week."
      bodyBold={['Whitefield Main Road, 560066', '2–3 new pin codes per week']}
      header={{
        title: 'Delivery address',
        subtitle: 'We can\'t deliver to this location',
        onBack: () => {
          if (onPickDifferentAddress) {
            onPickDifferentAddress();
          } else {
            router.back();
          }
        }
      }}
      reassure={{
        icon: 'success',
        text: 'Order not charged. Try a closer address, switch to a Whitefield-area restaurant, or join the waitlist for this pin code',
        boldParts: ['Order not charged.']
      }}
      diagnosticChips={[
        { text: '560066', icon: require('@assets/images/emojis/address.png') },
        { text: '12 km away', icon: require('@assets/images/emojis/ruler.png') },
        { text: 'Max 6 km', icon: require('@assets/images/emojis/target.png') }
      ]}
      primaryCta={{
        text: 'Pick a different address',
        icon: MapPin,
        style: 'amber',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: isWaitlisted ? 'Waitlist Joined' : 'Notify me when you arrive',
        icon: Bell,
        onPress: handleSecondary,
        disabled: isWaitlisted
      }}
      onSupportPress={handleSupport}
      disableScroll={true}
    />
  );
}

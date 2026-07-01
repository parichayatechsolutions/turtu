import { Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { LocationDeniedIllustration } from '../Components/ErrorStateIllustrations';
import { Settings, MapPin } from '@/icons';

export type LocationDeniedScreenProps = {
  onOpenSettings?: () => void;
  onTypeManually?: () => void;
  onBack?: () => void;
  onSupportPress?: () => void;
};

export function LocationDeniedScreen({ onOpenSettings, onTypeManually, onBack, onSupportPress }: LocationDeniedScreenProps) {
  const toast = useToast();
  const router = useRouter();

  const handlePrimary = () => {
    if (onOpenSettings) {
      onOpenSettings();
    } else {
      toast.show('Opening saved addresses...', 'success');
      router.push('/(app)/saved-addresses' as any);
    }
  };

  const handleSecondary = () => {
    if (onTypeManually) {
      onTypeManually();
    } else {
      toast.show('Opening manual address entry form...', 'success');
      router.push({
        pathname: '/(app)/saved-addresses',
        params: { openAdd: 'true' }
      } as any);
    }
  };

  const handleSupport = () => {
    if (onSupportPress) {
      onSupportPress();
    } else {
      toast.show('Opening live chat with support about location...', 'success');
    }
  };

  return (
    <ErrorStateView
      severity="info"
      severityLabel="LOCATION ACCESS DENIED"
      errorCode="E_LOC_DENIED"
      illustration={<LocationDeniedIllustration />}
      headline="Location access blocked"
      headlineEmphasis="access blocked"
      body="We can't auto-detect your address because location is turned off. Either enable location in Settings, or just type your address manually — both work fine."
      bodyBold={['enable location in Settings']}
      reassure={{
        icon: 'info',
        text: 'Privacy first. We only use location at the moment of order — never tracked in the background, never sold',
        boldParts: ['Privacy first.']
      }}
      diagnosticChips={[
        { text: '🔒 Permission denied', boldParts: ['denied'] },
        { text: `📱 ${Platform.OS === 'ios' ? 'iOS' : 'Android'} Settings`, boldParts: ['Settings'] }
      ]}
      primaryCta={{
        text: 'Open Settings',
        icon: Settings,
        style: 'ink',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Type address manually',
        icon: MapPin,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
      header={{
        title: 'Set delivery location',
        subtitle: 'We need to know where to send your order',
        onBack: onBack || (() => router.back())
      }}
    />
  );
}

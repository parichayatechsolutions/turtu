import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { NetworkOfflineIllustration } from '../Components/ErrorStateIllustrations';
import { RefreshCw, Search } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

export function NetworkOfflineScreen({
  onTryReconnecting,
  onBrowseCachedMenu,
  onBack,
}: {
  onTryReconnecting?: () => void;
  onBrowseCachedMenu?: () => void;
  onBack?: () => void;
} = {}) {
  const toast = useToast();
  const theme = useTheme();

  const handlePrimary = () => {
    if (onTryReconnecting) {
      onTryReconnecting();
    } else {
      toast.show('Pinging server... Connection restored!', 'success');
    }
  };

  const handleSecondary = () => {
    if (onBrowseCachedMenu) {
      onBrowseCachedMenu();
    } else {
      toast.show('Opening cached menu in read-only mode', 'success');
    }
  };

  const handleSupport = () => {
    toast.show('Waiting for internet connection to start chat...', 'warning');
  };

  return (
    <ErrorStateView
      severity="info"
      severityLabel="NO INTERNET CONNECTION"
      errorCode="E_NET_OFFLINE"
      illustration={<NetworkOfflineIllustration />}
      headline="You're offline"
      headlineEmphasis="offline"
      body="Can't reach LocalBites servers. Check your WiFi or mobile data. Your last-viewed restaurants and cart are still here, cached locally."
      bodyBold={['WiFi or mobile data']}
      disableBlob={true}
      reassure={{
        icon: 'info',
        text: (
          <ThemedText variant="small" style={{ color: theme.colors.text, paddingHorizontal: 0, lineHeight: 20 }}>
            <ThemedText variant="smallStrong" style={{ color: theme.colors.success }}>
              Cached browsing works.
            </ThemedText>{' '}
            <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
              Your cart is saved
            </ThemedText>{' '}
            · we'll auto-sync the moment you're back online
          </ThemedText>
        )
      }}
      diagnosticChips={[
        { text: '0 bars', icon: require('@assets/images/emojis/signal_bars.png'), boldParts: ['0'] },
        { text: 'Last ping 2 min ago', icon: require('@assets/images/emojis/refresh.png'), boldParts: ['2'] },
        { text: '4 items cached', icon: require('@assets/images/emojis/floppy_disk.png'), boldParts: ['4'] }
      ]}
      primaryCta={{
        text: 'Try reconnecting',
        icon: RefreshCw,
        style: 'ink',
        onPress: handlePrimary
      }}
      secondaryCta={{
        text: 'Browse cached menu',
        icon: Search,
        onPress: handleSecondary
      }}
      header={{
        title: 'Connection issue',
        subtitle: 'Last sync · 2 min ago',
        subtitleBold: ['2 min ago'],
        onBack: onBack || onTryReconnecting
      }}
      onSupportPress={handleSupport}
    />
  );
}

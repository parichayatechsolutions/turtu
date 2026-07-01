import { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useToast } from '@/components/ui/toast';
import { ErrorStateView } from '../Components/ErrorStateView';
import { OtpFailedIllustration } from '../Components/ErrorStateIllustrations';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii } from '@/theme';
import { Phone, Send } from '@/icons';

export interface OtpFailedScreenProps {
  onBackToPhone?: () => void;
}

export function OtpFailedScreen({ onBackToPhone }: OtpFailedScreenProps = {}) {
  const theme = useTheme();
  const toast = useToast();
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handlePrimary = () => {
    if (secondsLeft > 0) {
      toast.show(`Cooldown active. Please wait ${secondsLeft}s`, 'warning');
      return;
    }
    setSecondsLeft(60);
    toast.show('New OTP sent to +91 9876543210', 'success');
  };

  const handleSecondary = () => {
    toast.show('Initiating OTP verification call...', 'success');
  };

  const handleSupport = () => {
    toast.show('Connecting with verification support...', 'success');
  };

  const formattedTime = `0:${secondsLeft < 10 ? '0' : ''}${secondsLeft}`;

  return (
    <ErrorStateView
      severity="danger"
      severityLabel="WRONG OTP · 3rd ATTEMPT"
      errorCode="E_OTP_INVALID_22"
      illustration={<OtpFailedIllustration />}
      headline="That OTP is wrong"
      headlineEmphasis="wrong"
      body="You've tried 3 times. For security, we've paused new OTP requests for 60 seconds. Make sure the SMS sender ID is VK-LOCBTS — anything else is fraud."
      bodyBold={['3 times', '60 seconds', 'VK-LOCBTS']}
      header={onBackToPhone ? {
        title: 'OTP Verification',
        subtitle: 'Wrong attempt limit',
        onBack: onBackToPhone
      } : undefined}
      reassure={{
        icon: 'info',
        text: 'Account is safe. No login was created · the 60-second cooldown protects you from brute-force attempts.',
        boldParts: ['Account is safe.']
      }}
      diagnosticChips={[
        { text: 'Tried 3/3', icon: require('@assets/images/emojis/otp.png') },
        { text: secondsLeft > 0 ? `Locked ${secondsLeft}s` : 'Unlocked', icon: secondsLeft > 0 ? require('@assets/images/emojis/red_circle.png') : require('@assets/images/emojis/check_mark.png'), isLive: secondsLeft > 0 },
        { text: 'Sender VK-LOCBTS', icon: require('@assets/images/emojis/envelope.png') }
      ]}
      primaryCta={{
        text: secondsLeft > 0 ? `Resend in ${formattedTime}` : 'Resend OTP',
        icon: Send,
        style: 'danger',
        onPress: handlePrimary,
        disabled: secondsLeft > 0
      }}
      secondaryCta={{
        text: 'Get OTP via call instead',
        icon: Phone,
        onPress: handleSecondary
      }}
      onSupportPress={handleSupport}
      disableScroll={true}
    >
      {/* 4-digit OTP cells showing incorrect try */}
      <View style={styles.otpRow}>
        <View style={[styles.otpCell, { borderColor: theme.colors.danger, backgroundColor: theme.colors.dangerSurface }]}>
          <ThemedText style={[styles.otpText, { color: theme.colors.danger }]}>9</ThemedText>
        </View>
        <View style={[styles.otpCell, { borderColor: theme.colors.danger, backgroundColor: theme.colors.dangerSurface }]}>
          <ThemedText style={[styles.otpText, { color: theme.colors.danger }]}>2</ThemedText>
        </View>
        <View style={[styles.otpCell, { borderColor: theme.colors.danger, backgroundColor: theme.colors.dangerSurface }]}>
          <ThemedText style={[styles.otpText, { color: theme.colors.danger }]}>3</ThemedText>
        </View>
        <View style={[styles.otpCell, { borderColor: theme.colors.danger, backgroundColor: theme.colors.dangerSurface }]}>
          <ThemedText style={[styles.otpText, { color: theme.colors.danger }]}>1</ThemedText>
        </View>
      </View>
    </ErrorStateView>
  );
}

const styles = StyleSheet.create({
  otpRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    marginVertical: spacing.md,
  },
  otpCell: {
    width: 44,
    height: 52,
    borderWidth: 1.5,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpText: {
    fontSize: 20,
    fontWeight: '700',
  },
});

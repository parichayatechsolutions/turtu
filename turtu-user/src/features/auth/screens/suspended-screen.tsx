import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme';
import { AlertCircle } from 'lucide-react-native';
import type { SuspendedScreenProps, LockoutScreenProps } from '@/features/auth/types';

const LOCKOUT_SECONDS = 10 * 60; // 10 minutes per PRD 9.1.3

// ─── Suspended Account ───────────────────────────────────────────────────────

export function SuspendedScreen({ onBack, onContactSupport }: SuspendedScreenProps) {
  const { colors, spacing, radii } = useTheme();
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <Stack align="center" gap="none" style={{ flex: 1, padding: spacing['2xl'] }}>
        <View
          style={{
            width: spacing['23'],
            height: spacing['23'],
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            backgroundColor: colors.allert,
            borderColor: colors.warningBorder,
            borderRadius: radii.sheet,
            marginBottom: spacing.xl,
          }}
        >
          <AlertCircle size={40} color={colors.warning} strokeWidth={1.5} />
        </View>

        <ThemedText variant="h1" style={{ textAlign: 'center', marginBottom: spacing.sm }}>
          Account Suspended
        </ThemedText>
        <ThemedText
          variant="body"
          color="textSecondary"
          style={{ textAlign: 'center', marginBottom: spacing['2xl'], maxWidth: 300 }}
        >
          This account has been suspended. Please contact our support team for assistance.
        </ThemedText>

        <Stack gap="sm" style={{ width: '90%' }}>
          <Button title="💬  Contact Support" variant="primary" size="lg" fullWidth onPress={onContactSupport} />
          <Button title="Try a different number" variant="secondary" size="md" fullWidth onPress={onBack} />
        </Stack>
      </Stack>
    </SafeAreaView>
  );
}

// ─── OTP / Resend Lockout ─────────────────────────────────────────────────────

export function LockoutScreen({ reason, onUseDifferentNumber }: LockoutScreenProps) {
  const { colors, spacing, radii } = useTheme();
  const [seconds, setSeconds] = useState(LOCKOUT_SECONDS);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) { clearInterval(timerRef.current!); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current!);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(1, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  const title = reason === 'otp' ? 'Too many attempts' : "You've reached the resend limit";
  const desc =
    reason === 'otp'
      ? 'For your security, please wait before trying again.'
      : 'You can request a new OTP in 10 minutes. Check your message inbox or try a different number.';

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <Stack align="center" justify="center" gap="none" style={{ flex: 1, padding: spacing['2xl'] }}>
        <View
          style={{
            width: spacing['23'],
            height: spacing['23'],
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            backgroundColor: colors.dangerSurface,
            borderColor: colors.dangerBorder,
            borderRadius: radii.card,
            marginBottom: spacing.xl,
          }}
        >
          <ThemedText variant="display">🔒</ThemedText>
        </View>

        <ThemedText variant="display" style={{ textAlign: 'center', marginBottom: spacing.sm }}>
          {title}
        </ThemedText>
        <ThemedText
          variant="body"
          color="textSecondary"
          style={{ textAlign: 'center', marginBottom: spacing['2xl'], maxWidth: 280 }}
        >
          {desc}
        </ThemedText>

        <View
          style={{
            alignItems: 'center',
            paddingVertical: spacing.xl,
            paddingHorizontal: spacing['8'],
            minWidth: spacing['55'],
            backgroundColor: colors.secondary,
            borderRadius: radii.card,
            marginBottom: spacing.xl,
          }}
        >
          <ThemedText
            variant="caption"
            style={{
              color: colors.textOverlayMuted,
              textTransform: 'uppercase',
              letterSpacing: 2,
              marginBottom: spacing.xs,
            }}
          >
            Try again in
          </ThemedText>
          <ThemedText variant="display" style={{ color: colors.textOnDark, letterSpacing: 2 }}>
            {mm}:{ss}
          </ThemedText>
        </View>

        <Stack gap="sm" style={{ width: '100%' }}>
          <Button title="Use a different number" variant="secondary" size="md" fullWidth onPress={onUseDifferentNumber} />
          <Button title="Need help? Contact support" variant="ghost" size="sm" fullWidth onPress={() => { }} />
        </Stack>
      </Stack>
    </SafeAreaView>
  );
}


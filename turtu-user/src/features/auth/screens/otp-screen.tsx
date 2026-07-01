import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme';
import { OtpInput } from '@/features/auth/components/otp-input';
import { ArrowRight, AlertCircle } from '@/icons';
import type { OtpScreenProps } from '@/features/auth/types';

const OTP_LENGTH = 4;
const RESEND_SECONDS = 30;
const MAX_RESENDS = 3;
const MAX_WRONG = 3;

export function OtpScreen({ phone, onBack, onVerified, onLockout }: OtpScreenProps) {
  const { colors, spacing, radii } = useTheme();

  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [alertMsg, setAlertMsg] = useState<{ type: 'error' | 'warn'; title: string; body: string } | null>(null);
  const [otpState, setOtpState] = useState<'idle' | 'error' | 'success'>('idle');
  const [isVerifying, setIsVerifying] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // shakeRef holds the shake() function exposed by OtpInput via shakeRef prop.
  const shakeRef = useRef<(() => void) | null>(null);

  const formatted = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
  const otpValue = digits.join('');
  const isComplete = otpValue.length === OTP_LENGTH;

  useEffect(() => { startCountdown(); return () => clearTimer(); }, []);

  function clearTimer() {
    if (timerRef.current) clearInterval(timerRef.current);
  }

  function startCountdown() {
    clearTimer();
    setCanResend(false);
    setCountdown(RESEND_SECONDS);
    timerRef.current = setInterval(() => {
      setCountdown((s) => {
        if (s <= 1) { clearTimer(); setCanResend(true); return 0; }
        return s - 1;
      });
    }, 1000);
  }

  function handleResend() {
    if (!canResend || resendCount >= MAX_RESENDS) return;
    const next = resendCount + 1;
    setResendCount(next);
    setDigits(['', '', '', '']);
    setOtpState('idle');
    setAlertMsg({
      type: 'warn',
      title: 'New OTP sent.',
      body: `${MAX_RESENDS - next} resend${MAX_RESENDS - next === 1 ? '' : 's'} remaining`,
    });
    if (next >= MAX_RESENDS) {
      setTimeout(() => onLockout('resend'), 1200);
    } else {
      startCountdown();
    }
  }

  async function handleVerify() {
    if (!isComplete) return;
    setIsVerifying(true);
    await new Promise((r) => setTimeout(r, 600));

    if (otpValue === '1234') {
      setOtpState('success');
      setAlertMsg(null);
      setTimeout(() => onVerified(true), 700);
    } else {
      const next = wrongAttempts + 1;
      setWrongAttempts(next);
      setOtpState('error');
      shakeRef.current?.();
      if (next >= MAX_WRONG) {
        setTimeout(() => onLockout('otp'), 600);
      } else {
        setAlertMsg({
          type: 'error',
          title: 'Incorrect OTP.',
          body: `${MAX_WRONG - next} attempt${MAX_WRONG - next === 1 ? '' : 's'} remaining`,
        });
      }
    }
    setIsVerifying(false);
  }

  const mm = Math.floor(countdown / 60);
  const ss = String(countdown % 60).padStart(2, '0');

  const alertBg = alertMsg?.type === 'error' ? colors.dangerSurface : colors.warningSurface;
  const alertBorder = alertMsg?.type === 'error' ? colors.dangerBorder : colors.warningBorder;
  const alertTextColor = alertMsg?.type === 'error' ? colors.danger : colors.warning;

  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, paddingBottom: spacing['16'] }}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Stack gap="none" style={{ flex: 1, padding: spacing.lg }}>

            <ThemedText variant="display" style={{ marginBottom: spacing.sm }}>
              Verify your number.
            </ThemedText>

            <ThemedText variant="body" color="textSecondary" style={{ marginBottom: spacing.xl }}>
              Enter the 4-digit code we sent to your number
            </ThemedText>

            <Row
              align="center"
              style={{
                padding: spacing.md,
                borderWidth: 1,
                backgroundColor: colors.successSurface,
                borderColor: colors.successBorder,
                borderRadius: radii.md,
                marginBottom: spacing.xl,
              }}
            >
              <Stack gap="none" style={{ flex: 1 }}>
                <ThemedText variant="caption" style={{ color: colors.primary }}>
                  Code sent to
                </ThemedText>
                <ThemedText variant="bodyStrong">{formatted}</ThemedText>
              </Stack>
              <Pressable onPress={onBack} hitSlop={8}>
                <ThemedText variant="caption" style={{ color: colors.primary }}>
                  Edit
                </ThemedText>
              </Pressable>
            </Row>

            {alertMsg && (
              <Row
                align="center"
                gap="sm"
                style={{
                  padding: spacing.md,
                  borderWidth: 1,
                  backgroundColor: alertBg,
                  borderColor: alertBorder,
                  borderRadius: radii.md,
                  marginBottom: spacing.lg,
                }}
              >
                <AlertCircle size={16} color={alertTextColor} strokeWidth={2.5} />
                <ThemedText variant="smallStrong" style={{ color: alertTextColor, flex: 1 }}>
                  <ThemedText variant="small" style={{ color: alertTextColor }}>
                    {alertMsg.title}
                  </ThemedText>
                  {' '}{alertMsg.body}
                </ThemedText>
              </Row>
            )}

            <ThemedText
              variant="captionStrong"
              color="textMuted"
              style={{ textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.sm }}
            >
              One-Time Password
            </ThemedText>

            <OtpInput
              value={digits}
              onChange={(v) => { setDigits(v); setOtpState('idle'); setAlertMsg(null); }}
              hasError={otpState === 'error'}
              isSuccess={otpState === 'success'}
              shakeRef={shakeRef}
            />

            <Stack align="center" gap="xs" style={{ marginTop: spacing.xl, marginBottom: spacing.lg }}>
              {canResend ? (
                <Pressable onPress={handleResend} disabled={resendCount >= MAX_RESENDS} hitSlop={8}>
                  <ThemedText
                    variant="smallStrong"
                    style={{ color: resendCount >= MAX_RESENDS ? colors.textMuted : colors.primary }}
                  >
                    Resend OTP
                  </ThemedText>
                </Pressable>
              ) : (
                <ThemedText variant="small" color="textMuted">
                  Resend code in{' '}
                  <ThemedText variant="smallStrong" style={{ color: colors.text }}>
                    {mm}:{ss}
                  </ThemedText>
                </ThemedText>
              )}
              <ThemedText variant="caption" color="textMuted">
                {MAX_WRONG - wrongAttempts} of {MAX_WRONG} attempts remaining
              </ThemedText>
            </Stack>

            <Button
              title={otpState === 'success' ? '✓ Verified' : 'Verify'}
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={ArrowRight}
              disabled={!isComplete || otpState === 'success'}
              loading={isVerifying}
              onPress={handleVerify}
              textColor={!isComplete ? colors.textSecondary : colors.textOnActive}
              style={!isComplete ? { backgroundColor: colors.divider } : { backgroundColor: colors.surfaceActive }}

            />
          </Stack>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}


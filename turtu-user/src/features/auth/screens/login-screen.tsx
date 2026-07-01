import { useState } from 'react';
import { Pressable } from 'react-native';
import { Row, Screen } from '@/components/layout';
import { Icon, ArrowLeft } from '@/icons';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/features/auth/store/auth-slice';
import { useTheme } from '@/theme';
import { FirstUserNameScreen } from '@/features/auth/screens/first-user-name-screen';
import { OtpScreen } from '@/features/auth/screens/otp-screen';
import { PhoneScreen } from '@/features/auth/screens/phone-screen';
import { LockoutScreen, SuspendedScreen } from '@/features/auth/screens/suspended-screen';
import type { Step, LoginScreenProps } from '@/features/auth/types';

export function LoginScreen({ onAuthenticated }: LoginScreenProps) {
  const { colors, spacing, radii } = useTheme();
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [lockoutReason, setLockoutReason] = useState<'otp' | 'resend'>('otp');

  // Demo: phone '9999999999' triggers suspended. Replace with real API response.
  function handleContinue() {
    if (phone === '9999999999') { setStep('suspended'); return; }
    setStep('otp');
  }

  function handleGoogleSignIn() {
    // TODO: exchange Google token for app credentials, then dispatch setCredentials
    onAuthenticated?.();
  }

  function handleOtpVerified(isNewUser: boolean) {
    if (isNewUser) {
      setStep('name');
    } else {
      // Returning user verified — dispatch credentials so _layout.tsx auth gate
      // automatically navigates to /(app)/(tabs). Replace the demo values with
      // real user + token from the OTP verification API response.
      void dispatch(setCredentials({
        user: { id: phone, email: '', name: '' },
        accessToken: 'DEMO_TOKEN',
      }));
    }
  }

  function handleLockout(reason: 'otp' | 'resend') {
    setLockoutReason(reason);
    setStep('lockout');
  }

  function handleNameContinue(name: string) {
    // New user — dispatch credentials so _layout.tsx auth gate navigates to home.
    // Replace demo values with the real user object returned by the save-name API.
    void dispatch(setCredentials({
      user: { id: phone, email: '', name },
      accessToken: 'DEMO_TOKEN',
    }));
  }

  function resetToPhone() {
    setPhone('');
    setStep('phone');
  }

  const showBackNav = step === 'otp' || step === 'suspended' || step === 'lockout';

  return (
    <Screen padding="none" edges={['top', 'bottom']}>
      {showBackNav && (
        <Row
          align="center"
          style={{
            height: spacing['14'],
            paddingHorizontal: spacing.lg,
          }}
        >
          <Pressable
            onPress={() => setStep('phone')}
            style={({ pressed }) => ({
              width: spacing['10'],
              height: spacing['10'],
              borderRadius: radii.md,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: pressed ? colors.surfaceMuted : colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            })}
            hitSlop={8}
          >
            <Icon icon={ArrowLeft} size="md" color="text" />
          </Pressable>
        </Row>
      )}

      {step === 'phone' && (
        <PhoneScreen
          phone={phone}
          onPhoneChange={setPhone}
          onContinue={handleContinue}
          onGoogleSignIn={handleGoogleSignIn}
        />
      )}

      {step === 'otp' && (
        <OtpScreen
          phone={phone}
          onBack={() => setStep('phone')}
          onVerified={handleOtpVerified}
          onLockout={handleLockout}
        />
      )}

      {step === 'name' && <FirstUserNameScreen onContinue={handleNameContinue} />}

      {step === 'suspended' && (
        <SuspendedScreen onBack={resetToPhone} onContactSupport={() => { }} />
      )}

      {step === 'lockout' && (
        <LockoutScreen reason={lockoutReason} onUseDifferentNumber={resetToPhone} />
      )}
    </Screen>
  );
}

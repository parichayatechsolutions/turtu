import { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Linking } from 'react-native';
import { useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets, EdgeInsets } from 'react-native-safe-area-context';
import { Lock, Ban } from 'lucide-react-native';

import { useTheme, type Theme } from '@/theme';
import { performLoginSuccess, setLockout, setSuspended } from '@/features/auth/store/auth-slice';
import {
  approvalStatusHydrated,
  setProfile,
  setVehicleDetails,
  setDocumentState,
} from '@/features/onboarding/store/onboarding-slice';
import { secureStorage, StorageKeys } from '@/lib/secure-storage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import { AuthHero } from '@/features/auth/components/AuthHero';
import { PhoneStep } from '@/features/auth/components/PhoneStep';
import { OtpStep } from '@/features/auth/components/OtpStep';
import { GateCard } from '@/features/auth/components/GateCard';
import { useToast } from '@/components/ui/toast';

type LoginStep = 'phone' | 'otp';

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const styles = makeStyles(theme, insets);
  const dispatch = useAppDispatch();
  const { show } = useToast();

  const lockoutUntil = useAppSelector((s) => s.auth.lockoutUntil);
  const isSuspended = useAppSelector((s) => s.auth.isSuspended);

  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');

  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const [resendsLeft, setResendsLeft] = useState(3);
  const [attempts, setAttempts] = useState(0);

  const shakeOffset = useSharedValue(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (resendTimer > 0 && step === 'otp') {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer, step]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (lockoutUntil) {
      const updateLockTimer = () => {
        const remaining = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
        setTimeLeft(remaining);
        if (remaining === 0) {
          dispatch(setLockout(null));
          setAttempts(0);
        }
      };
      updateLockTimer();
      interval = setInterval(updateLockTimer, 1000);
    }
    return () => clearInterval(interval);
  }, [lockoutUntil, dispatch]);

  const triggerShake = () => {
    shakeOffset.value = withSequence(
      withTiming(-7, { duration: 50 }),
      withTiming(7, { duration: 100 }),
      withTiming(-7, { duration: 100 }),
      withTiming(7, { duration: 100 }),
      withTiming(0, { duration: 50 })
    );
  };

  const shakeStyle = { transform: [{ translateX: shakeOffset }] };

  const handlePhoneSubmit = () => {
    if (phone.length === 10) {
      setStep('otp');
      setResendTimer(30);
      setResendsLeft(3);
      setOtp(['', '', '', '']);
      setOtpError('');
      show(`OTP sent to +91 ${phone}`, 'success');
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 4) return;

    if (code === '1234') {
      if (phone === '9999999999') {
        show('This account has been suspended', 'error');
        dispatch(setSuspended(true));
        return;
      }

      // Check if this phone number has an approval status in secure storage
      const storedStatus = await secureStorage.getItem(`${StorageKeys.approvalStatus}_${phone}`);
      const hasOnboarded = storedStatus !== null && storedStatus !== 'none';

      show('Verified! Welcome back, Suresh', 'success');

      if (hasOnboarded) {
        dispatch(approvalStatusHydrated(storedStatus as any));
        await secureStorage.setItem(StorageKeys.approvalStatus, storedStatus);

        // Hydrate profile details
        const storedProfileStr = await secureStorage.getItem(`onboarding.profile_${phone}`);
        if (storedProfileStr) {
          try {
            dispatch(setProfile(JSON.parse(storedProfileStr)));
          } catch (e) {
            console.error('Failed to parse profile', e);
          }
        }

        // Hydrate vehicle details
        const storedVehicleStr = await secureStorage.getItem(`onboarding.vehicle_${phone}`);
        if (storedVehicleStr) {
          try {
            dispatch(setVehicleDetails(JSON.parse(storedVehicleStr)));
          } catch (e) {
            console.error('Failed to parse vehicle details', e);
          }
        }

        // Hydrate documents
        const storedDocsStr = await secureStorage.getItem(`onboarding.documents_${phone}`);
        if (storedDocsStr) {
          try {
            const docsObj = JSON.parse(storedDocsStr);
            Object.keys(docsObj).forEach((k) => {
              dispatch(setDocumentState({ type: k as any, docState: docsObj[k] }));
            });
          } catch (e) {
            console.error('Failed to parse documents', e);
          }
        }
      } else {
        dispatch(approvalStatusHydrated('none'));
        await secureStorage.removeItem(StorageKeys.approvalStatus);
      }

      dispatch(
        performLoginSuccess({
          accessToken: 'mock-token',
          refreshToken: 'mock-refresh',
          hasSeenOnboarding: hasOnboarded,
          user: {
            id: 'usr_' + phone,
            name: 'Suresh',
            phone: phone,
          },
        })
      );
    } else {
      triggerShake();
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setOtpError(`Incorrect OTP. ${3 - newAttempts} attempts remaining.`);
      setOtp(['', '', '', '']);

      if (newAttempts >= 3) {
        show('Locked for 10 minutes', 'error');
        dispatch(setLockout(Date.now() + 10 * 60 * 1000));
        setStep('phone');
      } else {
        show('Incorrect OTP', 'error');
      }
    }
  };

  const formatLockTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isLockedOut = lockoutUntil !== null && timeLeft > 0;

  let heroTitle = "Welcome, partner";
  let heroSub = "Sign in to start delivering with Turtu";

  if (isLockedOut) {
    heroTitle = "Login locked";
    heroSub = "Too many incorrect attempts";
  } else if (isSuspended) {
    heroTitle = "Account issue";
    heroSub = "We couldn't sign you in";
  } else if (step === 'otp') {
    heroTitle = "Verify your number";
    heroSub = "We sent a 4-digit code to your phone";
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        <ScrollView style={styles.bodyScroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" bounces={false}>

          <AuthHero title={heroTitle} subtitle={heroSub} />

          <View style={styles.bodyContent}>

            {isLockedOut ? (
              <GateCard
                icon={Lock}
                title="Too many attempts"
                subtitle="You've entered the wrong OTP 3 times. For your security, login is locked. Try again in:"
                action="timer"
                timerText={formatLockTimer(timeLeft)}
                onContactSupport={() => Linking.openURL('mailto:support@turtu.in')}
              />
            ) : isSuspended ? (
              <GateCard
                icon={Ban}
                title="Account suspended"
                subtitle="This rider account has been suspended by the Turtu operations team. Please contact your fleet manager or support to resolve this."
                action="contact"
                onContactSupport={() => Linking.openURL('mailto:support@turtu.com')}
              />
            ) : (
              <>
                {step === 'phone' && (
                  <PhoneStep
                    phone={phone}
                    setPhone={setPhone}
                    onSubmit={handlePhoneSubmit}
                  />
                )}

                {step === 'otp' && (
                  <OtpStep
                    phone={phone}
                    otp={otp}
                    otpError={otpError}
                    resendTimer={resendTimer}
                    resendsLeft={resendsLeft}
                    shakeStyle={shakeStyle}
                    onEditPhone={() => setStep('phone')}
                    onOtpChange={(t, i) => {
                      if (otpError) setOtpError('');
                      const val = t.replace(/[^0-9]/g, '');
                      const newOtp = [...otp];
                      newOtp[i] = val;
                      setOtp(newOtp);
                    }}
                    onOtpKeyPress={(e, i) => {
                      if (otpError) setOtpError('');
                      if (e.nativeEvent.key === 'Backspace' && !otp[i] && i > 0) {
                        const newOtp = [...otp];
                        newOtp[i - 1] = '';
                        setOtp(newOtp);
                      }
                    }}
                    onVerify={handleVerify}
                    onResend={() => {
                      if (resendsLeft > 0) {
                        setResendsLeft(prev => prev - 1);
                        setResendTimer(30);
                        setOtpError('');
                        setOtp(['', '', '', '']);
                        show('OTP resent', 'success');
                      }
                    }}
                  />
                )}
              </>
            )}

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function makeStyles(theme: Theme, insets: EdgeInsets) {
  const { colors, spacing } = theme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    bodyScroll: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
    },
    bodyContent: {
      flexGrow: 1,
      padding: spacing.xxl,
      paddingBottom: spacing['4xl'] + insets.bottom,
    },
  });
}

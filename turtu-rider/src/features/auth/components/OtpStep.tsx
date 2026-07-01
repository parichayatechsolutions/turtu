import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, TextInput as RNTextInput, Pressable } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useTheme, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';

interface OtpStepProps {
  phone: string;
  otp: string[];
  otpError: string;
  resendTimer: number;
  resendsLeft: number;
  shakeStyle: any;
  onEditPhone: () => void;
  onOtpChange: (text: string, index: number) => void;
  onOtpKeyPress: (e: any, index: number) => void;
  onVerify: () => void;
  onResend: () => void;
}

export function OtpStep({
  phone,
  otp,
  otpError,
  resendTimer,
  resendsLeft,
  shakeStyle,
  onEditPhone,
  onOtpChange,
  onOtpKeyPress,
  onVerify,
  onResend,
}: OtpStepProps) {
  const theme = useTheme();
  const styles = makeStyles(theme);

  // We need local refs to auto-focus inside this component if needed, 
  // but since we pass focus down, we can manage it here.
  const otpInputs = useRef<Array<RNTextInput | null>>([]);

  useEffect(() => {
    if (otp.join('') === '') {
      // Small delay ensures focus applies after animations/renders
      const timer = setTimeout(() => {
        otpInputs.current[0]?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [otp.join('')]);

  const handleTextChange = (text: string, index: number) => {
    onOtpChange(text, index);
    if (text && index < 3) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    onOtpKeyPress(e, index);
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    onResend();
    otpInputs.current[0]?.focus();
  };

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut}>
      <View style={styles.otpEditRow}>
        <ThemedText variant="bodySmall" color="textSecondary">
          Code sent to <ThemedText variant="bodySmall" style={{ fontWeight: '700' }}>+91 {phone}</ThemedText>
        </ThemedText>
        <Pressable onPress={onEditPhone} style={{ marginLeft: theme.spacing.xs, flexDirection: 'row', alignItems: 'center' }}>
          <ThemedText variant="bodySmall" color="primary" style={{ fontWeight: 'bold' }}>Edit</ThemedText>
        </Pressable>
      </View>

      <ThemedText variant="labelStrong" style={styles.fieldLabel}>Enter 4-digit OTP</ThemedText>
      
      <Animated.View style={[styles.otpBoxes, shakeStyle]}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[
            styles.otpBox,
            otp[i] ? styles.otpBoxFilled : null,
            otpError ? styles.otpBoxError : null,
          ]}>
            <RNTextInput
              ref={(el) => { otpInputs.current[i] = el; }}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              value={otp[i]}
              onChangeText={(t) => handleTextChange(t, i)}
              onKeyPress={(e) => handleKeyPress(e, i)}
            />
          </View>
        ))}
      </Animated.View>

      {!!otpError && (
        <ThemedText variant="caption" color="danger" style={{ marginTop: theme.spacing.xs }}>
          {otpError}
        </ThemedText>
      )}

      <Button
        title="Verify & continue"
        fullWidth
        style={{ marginTop: theme.spacing.xl }}
        disabled={otp.join('').length < 4}
        onPress={onVerify}
      />

      <View style={styles.resendRow}>
        <ThemedText variant="body" color="textSecondary">Didn't get it? </ThemedText>
        {resendTimer > 0 ? (
          <ThemedText variant="body" color="textSecondary">
            Resend in <ThemedText variant="body" style={styles.resendCount}>00:{resendTimer.toString().padStart(2, '0')}</ThemedText>
          </ThemedText>
        ) : resendsLeft > 0 ? (
          <Pressable onPress={handleResend} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ThemedText variant="body" color="primary" style={{ fontWeight: '700' }}>Resend OTP</ThemedText>
            <ThemedText variant="body" color="textSecondary"> · {resendsLeft} left</ThemedText>
          </Pressable>
        ) : (
          <ThemedText variant="body" color="textSecondary">
            No resends left
          </ThemedText>
        )}
      </View>

    </Animated.View>
  );
}

function makeStyles(theme: Theme) {
  const { colors, spacing, radii, fontFamilies } = theme;

  return StyleSheet.create({
    otpEditRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.xl,
    },
    fieldLabel: {
      marginBottom: spacing.sm,
      color: colors.text,
    },
    otpBoxes: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: spacing.md,
      marginBottom: spacing.sm,
    },
    otpBox: {
      flex: 1,
      height: 64,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: radii.cardMd,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    otpBoxFilled: {
      borderColor: colors.primary,
      backgroundColor: colors.successSurface,
    },
    otpBoxError: {
      borderColor: colors.danger,
      backgroundColor: colors.dangerSurface,
    },
    otpInput: {
      fontSize: 26,
      fontWeight: '700',
      color: colors.text,
      textAlign: 'center',
      width: '100%',
      height: '100%',
    },
    resendRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: spacing.xl,
    },
    resendCount: {
      fontWeight: '700',
      color: colors.text,
    },
    demoHint: {
      marginTop: spacing.lg,
      backgroundColor: colors.surfaceMuted,
      borderRadius: radii.card,
      padding: spacing.md,
      alignItems: 'center',
    },
  });
}

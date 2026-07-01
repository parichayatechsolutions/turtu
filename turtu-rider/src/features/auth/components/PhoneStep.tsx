import { View, StyleSheet, TextInput as RNTextInput, Image, Pressable, Alert, Linking } from 'react-native';
import { useState } from 'react';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useTheme, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

interface PhoneStepProps {
  phone: string;
  setPhone: (val: string) => void;
  onSubmit: () => void;
}

export function PhoneStep({ phone, setPhone, onSubmit }: PhoneStepProps) {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { show } = useToast();

  const [isFocused, setIsFocused] = useState(false);
  const isInvalidPrefix = phone.length > 0 && /^[0-5]/.test(phone);

  return (
    <Animated.View style={{ flex: 1 }} entering={FadeIn} exiting={FadeOut}>
      <ThemedText variant="labelStrong" style={styles.fieldLabel}>Mobile number</ThemedText>

      <View style={[
        styles.phoneInputWrap,
        isFocused && styles.phoneInputWrapFocused,
        isInvalidPrefix && styles.phoneInputWrapError
      ]}>
        <Image source={require('@/assets/images/indian-flag.png')} style={styles.flagIcon} resizeMode="cover" />
        <ThemedText style={styles.countryCode}>+91</ThemedText>
        <RNTextInput
          style={styles.phoneInput}
          keyboardType="number-pad"
          maxLength={10}
          placeholder="98765 43210"
          placeholderTextColor={theme.colors.textPlaceholder}
          value={phone}
          onChangeText={(t) => {
            const val = t.replace(/[^0-9]/g, '');
            const isNowInvalid = val.length > 0 && /^[0-5]/.test(val);
            const wasInvalid = phone.length > 0 && /^[0-5]/.test(phone);

            if (isNowInvalid && !wasInvalid) {
              show('Please enter a valid mobile number', 'error');
            }
            setPhone(val);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>

      {isInvalidPrefix && (
        <View style={styles.inlineErr}>
          <ThemedText variant="caption" color="danger" style={{ fontWeight: '500' }}>
            Please enter a valid mobile number
          </ThemedText>
        </View>
      )}

      <Button
        title="Get OTP"
        fullWidth
        style={{ marginTop: theme.spacing.xl }}
        disabled={phone.length < 10 || isInvalidPrefix}
        onPress={onSubmit}
      />

      <View style={styles.dividerBox}>
        <View style={styles.dividerLine} />
        <ThemedText variant="caption" color="textSecondary">or</ThemedText>
        <View style={styles.dividerLine} />
      </View>

      <Pressable
        style={({ pressed }) => [styles.googleBtn, pressed && { opacity: 0.85 }]}
        onPress={() => {
          show('This would open the Google account selector', 'info');
        }}
      >
        <Image source={require('@/assets/images/google-logo.png')} style={styles.googleIcon} resizeMode="contain" />
        <ThemedText style={styles.googleBtnText}>Continue with Google</ThemedText>
      </Pressable>

      <ThemedText variant="caption" color="textMuted" style={styles.termsText}>
        By continuing you agree to Turtu's <ThemedText variant="captionStrong" style={styles.termsLink} onPress={() => Linking.openURL('https://turtu.in/partner-terms')}>Partner Terms</ThemedText> &amp; <ThemedText variant="captionStrong" style={styles.termsLink} onPress={() => Linking.openURL('https://turtu.in/privacy')}>Privacy Policy</ThemedText>
      </ThemedText>
    </Animated.View>
  );
}

function makeStyles(theme: Theme) {
  const { colors, spacing, radii, fontFamilies } = theme;

  return StyleSheet.create({
    fieldLabel: {
      marginBottom: spacing.sm,
      color: colors.text,
    },
    flagIcon: {
      width: 28,
      height: 20,
      marginRight: spacing.sm,
      borderRadius: 3,
    },
    phoneInputWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: radii.cardMd,
      paddingHorizontal: spacing.lg,
      height: 54,
    },
    phoneInputWrapFocused: {
      borderColor: colors.primary,
    },
    phoneInputWrapError: {
      borderColor: colors.danger,
    },
    inlineErr: {
      marginTop: spacing.xs,
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 18,
    },
    countryCode: {
      fontWeight: 'bold',
      fontSize: 15,
      color: colors.text,
      paddingRight: spacing.md,
      marginRight: spacing.md,
      borderRightWidth: 1,
      borderRightColor: colors.border,
    },
    phoneInput: {
      flex: 1,
      fontSize: 17,
      fontWeight: '500',
      color: colors.text,
      letterSpacing: 0.68,
    },
    dividerBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginVertical: spacing.lg,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.border,
    },
    termsText: {
      textAlign: 'center',
      marginTop: 'auto',
      lineHeight: 18,
    },
    termsLink: {
      color: colors.primary,
      fontWeight: '600',
    },
    googleBtn: {
      height: 48,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      gap: spacing.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    googleIcon: {
      width: 22,
      height: 22,
    },
    googleBtnText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
  });
}

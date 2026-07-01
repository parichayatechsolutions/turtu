import { Image, KeyboardAvoidingView, Linking, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { ArrowRight } from '@/icons';
import { hairline1, useTheme, radii } from '@/theme';
import { BrandChip } from '@/features/auth/components/brand-chip';
import { PhoneInput } from '@/features/auth/components/phone-input';
import type { PhoneScreenProps } from '@/features/auth/types';

export function PhoneScreen({
  phone,
  onPhoneChange,
  onContinue,
  onGoogleSignIn,
  isLoading,
}: PhoneScreenProps) {
  const { colors, spacing, radii } = useTheme();
  const firstDigit = phone.length > 0 ? parseInt(phone[0], 10) : null;
  const phoneError = firstDigit !== null && firstDigit <= 5
    ? 'Please enter a valid mobile number'
    : undefined;
  const isValid = phone.length === 10 && !phoneError;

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
          <Stack gap="none" style={{ flex: 1, padding: spacing['xl'], paddingTop: spacing['5xl'] }}>
            <BrandChip />

            <ThemedText variant="display" style={{ marginBottom: spacing.sm }}>
              {'Welcome back.\n'}
              <ThemedText variant="displayItalic" style={{ color: colors.primary }}>
                {'Or hello for the first time.'}
              </ThemedText>
            </ThemedText>

            <ThemedText variant="body" color="textSecondary" style={{ marginBottom: spacing['2xl'] }}>
              Enter your mobile number — we'll send you a one-time code to log you in.
            </ThemedText>

            <PhoneInput value={phone} onChange={onPhoneChange} error={phoneError} />

            <Stack gap="none" style={{ marginTop: spacing['2xl'] }}>
              <Button
                title="Continue"
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={ArrowRight}
                disabled={!isValid}
                loading={isLoading}
                onPress={onContinue}
                textColor={!isValid ? colors.textSecondary : colors.textOnActive}
                style={!isValid ? { backgroundColor: colors.divider } : { backgroundColor: colors.surfaceActive }}
              />
            </Stack>

            <Row align="center" gap="md" style={{ marginVertical: spacing.xl }}>
              <View style={{ flex: 1, height: hairline1, backgroundColor: colors.divider }} />
              <ThemedText variant="label" color="textMuted">
                OR
              </ThemedText>
              <View style={{ flex: 1, height: hairline1, backgroundColor: colors.divider }} />
            </Row>

            <Pressable
              onPress={onGoogleSignIn}
              style={({ pressed }) => [
                styles.googleBtn,
                {
                  height: spacing['14'],
                  gap: spacing.sm,
                  borderColor: colors.border,
                  borderRadius: radii.card,
                  backgroundColor: pressed ? colors.surfaceMuted : colors.surface,
                },
              ]}
            >
              <Image
                source={require('@assets/images/google-logo.png')}

                style={{ width: spacing.xl, height: spacing.xl }}
                resizeMode="contain"
              />
              <ThemedText variant="bodyStrong" style={{ color: colors.text }}>
                Continue with Google
              </ThemedText>
            </Pressable>
          </Stack>
        </ScrollView>
      </KeyboardAvoidingView>

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingVertical: spacing['6'],
          paddingHorizontal: spacing.lg,
          alignItems: 'center',
        }}
      >
        <ThemedText
          variant="caption"
          style={{ color: colors.textSecondary, lineHeight: 20, textAlign: 'center' }}
        >
          By continuing, you agree to our
        </ThemedText>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <Pressable
            onPress={() => Linking.openURL('https://example.com/terms')}
            style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}
          >
            <ThemedText variant="captionStrong" style={{ color: colors.text, lineHeight: 20 }}>
              Terms of Service
            </ThemedText>
          </Pressable>

          <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20 }}>
            and
          </ThemedText>

          <Pressable
            onPress={() => Linking.openURL('https://example.com/privacy')}
            style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}
          >
            <ThemedText variant="captionStrong" style={{ color: colors.text, lineHeight: 20 }}>
              Privacy Policy
            </ThemedText>
          </Pressable>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  flag: { width: 24, height: 16, borderRadius: radii.xxs },
});

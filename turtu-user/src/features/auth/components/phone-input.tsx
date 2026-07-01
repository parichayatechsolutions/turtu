import { useState } from 'react';
import { Image, StyleSheet, TextInput, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, radii } from '@/theme';
import type { PhoneInputProps } from '@/features/auth/types';

export function PhoneInput({ value, onChange, error }: PhoneInputProps) {
  const { colors, spacing, radii, typography } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? colors.danger : focused ? colors.primary : colors.border;
  // Focus ring glow: reuses the border color at low opacity — not a named shadow token
  // because it tracks dynamic state (error vs focused vs idle).
  const shadowColor = error ? colors.danger : focused ? colors.primary : 'transparent';

  return (
    <View style={{ gap: spacing.xs }}>
      <ThemedText
        variant="labelStrong"
        color="textMuted"
      >
        Mobile Number
      </ThemedText>

      <View
        style={[
          styles.inputRow,
          {
            height: spacing['14'],
            borderRadius: radii.card,
            borderColor,
            backgroundColor: colors.surface,
            shadowColor,
            shadowOpacity: focused || !!error ? 0.15 : 0,
            shadowRadius: spacing.xs,
            shadowOffset: { width: 0, height: 0 },
          },
        ]}
      >
        <View
          style={[
            styles.countryCode,
            {
              borderRightColor: colors.border,
              backgroundColor: colors.surfaceMuted,
              gap: spacing.sm,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <Image
            source={require('@assets/images/indian-flag.png')}
            style={styles.flag}
            resizeMode="contain"
          />
          <ThemedText variant="bodyStrong" style={{ color: colors.text }}>
            +91
          </ThemedText>
        </View>

        <TextInput
          value={value}
          onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, 10))}
          keyboardType="phone-pad"
          maxLength={10}
          placeholder="98765 43210"
          placeholderTextColor={colors.divider}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            styles.input,
            {
              ...typography.bodyStrong,
              color: colors.text,
              paddingHorizontal: spacing.lg,
              letterSpacing: 0.5,
            },
          ]}
        />
      </View>

      {error ? (
        <ThemedText variant="caption" color="danger">
          {error}
        </ThemedText>
      ) : (
        <ThemedText variant="caption" color="textMuted">
          We'll only use this to verify your identity
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    overflow: 'hidden',
    borderWidth: 1.5,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRightWidth: 1.5,
  },
  flag: { width: 24, height: 16, borderRadius: radii.xxs },
  input: { flex: 1, borderWidth: 0 },
});

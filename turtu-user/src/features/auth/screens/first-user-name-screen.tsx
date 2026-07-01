import { useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { TextInput } from '@/components/ui/text-input';
import { ArrowRight } from '@/icons';
import { useTheme } from '@/theme';
import type { FirstUserNameScreenProps } from '@/features/auth/types';

const MAX_NAME = 50;

export function FirstUserNameScreen({ onContinue }: FirstUserNameScreenProps) {
  const { colors, spacing } = useTheme();
  const [name, setName] = useState('');
  const isNearLimit = name.length > 40;
  const isValid = name.trim().length >= 2;

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Stack gap="none" style={{ flex: 1, padding: spacing['2xl'] }}>
          <ThemedText variant="display" style={{ marginBottom: spacing.sm }}>
            {'Welcome to '}
            <ThemedText variant="displayItalic" style={{ color: colors.primary }}>
              LocalBites!
            </ThemedText>
          </ThemedText>

          <ThemedText
            variant="body"
            color="textSecondary"
            style={{ marginBottom: spacing['2xl'] }}
          >
            What should we call you? You can change this anytime.
          </ThemedText>

          <TextInput
            label="Your name"
            placeholder="e.g. Arjun Sharma"
            value={name}
            onChangeText={(t) => setName(t.slice(0, MAX_NAME))}
            autoComplete="given-name"
            autoCapitalize="words"
            returnKeyType="done"
            onSubmitEditing={() => isValid && onContinue(name.trim())}
          />

          <ThemedText
            variant="caption"
            style={{
              textAlign: 'right',
              marginTop: spacing.xs,
              marginBottom: spacing.xl,
              color: isNearLimit ? colors.warning : colors.textMuted,
            }}
          >
            {name.length} / {MAX_NAME}
          </ThemedText>

          <Button
            title="Continue to Home"
            variant="primary"
            size="lg"
            fullWidth
            rightIcon={ArrowRight}
            disabled={!isValid}
            textColor={!isValid ? colors.textSecondary : colors.textOnActive}
            style={!isValid ? { backgroundColor: colors.divider } : { backgroundColor: colors.surfaceActive }}
            onPress={() => onContinue(name.trim())}
          />
        </Stack>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

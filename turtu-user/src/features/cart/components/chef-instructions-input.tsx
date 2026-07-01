/**
 * ChefInstructionsInput
 *
 * Multi-line textarea for cooking instructions:
 *  - Reuses the shared TextInput design tokens for border/focus colours
 *  - Live character count display
 *  - 200-char hard cap enforced at the input level (maxLength) AND in the Redux reducer
 *  - Counter turns amber at 160+ chars as a visual warning
 *  - Handles emojis correctly — React Native's TextInput handles grapheme
 *    clusters natively, but we guard the Redux slice with slice(0, 200)
 */
import { View, TextInput, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Edit3 } from '@/icons';
import { useTheme } from '@/theme';
import { useState } from 'react';

const MAX_CHARS = 200;
const WARN_THRESHOLD = 160;

type Props = {
  value: string;
  onChange: (text: string) => void;
  onFocus?: () => void;
};

export function ChefInstructionsInput({ value, onChange, onFocus }: Props) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const charCount = [...value].length; // Spread to count grapheme clusters, not code units
  const isNearLimit = charCount >= WARN_THRESHOLD;

  const borderColor = focused ? theme.colors.primary : theme.colors.border;

  return (
    <View>
      <TextInput
        value={value}
        onChangeText={onChange}
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => setFocused(false)}
        placeholder="e.g. Please pack the salan separately. Less spicy if possible."
        placeholderTextColor={theme.colors.textMuted}
        multiline
        maxLength={MAX_CHARS}
        textAlignVertical="top"
        style={[
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: focused ? theme.colors.surface : theme.colors.background,
            borderColor,
            borderRadius: theme.radii.md,
            paddingHorizontal: 12,
            paddingVertical: 10,
            ...theme.typography.body,
          },
          focused && {
            // Focus ring — 3px outer glow using box shadow on iOS, noop on Android
            shadowColor: theme.colors.primary,
            shadowOpacity: 0.12,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 0 },
          },
        ]}
        accessibilityLabel="Cooking instructions for the chef"
        accessibilityHint={`Up to ${MAX_CHARS} characters`}
      />

      <View style={styles.counterRow}>
        <ThemedText
          variant="caption"
          style={{
            color: isNearLimit ? theme.colors.warning : theme.colors.textMuted,
            fontWeight: isNearLimit ? '600' : '400',
          }}
        >
          {charCount} / {MAX_CHARS}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5,
    minHeight: 56,
    maxHeight: 120,
  },
  counterRow: {
    alignItems: 'flex-end',
    marginTop: 4,
  },
});

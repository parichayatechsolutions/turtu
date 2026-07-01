import { useState } from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type TextInputProps = RNTextInputProps & {
  label?: string;
  error?: string;
};

export function TextInput({ label, error, style, onFocus, onBlur, ...rest }: TextInputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? theme.colors.danger
    : focused
    ? theme.colors.tint
    : theme.colors.border;

  return (
    <View style={{ gap: theme.spacing.xs }}>
      {label ? (
        <ThemedText variant="caption" color="textMuted">
          {label}
        </ThemedText>
      ) : null}
      <RNTextInput
        placeholderTextColor={theme.colors.textMuted}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: theme.colors.surface,
            borderColor,
            borderRadius: theme.radii.md,
            paddingHorizontal: theme.spacing.lg,
            ...theme.typography.body,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <ThemedText variant="caption" color="danger">
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 44,
    borderWidth: StyleSheet.hairlineWidth,
  },
});

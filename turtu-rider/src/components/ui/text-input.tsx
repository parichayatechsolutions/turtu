import { useState, forwardRef } from 'react';
import {
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

export type TextInputProps = RNTextInputProps & {
  label?: string;
  error?: string;
  leftAccessory?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
};

export const TextInput = forwardRef<RNTextInput, TextInputProps>(
  ({ label, error, leftAccessory, style, containerStyle, onFocus, onBlur, ...rest }, ref) => {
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
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.colors.surface,
              borderColor,
              borderRadius: theme.radii.card,
            },
            containerStyle,
          ]}
        >
          {leftAccessory}
          <RNTextInput
            ref={ref}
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
                paddingLeft: leftAccessory ? theme.spacing.md : theme.spacing.lg,
                paddingRight: theme.spacing.lg,
                ...theme.typography.body,
                fontWeight: '500',
              },
              style,
            ]}
            {...rest}
          />
        </View>
        {error ? (
          <ThemedText variant="caption" color="danger">
            {error}
          </ThemedText>
        ) : null}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  inputContainer: {
    height: 52,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    height: '100%',
  },
});
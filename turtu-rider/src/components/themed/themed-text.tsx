import { StyleSheet, Text as RNText, type TextProps } from 'react-native';
import { useTheme, type TypographyVariant } from '@/theme';

export type ThemedTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: 'text' | 'textSecondary' | 'textMuted' | 'textOnDark' | 'textOnAccent' | 'primary' | 'danger' | 'success' | 'warning';
};

export function ThemedText({
  style,
  variant = 'body',
  color = 'text',
  ...rest
}: ThemedTextProps) {
  const theme = useTheme();
  return (
    <RNText
      style={[
        theme.typography[variant],
        { color: theme.colors[color] },
        style,
      ]}
      {...rest}
    />
  );
}

export { ThemedText as Text };

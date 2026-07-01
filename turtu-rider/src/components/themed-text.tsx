import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { useTheme as useOldTheme } from '@/hooks/use-theme';
import { useTheme as useNewTheme, type TypographyVariant, type ColorToken } from '@/theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ColorToken | string;
  variant?: TypographyVariant;
};

export function ThemedText({ style, type = 'default', themeColor, variant, ...rest }: ThemedTextProps) {
  const oldTheme = useOldTheme();
  const newTheme = useNewTheme();

  const resolvedColor = (() => {
    if (!themeColor) {
      return oldTheme.text;
    }
    if (themeColor in newTheme.colors) {
      return newTheme.colors[themeColor as ColorToken];
    }
    return themeColor;
  })();

  return (
    <Text
      style={[
        variant ? newTheme.typography[variant] : null,
        !variant && { color: resolvedColor },
        !variant && type === 'default' && styles.default,
        !variant && type === 'title' && styles.title,
        !variant && type === 'small' && styles.small,
        !variant && type === 'smallBold' && styles.smallBold,
        !variant && type === 'subtitle' && styles.subtitle,
        !variant && type === 'link' && styles.link,
        !variant && type === 'linkPrimary' && styles.linkPrimary,
        !variant && type === 'code' && styles.code,
        variant && { color: resolvedColor },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 700,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
  },
  title: {
    fontSize: 48,
    fontWeight: 600,
    lineHeight: 52,
  },
  subtitle: {
    fontSize: 32,
    lineHeight: 44,
    fontWeight: 600,
  },
  link: {
    lineHeight: 30,
    fontSize: 14,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 14,
    color: '#3c87f7',
  },
  code: {
    fontFamily: Platform.select({ ios: 'Courier', default: 'monospace' }),
    fontWeight: Platform.select({ android: '700', default: '500' }),
    fontSize: 12,
  },
});

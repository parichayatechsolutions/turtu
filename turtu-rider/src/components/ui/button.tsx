import {
  ActivityIndicator,
  Pressable,
  View,
  type PressableProps,
  type ViewStyle,
} from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme, type Theme } from '@/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent' | 'ink';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  title: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  /** Lucide icon shown before the title. */
  leftIcon?: LucideIcon;
  /** Lucide icon shown after the title. */
  rightIcon?: LucideIcon;
  style?: ViewStyle;
  /** Override the auto-computed text + icon colour for this button only. */
  textColor?: string;
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  fullWidth,
  leftIcon,
  rightIcon,
  style,
  textColor: textColorProp,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  const tColor = isDisabled ? theme.colors.textMuted : (textColorProp ?? textColor(theme, variant));
  const iconSize = size === 'sm' ? 'sm' : 'md';

  return (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => [
        baseStyle(theme, size),
        variantStyle(theme, variant),
        fullWidth && { alignSelf: 'stretch' },
        pressed && !isDisabled && { opacity: 0.85 },
        isDisabled && { backgroundColor: theme.colors.border, borderColor: theme.colors.border, opacity: 1 },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
          <ActivityIndicator color={tColor} />
          <ThemedText
            variant={size === 'lg' ? 'bodyStrong' : 'body'}
            style={{ color: tColor }}
          >
            {title}
          </ThemedText>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
          {leftIcon ? <Icon icon={leftIcon} color={tColor} size={iconSize} /> : null}
          <ThemedText
            variant={size === 'lg' ? 'bodyStrong' : 'body'}
            style={{ color: tColor }}
          >
            {title}
          </ThemedText>
          {rightIcon ? <Icon icon={rightIcon} color={tColor} size={iconSize} /> : null}
        </View>
      )}
    </Pressable>
  );
}

function baseStyle(theme: Theme, size: Size): ViewStyle {
  // Heights match the style guide mobile button spec
  // (sm 36 / md 48 'btn-mobile-primary' / lg 56 'btn-mobile-cta').
  const heightMap = { sm: 36, md: 48, lg: 56 } as const;
  const padMap = { sm: theme.spacing.lg, md: theme.spacing.xl, lg: theme.spacing['xxl'] } as const;
  const radiusMap = { sm: theme.radii.sm, md: theme.radii.md, lg: theme.radii.card } as const;
  return {
    height: heightMap[size],
    paddingHorizontal: padMap[size],
    borderRadius: radiusMap[size],
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  };
}

function variantStyle(theme: Theme, v: Variant): ViewStyle {
  switch (v) {
    case 'primary':
      return { backgroundColor: theme.colors.primary };
    case 'accent':
      return { backgroundColor: theme.colors.accent };
    case 'secondary':
      return {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: theme.colors.primary,
      };
    case 'ghost':
      return { backgroundColor: 'transparent' };
    case 'danger':
      return { backgroundColor: theme.colors.danger };
    case 'ink':
      return { backgroundColor: theme.colors.secondary };
  }
}

function textColor(theme: Theme, v: Variant): string {
  if (v === 'primary' || v === 'danger') return theme.colors.primaryOn;
  if (v === 'accent') return theme.colors.accentOn;
  if (v === 'ghost' || v === 'secondary') return theme.colors.primary;
  if (v === 'ink') return theme.colors.secondaryOn;
  return theme.colors.text;
}

import type { LucideIcon, LucideProps } from 'lucide-react-native';
import { useTheme, type ColorToken } from '@/theme';

export const iconSizes = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  '2xl': 32,
} as const;

export type IconSize = keyof typeof iconSizes;

export type IconProps = Omit<LucideProps, 'size' | 'color'> & {
  /** Lucide icon component, e.g. `import { Home } from '@/icons'`. */
  icon: LucideIcon;
  /** Token-based size. Defaults to 'lg' (24px). */
  size?: IconSize | number;
  /** Theme color token. Defaults to 'text'. Pass a hex string to override. */
  color?: ColorToken | (string & {});
  /** Stroke width. Lucide default is 2; mobile UIs often use 1.75. */
  strokeWidth?: number;
};

/**
 * Themed wrapper around any lucide-react-native icon.
 *
 *   import { Icon, Home } from '@/icons';
 *   <Icon icon={Home} color="primary" size="lg" />
 */
export function Icon({
  icon: LucideComponent,
  size = 'lg',
  color = 'text',
  strokeWidth = 1.75,
  ...rest
}: IconProps) {
  const theme = useTheme();
  const px = typeof size === 'number' ? size : iconSizes[size];
  const resolved =
    color in theme.colors ? theme.colors[color as ColorToken] : color;
  return <LucideComponent size={px} color={resolved} strokeWidth={strokeWidth} {...rest} />;
}

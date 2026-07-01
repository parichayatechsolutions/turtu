import { View, type ViewProps } from 'react-native';
import { useTheme, type RadiusToken, type ShadowToken, type SpacingToken } from '@/theme';

type CardVariant = 'surface' | 'ink' | 'forest' | 'frost' | 'amber' | 'steel';

type CardProps = ViewProps & {
  /** Color preset from the style guide. */
  variant?: CardVariant;
  /** Inner padding token. Default 'lg' (16px). */
  padding?: SpacingToken;
  /** Border radius token. Default 'card' (12). */
  radius?: RadiusToken;
  /** Shadow token. Default 'card'. Pass 'none' to disable. */
  shadow?: ShadowToken | 'none';
};

export function Card({
  variant = 'surface',
  padding = 'lg',
  radius = 'card',
  shadow = 'card',
  style,
  ...rest
}: CardProps) {
  const theme = useTheme();
  const v = variantStyle(theme, variant);

  return (
    <View
      style={[
        {
          padding: theme.spacing[padding],
          borderRadius: theme.radii[radius],
          backgroundColor: v.background,
          borderWidth: v.borderColor ? 1 : 0,
          borderColor: v.borderColor,
        },
        shadow !== 'none' && variant === 'surface' && theme.shadows[shadow],
        style,
      ]}
      {...rest}
    />
  );
}

function variantStyle(theme: ReturnType<typeof useTheme>, v: CardVariant) {
  switch (v) {
    case 'surface':
      return { background: theme.colors.surface, borderColor: undefined as string | undefined };
    case 'ink':
      return { background: theme.palette.midnight, borderColor: undefined };
    case 'forest':
      return { background: theme.palette.forest, borderColor: undefined };
    case 'frost':
      return { background: theme.palette.frost, borderColor: theme.palette.sage };
    case 'amber':
      return { background: theme.palette.amber, borderColor: undefined };
    case 'steel':
      return { background: theme.palette.steel, borderColor: undefined };
  }
}

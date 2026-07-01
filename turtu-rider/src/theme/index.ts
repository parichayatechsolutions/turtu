import { useColorScheme as useRNColorScheme } from 'react-native';
import { darkColors, lightColors, palette, gradients, type ColorToken, type ColorTheme } from '@/theme/colors';
import {
  hairline,
  hairline1,
  hairline2,
  liveTrackingSize,
  radii,
  shadows,
  spacing,
  pickAndDropSize,
  type RadiusToken,
  type ShadowToken,
  type SpacingToken,
} from '@/theme/spacing';
import { fontFamilies, typography, type TypographyVariant } from '@/theme/typography';

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: ColorTheme;
  palette: typeof palette;
  spacing: typeof spacing;
  radii: typeof radii;
  shadows: typeof shadows;
  typography: typeof typography;
  fontFamilies: typeof fontFamilies;
  gradients: typeof gradients;
};

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  palette,
  spacing,
  radii,
  shadows,
  typography,
  fontFamilies,
  gradients,
};

export const darkTheme: Theme = { ...lightTheme, mode: 'dark', colors: darkColors };

export function useTheme(): Theme {
  const scheme = useRNColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}

export function useThemeColor(token: ColorToken): string {
  return useTheme().colors[token];
}

import {
  animation,
  useConfettiAnimation,
  useCoinFloatAnimation,
  useHighlightPulseAnimation,
  usePulseRingAnimation,
  useFadeUpAnimation,
} from '@/theme/animations';

export {
  palette,
  spacing,
  liveTrackingSize,
  pickAndDropSize,
  hairline,
  hairline1,
  hairline2,
  radii,
  shadows,
  typography,
  fontFamilies,
  animation,
  gradients,
  useConfettiAnimation,
  useCoinFloatAnimation,
  useHighlightPulseAnimation,
  usePulseRingAnimation,
  useFadeUpAnimation,
};
export type {
  ColorToken,
  ColorTheme,
  SpacingToken,
  RadiusToken,
  ShadowToken,
  TypographyVariant,
};

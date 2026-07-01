import { Platform, type TextStyle } from 'react-native';

/**
 * LocalBites v2.0 type system.
 *  - Display / headings: Fraunces (serif, weight 500 — warm, approachable)
 *  - Body / UI:          DM Sans
 *
 * Fonts are loaded via expo-font in src/theme/use-app-fonts.ts.
 * In React Native each weight is a distinct font file, so each typography
 * variant sets fontFamily to the weight-specific name (e.g. Fraunces_500Medium)
 * and we don't rely on the `fontWeight` style to switch faces.
 *
 * On web, the platform's font stack falls back to a CSS-loaded face.
 */

const native = Platform.OS !== 'web';

const ff = {
  display500: native ? 'Fraunces_500Medium' : "Fraunces, Georgia, serif",
  display500Italic: native ? 'Fraunces_500Medium_Italic' : "Fraunces, Georgia, serif",
  display600: native ? 'Fraunces_600SemiBold' : "Fraunces, Georgia, serif",
  display700: native ? 'Fraunces_700Bold' : "Fraunces, Georgia, serif",
  body400: native ? 'DMSans_400Regular' : "'DM Sans', system-ui, sans-serif",
  body500: native ? 'DMSans_500Medium' : "'DM Sans', system-ui, sans-serif",
  body600: native ? 'DMSans_600SemiBold' : "'DM Sans', system-ui, sans-serif",
  body700: native ? 'DMSans_700Bold' : "'DM Sans', system-ui, sans-serif",
};

export const fontFamilies = {
  display: ff.display500,
  displayItalic: ff.display500Italic,
  body: ff.body400,
} as const;

type Variant = TextStyle;

/**
 * Mobile-corrected type scale per LocalBites UX Reference.
 * Headings use Fraunces 500 (warm) by default; h3 bumps to 600.
 */
export const typography: Record<
  | 'display'
  | 'displayItalic'
  | 'displayItalicMedium'
  | 'displayItalicSmall'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyStrong'
  | 'bodyEmphasize'
  | 'small'
  | 'smallStrong'
  | 'caption'
  | 'captionStrong'
  | 'label'
  | 'labelStrong'
  | 'labelRegular'
  | 'link'
  | 'heroTitle'
  | 'micro'
  | 'microStrong'
  | 'microLg'
  | 'bodySmall'
  | 'bodySmallStrong',
  Variant
> = {
  display: { fontFamily: ff.display500, fontSize: 32, lineHeight: 32 * 1.2, fontWeight: '500' },
  displayItalic: { fontFamily: ff.display500Italic, fontSize: 32, lineHeight: 32 * 1.2, fontWeight: '500' },
  displayItalicMedium: { fontFamily: ff.display500Italic, fontSize: 24, lineHeight: 24 * 1.2, fontWeight: '500' },
  displayItalicSmall: { fontFamily: ff.display500Italic, fontSize: 17, lineHeight: 17 * 1.2, fontWeight: '500' },
  h1: { fontFamily: ff.display500, fontSize: 24, lineHeight: 24 * 1.3, fontWeight: '500' },
  h2: { fontFamily: ff.display500, fontSize: 20, lineHeight: 20 * 1.35, fontWeight: '500' },
  h3: { fontFamily: ff.display600, fontSize: 17, lineHeight: 17 * 1.4, fontWeight: '600' },
  body: { fontFamily: ff.body400, fontSize: 15, lineHeight: 15 * 1.6, fontWeight: '400' },
  bodyStrong: { fontFamily: ff.body600, fontSize: 15, lineHeight: 15 * 1.6, fontWeight: '600' },
  bodyEmphasize: { fontFamily: ff.body400, fontSize: 20, lineHeight: 20 * 1.6, fontWeight: '500', fontStyle: 'italic' as const },
  small: { fontFamily: ff.body400, fontSize: 13, lineHeight: 13 * 1.5, fontWeight: '400' },
  smallStrong: { fontFamily: ff.body600, fontSize: 13, lineHeight: 13 * 1.5, fontWeight: '600' },
  caption: { fontFamily: ff.body400, fontSize: 11, lineHeight: 11 * 1.4, fontWeight: '400' },
  captionStrong: { fontFamily: ff.body600, fontSize: 11, lineHeight: 11 * 1.4, fontWeight: '600' },
  label: {
    fontFamily: ff.body500,
    fontSize: 11,
    lineHeight: 11 * 1.3,
    fontWeight: '500',
    letterSpacing: 0.44,
    textTransform: 'uppercase',
  },
  labelStrong: { fontFamily: ff.body700, fontSize: 11, lineHeight: 11 * 1.3, fontWeight: '700', letterSpacing: 0.44, textTransform: 'uppercase' },
  labelRegular: { fontFamily: ff.body700, fontSize: 13, lineHeight: 13 * 1.3, fontWeight: '900', letterSpacing: 0.44, textTransform: 'uppercase' },
  link: { fontFamily: ff.body500, fontSize: 15, lineHeight: 15 * 1.6, fontWeight: '500' },
  heroTitle: { fontFamily: ff.display600, fontSize: 24, lineHeight: 24 * 1.3, fontWeight: '600', letterSpacing: -0.6 },
  micro: { fontFamily: ff.body400, fontSize: 9, lineHeight: 9 * 1.4, fontWeight: '400' },
  microStrong: { fontFamily: ff.body600, fontSize: 9, lineHeight: 9 * 1.4, fontWeight: '600' },
  microLg: { fontFamily: ff.body400, fontSize: 10, lineHeight: 10 * 1.4, fontWeight: '400' },
  bodySmall: { fontFamily: ff.body400, fontSize: 12, lineHeight: 12 * 1.4, fontWeight: '400' },
  bodySmallStrong: { fontFamily: ff.body600, fontSize: 12, lineHeight: 12 * 1.4, fontWeight: '600' },
};

export type TypographyVariant = keyof typeof typography;

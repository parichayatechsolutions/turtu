import { Platform, type ViewStyle } from 'react-native';
import { palette } from './colors';

/**
 * LocalBites v2.0 spacing scale (4pt grid).
 * Keys mirror the style guide's spacing tokens (1=4px ... 14=56px).
 * Aliased names (xs/sm/md/lg/xl/…) provided for ergonomics.
 *
 * hairline — 3px, the only non-4pt value; used for fine separator lines
 * and progress-bar tracks where a 4px minimum looks too heavy.
 */
export const hairline1 = 1;
export const hairline2 = 2;
export const hairline = 3;

export const spacing = {
  '0': 0,
  '1': 4,
  '2': 8,
  '3': 12,
  '4': 16,
  '5': 20,
  '6': 24,
  '8': 32,
  '10': 40,
  '12': 48,
  '13': 52,
  '14': 56,
  '15': 60,
  '16': 64,
  '20': 80,
  '23': 92,
  '30': 120,
  '40': 160,
  '55': 220,
  '70': 280,
  '90': 360,

  // Aliases
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '7xl': 80,
  '8xl': 96,
} as const;

export type SpacingToken = keyof typeof spacing;

export const liveTrackingSize = {
  mapHeight: 380,

  pinBodySize: 36,
  pinBodyRadius: 999,
  pinLabelPaddingV: 3,
  pinLabelFontSize: 10,
  pinLabelLetterSpacing: 0.04,

  courierSize: 44,
  courierRingRadius: 22,
  courierDotInset: 8,
  courierDotRadius: 14,
  courierDotBorderWidth: 3,

  routeStrokeWidth: 4,
  routeCompletedStrokeWidth: 5,

  stepperTrackHeight: 2,
  stepperTrackTopOffset: 25,
  stepperDotSize: 26,
  stepperDotRadius: 13,
  stepperDotBorderWidth: 2,
  stepperRingSize: 32,
  stepperRingRadius: 16,
  stepperRingBorderWidth: 2,
  stepperRingOpacity: 0.4,
  stepperInnerSize: 8,

  etaGlowOrbSize: 120,
  etaGlowOrbRadius: 60,
  etaIconSize: 52,
  etaTextGap: 2,

  avatarSize: 56,
  avatarRadius: 28,
  onlineDotSize: 12,
  onlineDotRadius: 6,
  onlineDotBorderWidth: 2,
  onlineDotOffset: 2,
  ratingBadgeGap: 3,
  ratingBadgePaddingV: 2,
  actionBtnSize: 44,
  pulseDotSize: 6,
  pulseDotRadius: 3,
  infoGap: 2,
  nameRowGap: 6,

  mapIconBtnSize: 38,
  liveDotSize: 7,
  delayIconSize: 28,
} as const;

/**
 * Radius scale from style guide:
 *  button-sm: 6, button: 8, button-lg: 10,
 *  card: 12, card-lg: 16, hero: 20, sheet/modal: 24, pill: 999
 */
export const radii = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  card: 12,
  cardMd: 14,
  cardLg: 16,
  cardHero: 18,
  hero: 20,
  sheet: 24,
  radioOuter: 11,
  radioInner: 4,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radii;

/**
 * Shadow tokens. iOS uses shadow*, Android uses elevation.
 * Apply with `...shadows.card` on a View style.
 */
const make = (
  color: string,
  offset: { width: number; height: number },
  opacity: number,
  radius: number,
  elevation: number,
): ViewStyle =>
  Platform.select({
    android: { elevation, shadowColor: color },
    default: {
      shadowColor: color,
      shadowOffset: offset,
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
  })!;

export const shadows = {
  card: make(palette.midnight, { width: 0, height: 2 }, 0.07, 16, 2),
  cardMd: make(palette.midnight, { width: 0, height: 4 }, 0.1, 20, 4),
  lg: make(palette.midnight, { width: 0, height: 8 }, 0.16, 28, 8),
  green: make(palette.forest, { width: 0, height: 4 }, 0.35, 16, 6),
  amber: make(palette.amber, { width: 0, height: 4 }, 0.45, 16, 6),
  dark: make(palette.midnight, { width: 0, height: 4 }, 0.35, 16, 6),
  sheet: make(palette.midnight, { width: 0, height: -4 }, 0.14, 32, 12),
} as const;

export type ShadowToken = keyof typeof shadows;

export const pickAndDropSize = {
  // Padding & layout
  safeBottomPadding: 110,
  screenTopPadding: 47,
  modalPadding: 16,
  cardPadding: 14,
  cardPaddingSmall: 10,
  pillPaddingH: 6,
  pillPaddingV: 2,
  pillPaddingVMd: 6,
  bubblePaddingV: 7,
  todayBadgePaddingH: 7,
  todayBadgePaddingV: 1,
  listRowPaddingV: 11,
  callModalPadding: 22,
  modalPaddingB: 18,
  chipPaddingH: 10,
  chipPaddingV: 5,
  gapXxs: 2,
  gapXs: 4,
  gapSm: 6,
  gapMd: 10,
  btnPaddingV: 9,

  // Icons & Components
  iconXxs: 14,
  iconXs: 20,
  iconSm: 28,
  iconMd: 30,
  iconLg: 32,
  iconXl: 36,
  iconXxl: 38,
  icon40: 40,
  icon44: 44,
  icon48: 48,
  iconRing: 72,
  quickActionIconSize: 38,
  icon26: 26,
  buttonHeight: 46,
  buttonHeightSm: 44,
  buttonHeightLg: 50,
  searchBarHeight: 44,
  productImgHeight: 130,
  bookingConfirmedHeroHeight: 300,
  bookingConfirmedHeroPaddingTop: 60,
  bookingConfirmedHeroPaddingBottom: 30,
  bookingConfirmedCheckRingSize: 96,
  bookingConfirmedCheckCircleSize: 88,
  heroHeight: 200,
  bottomSpacer: 100,
  heroIcon: 56,
  illusHeight: 60,
  toggleWidth: 44,
  toggleHeight: 26,
  emojiLg: 22,
  ratingPillWidth: 56,

  // Borders
  borderWidthThin: 1,
  borderWidthThick: 1.5,
  borderWidthBadge: 2,
  dividerHeight: 4,
  reviewsGap: 18,
} as const;

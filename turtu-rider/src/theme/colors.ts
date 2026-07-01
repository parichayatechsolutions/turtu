/**
 * LocalBites / Vastra v2.0 colour tokens.
 * Reference these via useTheme() — never hardcode hex in screens.
 *
 * Usage rules (from style guide):
 *  - Forest for ALL primary actions
 *  - Amber for ONE critical CTA per screen only
 *  - Midnight for nav surfaces / dark sections
 *  - Slate / Steel for secondary text & metadata
 *  - Frost as success/info background only
 */

export const palette = {
  // Core brand
  midnight: '#001D2F',
  forest: '#008D67',
  deepForest: '#003E2C',  // dark midpoint between midnight and forest (used in splash gradient)
  pine: '#306B30',
  steel: '#33617E',
  slate: '#5C8198',
  gray: '#9CA3AF',

  // Accent
  amber: '#FFC01F',
  gold: '#DE980D',
  sage: '#92CAAF',

  // Surface / neutral
  frost: '#DEF3DF',
  mist: '#E1E4EC',
  paper: '#F5F5F5',
  white: '#FFFFFF',

  // Semantic
  danger: '#DC2626',
  allert: '#fff8e1',
  dangerSurface: '#FEF2F2',
  dangerBorder: '#FECACA',
  warningSurface: '#FFF8E1',
  warningBorder: '#FFE082',
  timerBg: '#FFF59D',
  infoSurface: '#00385A',
  infoBorder: '#005487',
  bgCake: '#F5E6D3',
  bgPastry: '#DEF3DF',
  bgCookies: '#FFE9A8',
  bgBread: '#F5E6D3',
  bgCoffee: '#E0F1FA',
  bgDonut: '#FCE4D6',
  deepBlue: '#00385A',
  darkGold: '#B57500',
  darkRed: '#991B1B',
  brownAlert: '#8B4513',
  codBg: '#FCE4D6',
  codText: '#B85450',
  upiBg: '#C2B5F4',
  upiText: '#6E5BC5',
  cardBg: '#F1B74C',
  whatsapp: '#25D366',
  black: '#000000',

  // Dark mode
  darkBg: '#1A1D1F',
  darkSurface: '#25282B',
  darkElevated: '#2F3337',
  darkBorder: 'rgba(255,255,255,0.08)',
  darkText1: 'rgba(255,255,255,0.90)',
  darkText2: 'rgba(255,255,255,0.55)',
  darkText3: 'rgba(255,255,255,0.30)',
  darkForest: '#00A878',
  darkAmber: '#E6AD1A',

  // Live-tracking map overlay tokens
  mapBase: '#DCE9D9',
  mapGridLine: 'rgba(255,255,255,0.55)',
  mapBlockFill: 'rgba(146,202,175,0.25)',
  mapCourierRing: 'rgba(0,141,103,0.3)',
  mapInkOverlay: 'rgba(0,29,47,0.15)',
  inkOverlayMid: 'rgba(0,29,47,0.55)',  // midnight at 55% — for dark text on amber surfaces
  primaryGlowOrb: 'rgba(0,141,103,0.06)',
  whiteOverlayHeavy: 'rgba(255,255,255,0.90)',
  whiteOverlayMedium: 'rgba(255,255,255,0.20)',
  whiteOverlayLight: 'rgba(255,255,255,0.06)',
  whiteOverlayBorder: 'rgba(255,255,255,0.15)',
  whiteOverlayDivider: 'rgba(255,255,255,0.2)',
  whiteOverlay85: 'rgba(255,255,255,0.85)',
  amberAlpha50: 'rgba(255, 192, 31, 0.5)',
  amberAlpha45: 'rgba(255, 192, 31, 0.45)',
  amberAlpha25: 'rgba(255, 192, 31, 0.25)',
  amberAlpha18: 'rgba(255, 192, 31, 0.18)',
  sageAlpha40: 'rgba(146,202,175,0.4)',
  sageAlpha30: 'rgba(146,202,175,0.3)',
  forestAlpha40: 'rgba(0,141,103,0.4)',
  forestAlpha30: 'rgba(0,141,103,0.3)',
  forestAlpha15: 'rgba(0,141,103,0.15)',
  midnightAlpha15: 'rgba(0, 29, 47, 0.15)',
  midnightAlpha10: 'rgba(0, 29, 47, 0.10)',
  blackOverlay56: 'rgba(0, 0, 0, 0.56)',
  dangerAlpha45: 'rgba(220, 38, 38, 0.45)',
  dangerAlpha25: 'rgba(220, 38, 38, 0.25)',
  dangerAlpha03: 'rgba(220, 38, 38, 0.03)',
  whiteOverlay08: 'rgba(255, 255, 255, 0.08)',
  whiteOverlay10: 'rgba(255, 255, 255, 0.10)',
} as const;

export const lightColors = {
  // Surfaces
  background: palette.paper,
  surface: palette.white,
  surfaceMuted: palette.paper,
  surfaceInverse: palette.midnight,
  surfaceActive: palette.midnight,
  border: palette.mist,
  divider: palette.mist,

  // Text
  text: palette.midnight,
  textSecondary: palette.slate,
  textMuted: palette.slate,
  textOnDark: palette.white,
  textOnAccent: palette.midnight,
  textOnActive: palette.white,
  textPlaceholder: palette.gray,

  // Brand actions
  primary: palette.forest,
  primaryHover: palette.pine,
  primaryOn: palette.white,
  secondary: palette.midnight,
  secondaryOn: palette.white,
  accent: palette.amber,
  accentHover: palette.gold,
  accentOn: palette.midnight,
  steel: palette.steel,

  // Tint / icons (legacy aliases for react-navigation)
  tint: palette.forest,
  icon: palette.slate,
  tabIconDefault: palette.slate,
  tabIconSelected: palette.forest,

  // Semantic
  success: palette.forest,
  successSurface: palette.frost,
  successBorder: palette.sage,
  warning: palette.gold,
  warningSurface: palette.warningSurface,
  warningBorder: palette.warningBorder,
  danger: palette.danger,
  allert: palette.allert,
  dangerSurface: palette.dangerSurface,
  dangerBorder: palette.dangerBorder,
  info: palette.steel,
  infoSurface: palette.infoSurface,
  infoBorder: palette.infoBorder,
  bgCake: palette.bgCake,
  bgPastry: palette.bgPastry,
  bgCookies: palette.bgCookies,
  bgBread: palette.bgBread,
  bgCoffee: palette.bgCoffee,
  bgDonut: palette.bgDonut,

  // Atmospheric glow tints — brand palette at low opacity for orbs / backdrop washes.
  // Identical in light and dark because they sit on forced-dark hero surfaces.
  accentGlow: 'rgba(255,192,31,0.15)',
  primaryGlow: 'rgba(0,141,103,0.20)',
  muteGlow: 'rgba(146,202,175,0.12)',

  // Overlay text — white at spec-defined opacity levels for always-dark surfaces
  // (splash screen, full-screen modals). Not reactive to light/dark mode.
  textOverlaySecondary: 'rgba(255,255,255,0.65)',
  textOverlayMuted: 'rgba(255,255,255,0.40)',
  overlayTrack: 'rgba(255,255,255,0.10)',
  // Spec: background-image grid at rgba(255,255,255,0.025) — barely-visible texture.
  overlayGrid: 'rgba(255,255,255,0.025)',

  backdrop: 'rgba(0, 29, 47, 0.5)',
  transparent: 'transparent',

  // Map overlays
  mapBase: '#E8F0E5',
  mapInkOverlay: 'rgba(0,29,47,0.04)',
  whiteOverlayHeavy: 'rgba(255,255,255,0.5)',

  // GPS / SOS active screen specific colors 
  gpsCardBg: 'rgba(255, 255, 255, 0.06)',
  gpsCardBorder: 'rgba(255, 255, 255, 0.1)',
  gpsMapBase: '#0F2820',

  // Semantic SOS UI colors from reference screen
  sosRingBorder: palette.dangerAlpha45,
  sosRingBg: palette.dangerAlpha03,
  courierGlowDot: palette.dangerAlpha25,
  headerActiveBtnBg: palette.whiteOverlay08,
  headerActiveBtnBorder: palette.whiteOverlay10,
} as const;

export type ColorToken = keyof typeof lightColors;
export type ColorTheme = Record<ColorToken, string>;

export const darkColors: ColorTheme = {
  background: palette.darkBg,
  surface: palette.darkSurface,
  surfaceMuted: palette.darkElevated,
  surfaceInverse: palette.white,
  surfaceActive: palette.white,
  border: palette.darkBorder,
  divider: palette.darkBorder,

  text: palette.darkText1,
  textSecondary: palette.darkText2,
  textMuted: palette.darkText3,
  textOnDark: palette.white,
  textOnAccent: palette.midnight,
  textOnActive: palette.midnight,
  textPlaceholder: palette.darkText3,

  primary: palette.darkForest,
  primaryHover: palette.forest,
  primaryOn: palette.white,
  secondary: palette.white,
  secondaryOn: palette.midnight,
  accent: palette.darkAmber,
  accentHover: palette.amber,
  accentOn: palette.midnight,
  steel: palette.steel,

  tint: palette.darkForest,
  icon: palette.darkText2,
  tabIconDefault: palette.darkText2,
  tabIconSelected: palette.darkForest,

  success: palette.darkForest,
  successSurface: 'rgba(0,141,103,0.18)',
  successBorder: 'rgba(146,202,175,0.30)',
  warning: palette.darkAmber,
  warningSurface: 'rgba(255,192,31,0.14)',
  warningBorder: 'rgba(255,192,31,0.30)',
  danger: '#F87171',
  allert: palette.allert,
  dangerSurface: 'rgba(220,38,38,0.16)',
  dangerBorder: 'rgba(248,113,113,0.30)',
  info: palette.steel,
  infoSurface: 'rgba(51,97,126,0.20)',
  infoBorder: 'rgba(92,129,152,0.30)',
  bgCake: palette.darkSurface,
  bgPastry: palette.darkSurface,
  bgCookies: palette.darkSurface,
  bgBread: palette.darkSurface,
  bgCoffee: palette.darkSurface,
  bgDonut: palette.darkSurface,

  accentGlow: 'rgba(255,192,31,0.15)',
  primaryGlow: 'rgba(0,141,103,0.20)',
  muteGlow: 'rgba(146,202,175,0.12)',

  textOverlaySecondary: 'rgba(255,255,255,0.65)',
  textOverlayMuted: 'rgba(255,255,255,0.40)',
  overlayTrack: 'rgba(255,255,255,0.10)',
  overlayGrid: 'rgba(255,255,255,0.025)',

  backdrop: 'rgba(0, 29, 47, 0.5)',
  transparent: 'transparent',

  mapBase: '#1F2A25',
  mapInkOverlay: 'rgba(255,255,255,0.04)',
  whiteOverlayHeavy: 'rgba(0,0,0,0.5)',

  // GPS / SOS active screen specific colors from reference HTML
  gpsCardBg: 'rgba(255, 255, 255, 0.06)',
  gpsCardBorder: 'rgba(255, 255, 255, 0.1)',
  gpsMapBase: '#0F2820',

  // Semantic SOS UI colors from reference screen
  sosRingBorder: palette.dangerAlpha45,
  sosRingBg: palette.dangerAlpha03,
  courierGlowDot: palette.dangerAlpha25,
  headerActiveBtnBg: palette.whiteOverlay08,
  headerActiveBtnBorder: palette.whiteOverlay10,
};

export const gradients = {
  featuredBookstore: ['#C2B5F4', '#6E5BC5'],
  featuredBakery: ['#F5E6D3', '#C9A87C'],
  featuredApparel: ['#FCE4D6', '#B85450'],
  featuredJewellery: ['#FFE9A8', '#DE980D'],
  featuredDefault: ['#FFE9A8', '#FFC01F'],
  heroStrip: ['#001D2F', '#002B47'],
  whyLocal: ['#DEF3DF', '#B8DBC9'],
} as const;
import Svg, { Rect, Path, Line, Text as SvgText } from 'react-native-svg';

export function SmallIllustration({ color }: { color: string }) {
  return (
    <Svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <Rect x="14" y="20" width="36" height="26" rx="2" fill={color} opacity="0.15" />
      <Rect x="14" y="20" width="36" height="26" rx="2" stroke={color} strokeWidth="2" />
      <Path d="M14 22 L32 35 L50 22" stroke={color} strokeWidth="2" fill="none" />
    </Svg>
  );
}

export function MediumIllustration({ color }: { color: string }) {
  return (
    <Svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <Path d="M16 22 L32 16 L48 22 L48 46 L32 52 L16 46 Z" fill={color} opacity="0.15" />
      <Path d="M16 22 L32 16 L48 22 L48 46 L32 52 L16 46 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M16 22 L32 28 L48 22" stroke={color} strokeWidth="2" />
      <Line x1="32" y1="28" x2="32" y2="52" stroke={color} strokeWidth="2" />
    </Svg>
  );
}

export function LargeIllustration({ color }: { color: string }) {
  return (
    <Svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <Path d="M10 18 L32 10 L54 18 L54 50 L32 58 L10 50 Z" fill={color} opacity="0.15" />
      <Path d="M10 18 L32 10 L54 18 L54 50 L32 58 L10 50 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M10 18 L32 26 L54 18" stroke={color} strokeWidth="2" />
      <Line x1="32" y1="26" x2="32" y2="58" stroke={color} strokeWidth="2" />
      <Path d="M22 22 L36 17" stroke={color} strokeWidth="1.5" strokeDasharray="2 1" />
    </Svg>
  );
}

export function XLIllustration({ color }: { color: string }) {
  return (
    <Svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <Path d="M6 16 L32 6 L58 16 L58 52 L32 62 L6 52 Z" fill={color} opacity="0.18" />
      <Path d="M6 16 L32 6 L58 16 L58 52 L32 62 L6 52 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M6 16 L32 26 L58 16" stroke={color} strokeWidth="2" />
      <Line x1="32" y1="26" x2="32" y2="62" stroke={color} strokeWidth="2" />
      <Path d="M14 22 L40 12" stroke={color} strokeWidth="1.5" strokeDasharray="2 1" />
      <SvgText x="32" y="44" textAnchor="middle" fill={color} fontSize="9" fontWeight="700">XL</SvgText>
    </Svg>
  );
}

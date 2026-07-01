/**
 * SVG illustrations for the Empty States catalog.
 * Each illustration is 180×180 and designed to sit inside the
 * EmptyStateView's 200×200 blob container.
 *
 * Colours reference palette tokens directly so they remain consistent.
 */
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { palette } from '@/theme';

// ── 1. Food Bowl with Steam ──────────────────────────────────────────────────

export function FoodBowlIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={148} rx={50} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Bowl */}
      <Path d="M40 90 L140 90 Q138 130 90 138 Q42 130 40 90 Z" fill={palette.amber} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      <Path d="M40 90 L140 90" stroke={palette.midnight} strokeWidth={2.5} strokeLinecap="round" />
      <Ellipse cx={90} cy={90} rx={50} ry={8} fill={palette.gold} stroke={palette.midnight} strokeWidth={2.5} />
      <Ellipse cx={90} cy={90} rx={46} ry={6} fill={palette.midnight} opacity={0.10} />
      {/* Steam */}
      <Path d="M70 70 Q66 60 72 50 Q66 40 72 30" stroke={palette.slate} strokeWidth={2.5} strokeLinecap="round" fill="none" opacity={0.5} />
      <Path d="M90 65 Q86 55 92 45 Q86 35 92 25" stroke={palette.slate} strokeWidth={2.5} strokeLinecap="round" fill="none" opacity={0.4} />
      <Path d="M110 70 Q106 60 112 50 Q106 40 112 30" stroke={palette.slate} strokeWidth={2.5} strokeLinecap="round" fill="none" opacity={0.5} />
      {/* Chopsticks */}
      <Rect x={120} y={60} width={3.5} height={68} rx={1.5} fill="#8B7355" transform="rotate(18 122 94)" />
      <Rect x={135} y={65} width={3.5} height={60} rx={1.5} fill="#8B7355" transform="rotate(22 137 95)" />
      {/* Sparkles */}
      <Path d="M30 50 L33 53 L30 56 L27 53 Z" fill={palette.gold} />
      <Path d="M150 100 L154 104 L150 108 L146 104 Z" fill={palette.gold} />
    </Svg>
  );
}

// ── 2. Shopping Bag with Heart ───────────────────────────────────────────────

export function CartBagIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Bag */}
      <Path d="M50 70 L130 70 L138 150 L42 150 Z" fill={palette.sage} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      {/* Handles */}
      <Path d="M70 70 Q70 40 90 40 Q110 40 110 70" stroke={palette.midnight} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* Heart */}
      <Path d="M90 110 C 84 102 72 102 72 114 C 72 124 90 134 90 134 C 90 134 108 124 108 114 C 108 102 96 102 90 110 Z" fill={palette.forest} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      {/* Floating dots */}
      <Circle cx={40} cy={60} r={3} fill={palette.gold} />
      <Circle cx={148} cy={80} r={4} fill={palette.amber} />
      <Circle cx={155} cy={40} r={2.5} fill={palette.forest} />
      <Circle cx={30} cy={100} r={2.5} fill={palette.sage} />
    </Svg>
  );
}

// ── 3. Paper Plane (Parcel) ──────────────────────────────────────────────────

export function PaperPlaneIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Cloud trails */}
      <Path d="M30 130 L70 122" stroke={palette.slate} strokeWidth={2} strokeLinecap="round" strokeDasharray="4 4" opacity={0.5} />
      <Path d="M28 110 L60 105" stroke={palette.slate} strokeWidth={2} strokeLinecap="round" strokeDasharray="4 4" opacity={0.4} />
      <Path d="M35 88 L62 85" stroke={palette.slate} strokeWidth={2} strokeLinecap="round" strokeDasharray="4 4" opacity={0.3} />
      {/* Paper plane */}
      <G transform="translate(70 60) rotate(-15)">
        <Path d="M5 30 L100 5 L60 50 L35 35 Z" fill={palette.amber} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
        <Path d="M35 35 L60 50 L52 70 L5 30 Z" fill={palette.gold} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
        <Path d="M35 35 L100 5" stroke={palette.midnight} strokeWidth={1.5} opacity={0.4} />
      </G>
      {/* Sparkles */}
      <Path d="M155 40 L158 43 L155 46 L152 43 Z" fill={palette.amber} opacity={0.7} />
      <Path d="M150 80 L153 83 L150 86 L147 83 Z" fill={palette.sage} opacity={0.7} />
    </Svg>
  );
}

// ── 4. Heart (Favourites) ────────────────────────────────────────────────────

export function HeartFavIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={50} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Big outlined heart */}
      <Path d="M90 145 C 60 120 30 95 30 70 C 30 52 45 40 60 40 C 75 40 84 50 90 60 C 96 50 105 40 120 40 C 135 40 150 52 150 70 C 150 95 120 120 90 145 Z" fill="white" stroke="#B85450" strokeWidth={3} strokeLinejoin="round" strokeDasharray="6 4" />
      {/* Mini hearts */}
      <Path d="M40 30 C 36 26 30 26 30 32 C 30 36 40 42 40 42 C 40 42 50 36 50 32 C 50 26 44 26 40 30 Z" fill="#B85450" opacity={0.7} />
      <Path d="M150 30 C 146 26 140 26 140 32 C 140 36 150 42 150 42 C 150 42 160 36 160 32 C 160 26 154 26 150 30 Z" fill={palette.amber} opacity={0.7} />
      <Path d="M155 95 C 151 91 145 91 145 97 C 145 101 155 107 155 107 C 155 107 165 101 165 97 C 165 91 159 91 155 95 Z" fill={palette.sage} opacity={0.7} />
      {/* Tap hint */}
      <Circle cx={90} cy={90} r={6} fill="#B85450" />
    </Svg>
  );
}

// ── 5. Calendar (Order History) ──────────────────────────────────────────────

export function CalendarIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Calendar back */}
      <Rect x={40} y={50} width={100} height={100} rx={10} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      {/* Calendar header */}
      <Rect x={40} y={50} width={100} height={22} rx={10} fill={palette.midnight} />
      <Rect x={40} y={62} width={100} height={10} fill={palette.midnight} />
      {/* Rings */}
      <Rect x={58} y={42} width={6} height={18} rx={2} fill={palette.slate} />
      <Rect x={116} y={42} width={6} height={18} rx={2} fill={palette.slate} />
      {/* Empty grid */}
      <G stroke={palette.mist} strokeWidth={1.5}>
        <Line x1={55} y1={92} x2={125} y2={92} />
        <Line x1={55} y1={110} x2={125} y2={110} />
        <Line x1={55} y1={128} x2={125} y2={128} />
        <Line x1={73} y1={80} x2={73} y2={140} />
        <Line x1={91} y1={80} x2={91} y2={140} />
        <Line x1={109} y1={80} x2={109} y2={140} />
      </G>
      {/* Sparkle in center */}
      <Path d="M90 105 L94 113 L102 117 L94 121 L90 129 L86 121 L78 117 L86 113 Z" fill={palette.amber} stroke={palette.gold} strokeWidth={1.5} />
      {/* Floating dots */}
      <Circle cx={30} cy={100} r={3} fill={palette.amber} />
      <Circle cx={155} cy={115} r={3} fill={palette.sage} />
    </Svg>
  );
}

// ── 6. Envelope (Inbox Zero) ─────────────────────────────────────────────────

export function EnvelopeIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={50} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Envelope back */}
      <Rect x={35} y={65} width={110} height={80} rx={6} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      {/* Envelope flap */}
      <Path d="M35 71 L90 105 L145 71" fill="none" stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      {/* Green check medallion */}
      <Circle cx={125} cy={60} r={22} fill={palette.forest} stroke="white" strokeWidth={3} />
      <Path d="M114 60 L122 68 L137 53" fill="none" stroke="white" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      {/* Sparkles */}
      <Path d="M40 40 L43 43 L40 46 L37 43 Z" fill={palette.amber} />
      <Path d="M155 110 L158 113 L155 116 L152 113 Z" fill={palette.sage} />
      <Path d="M30 110 L32 112 L30 114 L28 112 Z" fill={palette.gold} />
    </Svg>
  );
}

// ── 7. Magnifying Glass (Search No Results) ──────────────────────────────────

export function SearchEmptyIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={50} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Magnifying glass */}
      <Circle cx={80} cy={80} r={38} fill="white" stroke={palette.midnight} strokeWidth={3} />
      <Circle cx={80} cy={80} r={32} fill={palette.mist} opacity={0.4} />
      <Line x1={108} y1={108} x2={135} y2={135} stroke={palette.midnight} strokeWidth={6} strokeLinecap="round" />
      <Line x1={108} y1={108} x2={135} y2={135} stroke={palette.slate} strokeWidth={3} strokeLinecap="round" />
      {/* Sad face */}
      <Circle cx={70} cy={74} r={2.5} fill={palette.midnight} />
      <Circle cx={90} cy={74} r={2.5} fill={palette.midnight} />
      <Path d="M70 92 Q80 86 90 92" stroke={palette.midnight} strokeWidth={2.5} strokeLinecap="round" fill="none" />
      {/* Question marks */}
      <SvgText x={36} y={50} fontFamily="serif" fontSize={22} fontWeight="600" fill="#6E5BC5" opacity={0.6}>?</SvgText>
      <SvgText x={148} y={60} fontFamily="serif" fontSize={18} fontWeight="600" fill={palette.amber} opacity={0.7}>?</SvgText>
      <SvgText x={150} y={105} fontFamily="serif" fontSize={20} fontWeight="600" fill={palette.sage} opacity={0.5}>?</SvgText>
    </Svg>
  );
}

// ── 8. Map Pin (Address) ─────────────────────────────────────────────────────

export function MapPinIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      {/* Map blob */}
      <Ellipse cx={90} cy={115} rx={65} ry={35} fill={palette.frost} opacity={0.6} />
      <Ellipse cx={90} cy={115} rx={65} ry={35} fill="none" stroke={palette.sage} strokeWidth={2} strokeDasharray="3 3" opacity={0.6} />
      {/* Roads */}
      <Path d="M30 115 Q90 90 150 115" stroke="white" strokeWidth={3} fill="none" />
      <Path d="M50 95 L60 135" stroke="white" strokeWidth={2} fill="none" />
      <Path d="M120 90 L130 140" stroke="white" strokeWidth={2} fill="none" />
      <Ellipse cx={90} cy={148} rx={30} ry={4} fill={palette.midnight} opacity={0.10} />
      {/* Pin */}
      <Path d="M90 30 C 72 30 60 42 60 60 C 60 80 90 110 90 110 C 90 110 120 80 120 60 C 120 42 108 30 90 30 Z" fill={palette.amber} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      {/* Pin inner circle */}
      <Ellipse cx={90} cy={60} rx={14} ry={14} fill="white" stroke={palette.midnight} strokeWidth={2} />
      {/* Question mark */}
      <SvgText x={90} y={69} fontFamily="serif" fontSize={20} fontWeight="700" fill={palette.midnight} textAnchor="middle">?</SvgText>
      {/* Floating dots */}
      <Circle cx={40} cy={50} r={2.5} fill={palette.gold} />
      <Circle cx={150} cy={65} r={2.5} fill={palette.forest} />
    </Svg>
  );
}

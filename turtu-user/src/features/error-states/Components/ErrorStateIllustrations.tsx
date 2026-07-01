/**
 * SVG illustrations for the Error & Failure States module.
 * Each illustration is 180×180 and designed to sit inside the
 * ErrorStateView's breathing blob container.
 *
 * Colours reference palette tokens directly so they remain consistent.
 */
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { palette } from '@/theme';

// ── 1. Payment Declined ──────────────────────────────────────────────────────

export function PaymentDeclinedIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={50} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Card body tilted */}
      <G transform="rotate(-8 90 90)">
        <Rect x={36} y={55} width={108} height={68} rx={10} fill={palette.amber} stroke={palette.midnight} strokeWidth={2.5} />
        <Rect x={36} y={68} width={108} height={14} fill={palette.gold} />
        <Rect x={48} y={93} width={40} height={6} rx={1} fill={palette.midnight} opacity={0.5} />
        <Rect x={48} y={103} width={64} height={4} rx={1} fill={palette.midnight} opacity={0.3} />
        <Circle cx={124} cy={105} r={6} fill={palette.midnight} opacity={0.6} />
        <Circle cx={132} cy={105} r={6} fill={palette.midnight} opacity={0.4} />
      </G>
      {/* X overlay circle */}
      <Circle cx={135} cy={55} r={22} fill={palette.danger} stroke="white" strokeWidth={3} />
      <Line x1={125} y1={45} x2={145} y2={65} stroke="white" strokeWidth={3.5} strokeLinecap="round" />
      <Line x1={145} y1={45} x2={125} y2={65} stroke="white" strokeWidth={3.5} strokeLinecap="round" />
      {/* Floating stress lines */}
      <Path d="M30 40 L36 44" stroke={palette.danger} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
      <Path d="M22 60 L30 60" stroke={palette.danger} strokeWidth={2.5} strokeLinecap="round" opacity={0.4} />
      <Path d="M28 80 L34 76" stroke={palette.danger} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
    </Svg>
  );
}

// ── 2. Order Timeout ─────────────────────────────────────────────────────────

export function OrderTimeoutIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Hourglass frame */}
      <Rect x={58} y={32} width={64} height={6} rx={2} fill={palette.midnight} />
      <Rect x={58} y={142} width={64} height={6} rx={2} fill={palette.midnight} />
      {/* Hourglass body */}
      <Path d="M62 38 L118 38 L96 90 L118 142 L62 142 L84 90 Z" fill="white" stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      {/* Top sand */}
      <Path d="M64 40 L116 40 L96 88 Z" fill={palette.amber} opacity={0.85} />
      {/* Bottom sand growing */}
      <Path d="M70 130 L110 130 L106 142 L74 142 Z" fill={palette.gold} />
      {/* Falling sand */}
      <Line x1={90} y1={92} x2={90} y2={128} stroke={palette.gold} strokeWidth={2.5} />
    </Svg>
  );
}

// ── 3. Network Offline ───────────────────────────────────────────────────────

export function NetworkOfflineIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={165} rx={55} ry={6} fill={palette.midnight} opacity={0.04} />
      {/* Background Grey Circle */}
      <Circle cx={90} cy={90} r={60} fill={palette.frost} opacity={0.8} />
      
      {/* WiFi arcs centered */}
      {/* Outer Arc */}
      <Path d="M48 76 Q90 32 132 76" fill="none" stroke={palette.slate} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      {/* Middle Arc */}
      <Path d="M62 90 Q90 56 118 90" fill="none" stroke={palette.slate} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      {/* Inner Arc */}
      <Path d="M76 104 Q90 80 104 104" fill="none" stroke={palette.slate} strokeWidth={5} strokeLinecap="round" opacity={0.9} />
      {/* WiFi dot */}
      <Circle cx={90} cy={116} r={5} fill={palette.steel} />

      {/* Diagonal Strikethrough Slash (Red with white core) */}
      <Line x1={46} y1={46} x2={134} y2={134} stroke={palette.danger} strokeWidth={6} strokeLinecap="round" />
      <Line x1={46} y1={46} x2={134} y2={134} stroke="white" strokeWidth={2.2} strokeLinecap="round" />

      {/* Surrounding background dots */}
      <Circle cx={54} cy={48} r={2} fill={palette.slate} opacity={0.6} />
      <Circle cx={138} cy={52} r={2} fill={palette.slate} opacity={0.6} />
      <Circle cx={144} cy={112} r={2.5} fill={palette.slate} opacity={0.5} />
      <Circle cx={46} cy={118} r={2} fill={palette.slate} opacity={0.5} />
    </Svg>
  );
}

// ── 4. No Agent ──────────────────────────────────────────────────────────────

export function NoAgentIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={158} rx={55} ry={5} fill={palette.midnight} opacity={0.06} />
      {/* Bike body */}
      <Path d="M48 110 L70 90 L100 90 L120 110 Z" fill={palette.amber} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      <Rect x={92} y={70} width={14} height={22} rx={2} fill={palette.gold} stroke={palette.midnight} strokeWidth={2} />
      {/* Wheels */}
      <Circle cx={55} cy={125} r={16} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      <Circle cx={55} cy={125} r={6} fill={palette.slate} />
      <Circle cx={115} cy={125} r={16} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      <Circle cx={115} cy={125} r={6} fill={palette.slate} />
      {/* Headlight */}
      <Circle cx={125} cy={100} r={4} fill={palette.amber} stroke={palette.midnight} strokeWidth={1.5} />
      {/* Box on back */}
      <Rect x={35} y={78} width={30} height={22} rx={3} fill={palette.forest} stroke={palette.midnight} strokeWidth={2} />
      <SvgText x={50} y={93} fontFamily="serif" fontSize={10} fontWeight="700" fill="white" textAnchor="middle">LB</SvgText>
      {/* Sad face on rider area */}
      <Circle cx={99} cy={56} r={14} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      <Circle cx={94} cy={55} r={1.5} fill={palette.midnight} />
      <Circle cx={104} cy={55} r={1.5} fill={palette.midnight} />
      <Path d="M93 64 Q99 60 105 64" stroke={palette.midnight} strokeWidth={2} strokeLinecap="round" fill="none" />
      {/* Question marks */}
      <SvgText x={35} y={48} fontFamily="serif" fontSize={22} fontWeight="700" fill={palette.danger} opacity={0.7}>?</SvgText>
      <SvgText x={148} y={60} fontFamily="serif" fontSize={18} fontWeight="700" fill={palette.gold} opacity={0.6}>?</SvgText>
      <SvgText x={155} y={100} fontFamily="serif" fontSize={16} fontWeight="700" fill={palette.slate} opacity={0.6}>?</SvgText>
    </Svg>
  );
}

// ── 5. Location Denied ────────────────────────────────────────────────────────

export function LocationDeniedIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={50} ry={5} fill={palette.midnight} opacity={0.06} />
      {/* Map background */}
      <Rect x={30} y={40} width={120} height={100} rx={8} fill={palette.frost} stroke={palette.sage} strokeWidth={2} strokeDasharray="4 3" />
      <Path d="M40 80 Q90 60 145 90" stroke="white" strokeWidth={3} fill="none" />
      <Path d="M55 110 L65 140" stroke="white" strokeWidth={2} fill="none" />
      <Path d="M115 50 L130 130" stroke="white" strokeWidth={2} fill="none" />
      {/* Pin (with lock instead of you) */}
      <Path d="M90 30 C 72 30 60 42 60 60 C 60 80 90 110 90 110 C 90 110 120 80 120 60 C 120 42 108 30 90 30 Z" fill={palette.slate} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      <Circle cx={90} cy={60} r={14} fill="white" stroke={palette.midnight} strokeWidth={2} />
      {/* Lock icon */}
      <Rect x={84} y={58} width={12} height={9} rx={1.5} fill={palette.midnight} />
      <Path d="M86 58 V 54 a 4 4 0 0 1 8 0 V 58" stroke={palette.midnight} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {/* Sparkle dots fading */}
      <Circle cx={40} cy={50} r={2.5} fill={palette.sage} opacity={0.5} />
      <Circle cx={155} cy={60} r={3} fill={palette.amber} opacity={0.6} />
      <Circle cx={155} cy={115} r={2.5} fill={palette.slate} opacity={0.5} />
    </Svg>
  );
}

// ── 6. OTP Failed ────────────────────────────────────────────────────────────

export function OtpFailedIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={158} rx={55} ry={5} fill={palette.midnight} opacity={0.06} />
      {/* Phone */}
      <Rect x={62} y={32} width={56} height={106} rx={10} fill={palette.midnight} stroke={palette.midnight} strokeWidth={2} />
      <Rect x={66} y={44} width={48} height={78} rx={3} fill="white" />
      <Circle cx={90} cy={130} r={3} fill="white" opacity={0.4} />
      {/* Locked center */}
      <Rect x={80} y={76} width={20} height={20} rx={3} fill={palette.danger} />
      <Path d="M83 76 V 71 a 7 7 0 0 1 14 0 V 76" stroke={palette.danger} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Circle cx={90} cy={86} r={2.5} fill="white" />
      {/* X tries above */}
      <SvgText x={74} y={62} fontFamily="monospace" fontSize={14} fontWeight="700" fill={palette.danger}>×</SvgText>
      <SvgText x={84} y={62} fontFamily="monospace" fontSize={14} fontWeight="700" fill={palette.danger}>×</SvgText>
      <SvgText x={94} y={62} fontFamily="monospace" fontSize={14} fontWeight="700" fill={palette.danger}>×</SvgText>
    </Svg>
  );
}

// ── 7. Items OOS ─────────────────────────────────────────────────────────────

export function ItemsOosIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Shelf back */}
      <Rect x={30} y={60} width={120} height={80} rx={6} fill="white" stroke={palette.midnight} strokeWidth={2.5} />
      <Line x1={30} y1={100} x2={150} y2={100} stroke={palette.midnight} strokeWidth={2} />
      {/* Empty slots with dashed outlines */}
      <Rect x={42} y={68} width={22} height={26} rx={3} fill="none" stroke={palette.danger} strokeWidth={2} strokeDasharray="3 3" opacity={0.6} />
      <Rect x={78} y={68} width={22} height={26} rx={3} fill="none" stroke={palette.danger} strokeWidth={2} strokeDasharray="3 3" opacity={0.6} />
      <Rect x={114} y={68} width={22} height={26} rx={3} fill={palette.amber} stroke={palette.midnight} strokeWidth={2} />
      <SvgText x={125} y={85} fontFamily="sans-serif" fontSize={9} fontWeight="700" fill={palette.midnight} textAnchor="middle">1</SvgText>
      {/* Bottom shelf */}
      <Rect x={42} y={106} width={22} height={26} rx={3} fill={palette.forest} stroke={palette.midnight} strokeWidth={2} />
      <Rect x={78} y={106} width={22} height={26} rx={3} fill="none" stroke={palette.danger} strokeWidth={2} strokeDasharray="3 3" opacity={0.6} />
      <Rect x={114} y={106} width={22} height={26} rx={3} fill={palette.sage} stroke={palette.midnight} strokeWidth={2} />
      {/* X marks on empty */}
      <Line x1={46} y1={72} x2={60} y2={90} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      <Line x1={60} y1={72} x2={46} y2={90} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      <Line x1={82} y1={72} x2={96} y2={90} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      <Line x1={96} y1={72} x2={82} y2={90} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      <Line x1={82} y1={110} x2={96} y2={128} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      <Line x1={96} y1={110} x2={82} y2={128} stroke={palette.danger} strokeWidth={2} opacity={0.7} />
      {/* Hover card */}
      <Circle cx={50} cy={42} r={14} fill={palette.danger} stroke="white" strokeWidth={2} />
      <SvgText x={50} y={47} fontFamily="serif" fontSize={14} fontWeight="700" fill="white" textAnchor="middle">!</SvgText>
    </Svg>
  );
}

// ── 8. Bad Address ───────────────────────────────────────────────────────────

export function BadAddressIllustration() {
  return (
    <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
      <Ellipse cx={90} cy={155} rx={55} ry={6} fill={palette.midnight} opacity={0.06} />
      {/* Coverage circle */}
      <Circle cx={65} cy={100} r={46} fill={palette.frost} stroke={palette.sage} strokeWidth={2} strokeDasharray="4 3" />
      <SvgText x={65} y={80} fontFamily="sans-serif" fontSize={9} fontWeight="700" fill={palette.pine} textAnchor="middle">SERVICED</SvgText>
      <SvgText x={65} y={93} fontFamily="sans-serif" fontSize={11} fontWeight="700" fill={palette.midnight} textAnchor="middle">Koramangala</SvgText>
      {/* Pin inside coverage */}
      <Path d="M55 100 C 50 100 45 105 45 112 C 45 120 55 130 55 130 C 55 130 65 120 65 112 C 65 105 60 100 55 100 Z" fill={palette.forest} stroke={palette.midnight} strokeWidth={2} />
      <Circle cx={55} cy={111} r={3.5} fill="white" />
      {/* Pin outside (red, with X) */}
      <Path d="M138 50 C 124 50 114 60 114 72 C 114 88 138 110 138 110 C 138 110 162 88 162 72 C 162 60 152 50 138 50 Z" fill={palette.danger} stroke={palette.midnight} strokeWidth={2.5} strokeLinejoin="round" />
      <Circle cx={138} cy={73} r={11} fill="white" stroke={palette.midnight} strokeWidth={2} />
      <Line x1={133} y1={68} x2={143} y2={78} stroke={palette.danger} strokeWidth={2.5} strokeLinecap="round" />
      <Line x1={143} y1={68} x2={133} y2={78} stroke={palette.danger} strokeWidth={2.5} strokeLinecap="round" />
      {/* Connecting dashed */}
      <Line x1={65} y1={100} x2={138} y2={73} stroke={palette.slate} strokeWidth={1.5} strokeDasharray="3 3" opacity={0.4} />
      <SvgText x={105} y={92} fontFamily="monospace" fontSize={9} fontWeight="700" fill={palette.slate}>12 km</SvgText>
    </Svg>
  );
}

/**
 * ApprovalHero — full-width gradient header for the approval-pending screen.
 * Contains the animated badge icon and fade-up title/subtitle.
 */
import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, Check, AlertCircle } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { PulseRing } from './approval-indicators';
import type { ApprovalScreenMode } from '@/features/onboarding/types';

// ---------------------------------------------------------------------------
// Static config maps
// ---------------------------------------------------------------------------

const HERO_COLORS: Record<ApprovalScreenMode, [string, string]> = {
  pending:  ['#C98A0A', '#9A6A05'],
  rejected: ['#C0392B', '#922B21'],
  approved: ['#008D67', '#306B30'],
};

type IconComponent = React.ComponentType<{ size: number; color: string; strokeWidth: number }>;

const HERO_ICON: Record<ApprovalScreenMode, IconComponent> = {
  pending:  Clock as IconComponent,
  rejected: AlertCircle as IconComponent,
  approved: Check as IconComponent,
};

const HERO_TITLE: Record<ApprovalScreenMode, string> = {
  pending:  'Application submitted',
  rejected: 'Action needed',
  approved: "You're approved!",
};

const HERO_SUBTITLE: Record<ApprovalScreenMode, string> = {
  pending:
    "Thanks! Your details are with our verification team. We'll review and notify you — usually within 24 hours.",
  rejected:
    'Almost there! One document needs to be re-uploaded before we can approve you.',
  approved:
    'Welcome to the Turtu rider fleet. Your duty toggle is now unlocked — go online and start earning.',
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

type ApprovalHeroProps = {
  mode: ApprovalScreenMode;
  /** safe-area top inset + desired offset */
  topPadding: number;
  riderName?: string;
};

export function ApprovalHero({ mode, topPadding, riderName }: ApprovalHeroProps) {
  const theme = useTheme();
  const HeroIcon = HERO_ICON[mode];

  // Badge: scale from 0.6→1 + drop from -36px, spring feel
  const badgeScale = useSharedValue(0.6);
  const badgeOpacity = useSharedValue(0);
  const badgeY = useSharedValue(-36);

  useEffect(() => {
    const spring = { duration: 700, easing: Easing.bezier(0.22, 1, 0.36, 1) };
    badgeScale.value = withDelay(100, withTiming(1, spring));
    badgeY.value = withDelay(100, withTiming(0, spring));
    badgeOpacity.value = withDelay(100, withTiming(1, { duration: 350 }));
  }, []);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: badgeY.value }, { scale: badgeScale.value }],
    opacity: badgeOpacity.value,
  }));

  // Titles: drop from -48px with decelerate easing, staggered after badge
  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(-48);

  useEffect(() => {
    const ease = { duration: 650, easing: Easing.bezier(0.16, 1, 0.3, 1) };
    titleOpacity.value = withDelay(280, withTiming(1, { duration: 400 }));
    titleY.value = withDelay(280, withTiming(0, ease));
  }, []);

  const titleFadeStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));

  const subtitleText =
    mode === 'pending'
      ? `Thanks, ${riderName || 'Suresh'}! Your details are with our verification team. We'll review and notify you — usually within 24 hours.`
      : HERO_SUBTITLE[mode];

  return (
    <LinearGradient
      colors={HERO_COLORS[mode]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, { paddingTop: topPadding }]}
    >
      <View style={styles.glowOrb} pointerEvents="none" />

      <Animated.View style={[styles.badge, badgeStyle]}>
        <HeroIcon size={34} color="white" strokeWidth={2} />
        <PulseRing color="rgba(255,255,255,0.35)" />
      </Animated.View>

      <Animated.View style={titleFadeStyle}>
        <ThemedText
          style={{
            fontFamily: theme.fontFamilies.display,
            fontSize: 26,
            fontWeight: '500',
            color: 'white',
            marginTop: 16,
            lineHeight: 34,
            letterSpacing: -0.01,
          }}
        >
          {HERO_TITLE[mode]}
        </ThemedText>
        <ThemedText
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.88)',
            marginTop: 6,
            lineHeight: 19.5,
            maxWidth: 300,
          }}
        >
          {subtitleText}
        </ThemedText>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 22,
    paddingBottom: 26,
    position: 'relative',
    overflow: 'hidden',
  },
  glowOrb: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.18)',
    opacity: 0.7,
  },
  badge: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 2,
  },
});

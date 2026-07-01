import { View, StyleSheet, Pressable } from 'react-native';
import { useEffect } from 'react';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, Share2, Trophy } from '@/icons';
import { useTheme, fontFamilies } from '@/theme';
import type { LeaderboardStats } from '../types/leaderboard';

interface LeaderboardHeroProps {
  stats?: LeaderboardStats;
  onSharePress: () => void;
}

export function LeaderboardHero({ stats, onSharePress }: LeaderboardHeroProps) {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: 2500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.4 }],
    opacity: 0.6 * (1 - pulse.value),
  }));

  const renderContextMessage = (htmlString?: string) => {
    if (!htmlString) return null;
    const parts = htmlString.split(/(<strong>|<\/strong>)/);
    let isBold = false;
    return parts.map((part, i) => {
      if (part === '<strong>') {
        isBold = true;
        return null;
      }
      if (part === '</strong>') {
        isBold = false;
        return null;
      }
      return (
        <ThemedText key={i} style={[styles.rankContext, isBold && styles.rankContextBold]}>
          {part}
        </ThemedText>
      );
    });
  };

  return (
    <View style={styles.heroWrap}>
      <LinearGradient
        colors={['#4A3B95', '#6E5BC5', theme.palette.gold]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, { paddingTop: Math.max(insets.top + 10, 47) }]}
      >


        {/* Sparkles */}
        <ThemedText style={[styles.sparkle, styles.s1]}>✦</ThemedText>
        <ThemedText style={[styles.sparkle, styles.s2]}>✧</ThemedText>
        <ThemedText style={[styles.sparkle, styles.s3]}>✦</ThemedText>
        <ThemedText style={[styles.sparkle, styles.s4]}>✧</ThemedText>

        <View style={styles.topRow}>
          <Pressable style={styles.iconBtn} onPress={() => router.back()}>
            <Icon icon={ChevronLeft} color="white" />
          </Pressable>
          <ThemedText variant="h2" style={styles.titleText}>
            Leaderboard
          </ThemedText>
          <Pressable style={styles.iconBtn} onPress={onSharePress}>
            <Icon icon={Share2} color="white" size="sm" />
          </Pressable>
        </View>

        <View style={styles.rankCenter}>
          <View style={styles.trophyWrap}>
            <Animated.View style={[styles.trophyPulseRing, pulseStyle]} />
            <LinearGradient
              colors={[theme.palette.amber, theme.palette.gold]}
              style={styles.trophyBg}
            >
              <Icon icon={Trophy} color={theme.palette.midnight} size="lg" />
            </LinearGradient>
          </View>
          
          <ThemedText variant="label" style={styles.rankLabel}>
            YOUR RANK
          </ThemedText>
          
          <View style={styles.rankNumRow}>
            <ThemedText style={styles.rankNumPrefix}>#</ThemedText>
            <ThemedText style={styles.rankNum}>
              {stats?.currentRank?.toLocaleString('en-IN') ?? '-'}
            </ThemedText>
          </View>
          
          <ThemedText variant="small" style={{ marginTop: 6 }}>
            {renderContextMessage(stats?.contextMessage)}
          </ThemedText>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  heroWrap: {
  },
  hero: {
    paddingTop: 47,
    paddingHorizontal: 16,
    paddingBottom: 70,
    overflow: 'hidden',
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
    zIndex: 3,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    color: 'white',
    flex: 1,
  },
  rankCenter: {
    alignItems: 'center',
    marginTop: 10,
    zIndex: 3,
  },
  trophyWrap: {
    width: 70,
    height: 70,
    marginBottom: 8,
    position: 'relative',
  },
  trophyPulseRing: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 40,
  },
  sparkle: {
    position: 'absolute',
    color: 'rgba(255,255,255,0.65)',
    zIndex: 2,
  },
  s1: { top: '22%', left: '14%', fontSize: 13 },
  s2: { top: '30%', right: '18%', fontSize: 16 },
  s3: { top: '50%', left: '25%', fontSize: 11 },
  s4: { top: '38%', right: '35%', fontSize: 12 },
  trophyBg: {
    flex: 1,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankLabel: {
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 1.2,
    marginBottom: -4,
    fontWeight: '700',
  },
  rankNumRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankNumPrefix: {
    fontSize: 26,
    color: '#FFC01F', // Amber
    fontFamily: fontFamilies.display,
    marginRight: 2,
    marginBottom: 6,
    fontWeight: '600',
  },
  rankNum: {
    fontSize: 56,
    color: 'white',
    fontFamily: fontFamilies.display,
    fontWeight: '600',
    lineHeight: 64,
  },
  rankContext: {
    color: 'rgba(255,255,255,0.85)',
  },
  rankContextBold: {
    color: 'white',
    fontWeight: '700',
  },
});

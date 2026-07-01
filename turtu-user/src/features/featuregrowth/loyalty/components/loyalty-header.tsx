import { StyleSheet, View, Pressable, Dimensions, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useRef } from 'react';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Share2 } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, fontFamilies, typography } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface LoyaltyHeaderProps {
  theme: any;
  userName: string;
  memberSince: string;
  memberId: string;
  totalOrders: number;
  totalSavedInPaise: number;
  coinBoost: number;
  currentTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  onBack: () => void;
  onShare: () => void;
}

export function LoyaltyHeader({
  theme,
  userName,
  memberSince,
  memberId,
  totalOrders,
  totalSavedInPaise,
  coinBoost,
  currentTier,
  onBack,
  onShare,
}: LoyaltyHeaderProps) {
  const insets = useSafeAreaInsets();

  const savedRupees = Math.round(totalSavedInPaise / 100);
  const savedDisplay = `₹${savedRupees}`;

  const tierEmoji = {
    bronze: '🥉',
    silver: '🥈',
    gold: '🥇',
    platinum: '💎',
  }[currentTier];

  // Animations
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Medal halo pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 3000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Sparkle fade/scale
    Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(sparkleAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim, sparkleAnim]);

  const haloScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.06],
  });

  const sparkleScale = sparkleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1.2],
  });

  return (
    <LinearGradient
      colors={['#C18512', '#B17800', '#956000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, { paddingTop: Math.max(insets.top, 12) }]}
    >
      {/* Background glow effects */}
      <View style={styles.glowTop} />
      <View style={styles.glowBottomRight} />

      {/* Animated Sparkles */}
      <Animated.Text style={[styles.sparkle, { top: '18%', left: '12%', fontSize: 12, opacity: sparkleAnim, transform: [{ scale: sparkleScale }] }]}>✦</Animated.Text>
      <Animated.Text style={[styles.sparkle, { top: '22%', right: '25%', fontSize: 14, opacity: sparkleAnim, transform: [{ scale: sparkleScale }] }]}>✧</Animated.Text>
      <Animated.Text style={[styles.sparkle, { top: '60%', left: '20%', fontSize: 10, opacity: sparkleAnim, transform: [{ scale: sparkleScale }] }]}>✦</Animated.Text>

      {/* Top Header Navigation Row */}
      <Row align="center" justify="space-between" style={styles.topRow}>
        <Row align="center" gap="sm">
          <Pressable onPress={onBack} style={styles.headerBtn}>
            <Icon icon={ArrowLeft} size="sm" color={palette.white} />
          </Pressable>
          <ThemedText style={styles.headerTitle}>
            Loyalty status
          </ThemedText>
        </Row>
        <Pressable onPress={onShare} style={styles.headerBtn}>
          <Icon icon={Share2} size="sm" color={palette.white} />
        </Pressable>
      </Row>

      {/* Badge centerpiece */}
      <Stack align="center" gap="xs" style={styles.badgeSection}>
        <View style={styles.medalCircle}>
          <Animated.View style={[styles.haloOuter, { transform: [{ scale: haloScale }] }]} />
          <Animated.View style={[styles.haloInner, { transform: [{ scale: haloScale }] }]} />
          
          <LinearGradient
            colors={['#FFDF8B', '#F5B01B', '#C57E00']}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={styles.medalInner}
          >
            <ThemedText style={styles.medalEmoji}>{tierEmoji}</ThemedText>
          </LinearGradient>
          
          <View style={styles.ribbonBadge}>
            <ThemedText style={styles.ribbonText}>
              {currentTier.toUpperCase()} MEMBER
            </ThemedText>
          </View>
        </View>

        <ThemedText style={styles.userName}>
          {userName}
        </ThemedText>
        <ThemedText style={styles.memberSinceText}>
          Member since <ThemedText style={{ ...typography.captionStrong, color: palette.white }}>{memberSince}</ThemedText> · ID <ThemedText style={{ ...typography.captionStrong, color: palette.white }}>{memberId}</ThemedText>
        </ThemedText>
      </Stack>

      {/* Stats bar */}
      <View style={styles.statsBar}>
        <View style={styles.statColumn}>
          <ThemedText style={styles.statNumber}>{totalOrders}</ThemedText>
          <ThemedText style={styles.statLabel}>ORDERS</ThemedText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statColumn}>
          <ThemedText style={styles.statNumber}>{savedDisplay}</ThemedText>
          <ThemedText style={styles.statLabel}>SAVED</ThemedText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statColumn}>
          <ThemedText style={styles.statNumber}>{coinBoost}×</ThemedText>
          <ThemedText style={styles.statLabel}>COIN BOOST</ThemedText>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    position: 'relative',
    overflow: 'hidden',
    zIndex: 1,
  },
  glowTop: {
    position: 'absolute',
    top: -60,
    left: '50%',
    transform: [{ translateX: -140 }],
    width: 280,
    height: 280,
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderRadius: 140,
    opacity: 0.8,
  },
  glowBottomRight: {
    position: 'absolute',
    top: '60%',
    right: -40,
    width: 120,
    height: 120,
    backgroundColor: 'rgba(255,192,31,0.25)',
    borderRadius: 60,
  },
  sparkle: {
    position: 'absolute',
    color: 'rgba(255, 255, 255, 0.7)',
    zIndex: 1,
  },
  topRow: {
    width: '100%',
    marginBottom: 12,
    zIndex: 3,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.h2,
    color: palette.white,
    letterSpacing: -0.01,
  },
  badgeSection: {
    alignItems: 'center',
    marginBottom: 12,
    zIndex: 3,
  },
  medalCircle: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 0,
  },
  haloOuter: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    top: -20,
    left: -20,
  },
  haloInner: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    top: -10,
    left: -10,
  },
  medalInner: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#654200',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 28,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  medalEmoji: {
    fontSize: 54,
    textAlign: 'center',
    includeFontPadding: false,
    lineHeight: 64, // Keep it slightly larger than font size but tight enough to center
  },
  ribbonBadge: {
    position: 'absolute',
    bottom: -8,
    backgroundColor: '#001D2F', // very dark navy/black
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 14,
    elevation: 6,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    zIndex: 3,
  },
  ribbonText: {
    ...typography.labelStrong,
    fontSize: 10.5,
    color: '#F5B01B', // Exact gold from theme
  },
  userName: {
    ...typography.display,
    fontSize: 32,
    color: palette.white,
    marginTop: 18,
    letterSpacing: -0.02,
    textShadowColor: 'rgba(139,90,0,0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  memberSinceText: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32, // More gap for better alignment
    marginTop: 24,
    zIndex: 3,
  },
  statColumn: {
    alignItems: 'center',
    flex: 1, // Let columns grow equally
  },
  statNumber: {
    ...typography.display,
    fontSize: 24,
    color: palette.white,
    letterSpacing: -0.01,
  },
  statLabel: {
    ...typography.labelStrong,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 32, // Taller divider
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
});

/**
 * GroceryOrderHero
 *
 * Peak-end moment: animated amber checkmark, forest gradient hero,
 * order ID with clipboard copy, and optional first-timer ribbon.
 */
import { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type Props = {
  isFirstOrder?: boolean;
  orderId: string;
  deliveryType?: 'instant' | 'scheduled' | 'lateNight';
};

export function GroceryOrderHero({ isFirstOrder = false, orderId, deliveryType = 'instant' }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // Scale animation for the checkmark circle
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Confetti dots
  const confettiAnims = useRef(
    Array.from({ length: 30 }, () => ({
      y: new Animated.Value(-20),
      opacity: new Animated.Value(0) }))
  ).current;

  useEffect(() => {
    // Confetti drop
    const drops = confettiAnims.map((a) =>
      Animated.sequence([
        Animated.delay(Math.random() * 800 + 100),
        Animated.parallel([
          Animated.timing(a.opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(a.y, { toValue: 400, duration: 2500 + Math.random() * 1000, useNativeDriver: true }),
        ]),
        Animated.timing(a.opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ])
    );

    Animated.parallel([
      Animated.sequence([
        Animated.spring(scaleAnim, {
          toValue: 1,
          delay: 200,
          friction: 5,
          tension: 80,
          useNativeDriver: true }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 350,
          delay: 100,
          useNativeDriver: true }),
      ]),
      Animated.parallel(drops),
    ]).start();
  }, []);

  const confettiColors = [
    theme.colors.warning, theme.colors.surface, theme.colors.successBorder,
  ];
  const confettiPositions = [
    '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%',
    '15%', '25%', '35%', '45%', '55%', '65%', '75%', '85%', '95%',
    '5%', '38%', '62%', '82%', '22%', '12%', '48%', '72%', '92%', '28%', '52%', '68%'
  ] as any;

  const titleText = deliveryType === 'lateNight' ? 'Goodnight! 🌙' : (isFirstOrder ? 'Welcome aboard!' : 'Order confirmed!');
  const subText = deliveryType === 'lateNight' ? 'Your morning order is set' : deliveryType === 'scheduled' ? 'Slot booked' : 'We\'re packing it now';

  return (
    <LinearGradient
      colors={[theme.colors.primary, theme.colors.primaryHover, theme.colors.surfaceInverse]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={[styles.hero, { paddingTop: insets.top + 20 }]}
    >
      {/* Atmospheric glow orbs */}
      <View style={[styles.orb1, { backgroundColor: theme.colors.muteGlow }]} />
      <View style={[styles.orb2, { backgroundColor: theme.colors.accentGlow }]} />

      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {confettiAnims.map((a, i) => (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              width: i % 3 === 2 ? 6 : 8,
              height: i % 3 === 2 ? 6 : 8,
              borderRadius: 0,
              backgroundColor: confettiColors[i % confettiColors.length],
              left: confettiPositions[i % confettiPositions.length],
              top: 0,
              opacity: a.opacity,
              transform: [{ translateY: a.y }, { rotate: '45deg' }] }}
          />
        ))}
      </View>

      {/* Animated checkmark */}
      <Animated.View style={[styles.checkWrap, { transform: [{ scale: scaleAnim }] }]}>
        <View style={[styles.checkCircle, { backgroundColor: theme.colors.accent, shadowColor: theme.colors.primary }]}>
          <PulseRing />
          <Icon icon={Check} size={40} color={theme.colors.accentOn} strokeWidth={3} />
        </View>
      </Animated.View>

      {/* Title + subtitle */}
      <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
        <ThemedText variant="display" style={[styles.heroTitle, { color: theme.colors.textOnDark }]}>
          {titleText}
        </ThemedText>
        
        {isFirstOrder ? (
          <ThemedText style={[styles.heroSub, { color: theme.colors.textOverlaySecondary }]}>
            Your <ThemedText style={[styles.heroSubBold, { color: theme.colors.textOnDark }]}>first order</ThemedText> is confirmed · Order <ThemedText style={[styles.heroSubBold, { color: theme.colors.textOnDark }]}>{orderId}</ThemedText>
          </ThemedText>
        ) : (
          <ThemedText style={[styles.heroSub, { color: theme.colors.textOverlaySecondary }]}>
            {subText} · Order <ThemedText style={[styles.heroSubBold, { color: theme.colors.textOnDark }]}>{orderId}</ThemedText>
          </ThemedText>
        )}

        {/* First-time ribbon */}
        {isFirstOrder && (
          <View style={[styles.welcomeRibbon, { backgroundColor: theme.colors.warning }]}>
            <ThemedText variant="labelStrong" style={[styles.welcomeText, { color: theme.colors.textOnAccent }]}>
              🎉 WELCOME TO LOCALBITES · ₹100 CASHBACK APPLIED
            </ThemedText>
          </View>
        )}
      </Animated.View>
    </LinearGradient>
  );
}

function PulseRing() {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.5, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, [scale, opacity]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.pulseRing,
        { opacity, transform: [{ scale }], borderColor: theme.colors.textOverlayMuted },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    overflow: 'hidden' },
  orb1: {
    position: 'absolute',
    top: -60, right: -40,
    width: 200, height: 200,
    borderRadius: 100 },
  orb2: {
    position: 'absolute',
    bottom: -50, left: -40,
    width: 180, height: 180,
    borderRadius: 90 },
  checkWrap: {
    marginBottom: 18 },
  checkCircle: {
    width: 110, height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 12 },
  pulseRing: {
    borderRadius: 55,
    borderWidth: 5 },
  heroTitle: {
    letterSpacing: -0.5,
    marginBottom: 6,
    textAlign: 'center' },
  heroSub: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: spacing.lg },
  heroSubBold: {
    fontWeight: '700',
    fontSize: 14 },
  welcomeRibbon: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radii.hero,
    marginTop: spacing.lg },
  welcomeText: {
    letterSpacing: 0.8 } });

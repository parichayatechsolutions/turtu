import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Copy, RefreshCw, X } from '@/icons';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';
import { animation } from '@/theme';

type Props = {
  order: OrderConfirmed;
  onCopyOrderId: () => void;
};

export function OrderHero({ order, onCopyOrderId }: Props) {
  const theme = useTheme();

  // ── Animations ─────────────────────────────────────────────────────────────
  const checkScale = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(8)).current;
  const subOpacity = useRef(new Animated.Value(0)).current;
  const subY = useRef(new Animated.Value(8)).current;
  const chipOpacity = useRef(new Animated.Value(0)).current;
  const chipY = useRef(new Animated.Value(8)).current;
  const blob1Scale = useRef(new Animated.Value(1)).current;
  const blob2Scale = useRef(new Animated.Value(1)).current;

  // Confetti dots
  const confettiAnims = useRef(
    Array.from({ length: 8 }, () => ({
      y: new Animated.Value(-20),
      opacity: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    // Check circle spring pop
    Animated.spring(checkScale, {
      toValue: 1,
      tension: 40,
      friction: 5,
      useNativeDriver: true,
    }).start();

    // Staggered text fade-in
    const textIn = (opacity: Animated.Value, y: Animated.Value, delay: number) =>
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: animation.durations.slow, delay, useNativeDriver: true }),
        Animated.timing(y, { toValue: 0, duration: animation.durations.slow, delay, useNativeDriver: true }),
      ]);

    Animated.parallel([
      textIn(titleOpacity, titleY, 200),
      textIn(subOpacity, subY, 300),
      textIn(chipOpacity, chipY, 400),
    ]).start();

    // Blob float loops
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob1Scale, { toValue: 1.08, duration: 4000, useNativeDriver: true }),
        Animated.timing(blob1Scale, { toValue: 1, duration: 4000, useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(blob2Scale, { toValue: 1.1, duration: 5000, useNativeDriver: true }),
        Animated.timing(blob2Scale, { toValue: 1, duration: 5000, useNativeDriver: true }),
      ])
    ).start();

    // Confetti drop (only in confirmed/cashback/contactless states)
    const drops = confettiAnims.map((a, i) =>
      Animated.sequence([
        Animated.delay(i * 80 + 100),
        Animated.parallel([
          Animated.timing(a.opacity, { toValue: 1, duration: animation.durations.normal, useNativeDriver: true }),
          Animated.timing(a.y, { toValue: 160, duration: 2000, useNativeDriver: true }),
        ]),
        Animated.timing(a.opacity, { toValue: 0, duration: animation.durations.normal, useNativeDriver: true }),
      ])
    );
    Animated.parallel(drops).start();
  }, []);

  // ── Hero gradient colours per status ──────────────────────────────────────
  let gradientStart: string = theme.palette.forest;
  let gradientEnd: string = theme.palette.pine;
  if (order.status === 'waiting') {
    gradientStart = theme.palette.gold;
    gradientEnd = theme.palette.darkGold;
  } else if (order.status === 'rejected') {
    gradientStart = theme.palette.danger;
    gradientEnd = theme.palette.darkRed;
  }

  // ── Title / subtitle per status ───────────────────────────────────────────
  let title = 'Order placed!';
  let subtitle = `Thanks! ${order.restaurantName} is preparing your order.`;
  if (order.status === 'waiting') {
    title = 'Confirming your order...';
    subtitle = `We're waiting for ${order.restaurantName} to accept your order.`;
  } else if (order.status === 'scheduled') {
    title = 'Scheduled for tomorrow!';
    subtitle = `${order.restaurantName} will start preparing on time.`;
  } else if (order.status === 'rejected') {
    title = "We're\u00A0sorry";
    subtitle = 'Your order has been cancelled by the restaurant.';
  } else if (order.status === 'cashback') {
    subtitle = `Your first order on Turtu — and a little welcome gift inside.`;
  } else if (order.status === 'contactless') {
    subtitle = `Contactless delivery confirmed. Partner will leave at your door.`;
  }

  const confettiColors = [
    theme.palette.amber, '#FFFFFF', theme.palette.sage,
    theme.palette.amber, '#FFFFFF', theme.palette.sage,
    theme.palette.amber, '#FFFFFF',
  ];
  const confettiPositions = ['15%', '35%', '55%', '75%', '25%', '85%', '45%', '65%'] as any;

  return (
    <View>
      <LinearGradient
        colors={[gradientStart, gradientEnd]}
        style={styles.hero}
      >
        <Animated.View
          pointerEvents="none"
          style={[styles.blob, styles.blob1, { transform: [{ scale: blob1Scale }], backgroundColor: theme.palette.sage + '99' }]}
        />
        <Animated.View
          pointerEvents="none"
          style={[styles.blob, styles.blob2, { transform: [{ scale: blob2Scale }], backgroundColor: theme.palette.amber + '4D' }]}
        />

        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {confettiAnims.map((a, i) => (
            <Animated.View
              key={i}
              style={{
                position: 'absolute',
                width: i % 3 === 2 ? 6 : 8,
                height: i % 3 === 2 ? 6 : 8,
                borderRadius: 99,
                backgroundColor: confettiColors[i],
                left: confettiPositions[i],
                top: 0,
                opacity: a.opacity,
                transform: [{ translateY: a.y }],
              }}
            />
          ))}
        </View>

        <View style={styles.content}>
          <View style={styles.checkWrap}>
            <Animated.View
              style={[
                styles.checkCircle,
                { backgroundColor: theme.palette.white },
                { transform: [{ scale: checkScale }] },
              ]}
            >
              <PulseRing />

              {order.status === 'waiting' ? (
                <SpinnerIcon color={theme.palette.gold} />
              ) : order.status === 'rejected' ? (
                <XIcon color={theme.palette.danger} />
              ) : (
                <CheckmarkIcon color={theme.palette.forest} />
              )}
            </Animated.View>
          </View>

          <Animated.View style={{ opacity: titleOpacity, transform: [{ translateY: titleY }] }}>
            <ThemedText
              variant="h1"
              style={[styles.heroTitle, { color: theme.palette.white }]}
            >
              {title}
            </ThemedText>
          </Animated.View>

          <Animated.View style={{ opacity: subOpacity, transform: [{ translateY: subY }] }}>
            <ThemedText
              variant="small"
              style={[styles.heroSub, { color: 'rgba(255,255,255,0.85)' }]}
            >
              {subtitle}
            </ThemedText>
          </Animated.View>

          <Animated.View style={{ opacity: chipOpacity, transform: [{ translateY: chipY }] }}>
            <Pressable
              onPress={onCopyOrderId}
              style={({ pressed }) => [
                styles.orderIdChip,
                { borderColor: 'rgba(255,255,255,0.2)', backgroundColor: pressed ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.15)' },
              ]}
            >
              <Icon icon={Copy} size={11} color={theme.palette.white} strokeWidth={2.4} />
              <ThemedText variant="label" style={{ color: theme.palette.white, letterSpacing: 0.4 }}>
                Order ID · <ThemedText variant="label" style={{ color: theme.palette.white, fontWeight: '700' }}>{order.id}</ThemedText>
              </ThemedText>
            </Pressable>
          </Animated.View>
        </View>
      </LinearGradient>
    </View>
  );
}

// ── Small sub-components ──────────────────────────────────────────────────────

function CheckmarkIcon({ color }: { color: string }) {
  return (
    <View style={styles.svgWrap}>
      <View style={[styles.checkV, { borderColor: color }]} />
    </View>
  );
}

function XIcon({ color }: { color: string }) {
  return (
    <View style={styles.svgWrap}>
      <View style={[styles.xLine1, { backgroundColor: color }]} />
      <View style={[styles.xLine2, { backgroundColor: color }]} />
    </View>
  );
}

function SpinnerIcon({ color }: { color: string }) {
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 1000, useNativeDriver: true })
    ).start();
  }, []);
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return (
    <Animated.View style={[styles.spinner, { borderTopColor: color, transform: [{ rotate }] }]} />
  );
}

function PulseRing() {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.5, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.pulseRing,
        { opacity, transform: [{ scale }] },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: spacing['14'],  // 56px — space for status bar
    paddingBottom: spacing['10'],
    paddingHorizontal: spacing['6'],
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.4,
  },
  blob1: {
    width: 240, height: 240,
    top: -60, right: -40,
  },
  blob2: {
    width: 180, height: 180,
    bottom: -40, left: -30,
  },
  content: {
    position: 'relative',
    zIndex: 5,
    alignItems: 'center',
  },
  checkWrap: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  checkCircle: {
    width: 110, height: 110,
    borderRadius: 55,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#008D67',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 12,
  },
  pulseRing: {
    borderRadius: 55,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  svgWrap: {
    width: 56, height: 56,
    alignItems: 'center', justifyContent: 'center',
  },
  // Checkmark using bordered View
  checkV: {
    width: 28, height: 16,
    borderLeftWidth: 5,
    borderBottomWidth: 5,
    borderRadius: 2,
    transform: [{ rotate: '-45deg' }, { translateY: -4 }],
  },
  // X icon
  xLine1: {
    position: 'absolute',
    width: 5, height: 32,
    borderRadius: 3,
    transform: [{ rotate: '45deg' }],
  },
  xLine2: {
    position: 'absolute',
    width: 5, height: 32,
    borderRadius: 3,
    transform: [{ rotate: '-45deg' }],
  },
  spinner: {
    width: 46, height: 46,
    borderRadius: 23,
    borderWidth: 5,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  heroTitle: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: spacing.xs,
    lineHeight: 34,
  },
  heroSub: {
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing['4'],
  },
  orderIdChip: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
});

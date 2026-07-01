import { useEffect, useRef } from 'react';
import { animation } from '@/theme/animations';
import { Animated, StyleSheet, View } from 'react-native';
import { useTheme, spacing, radii, hairline1 } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Clock } from '@/icons';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

type Props = {
  order: OrderConfirmed;
  animDelay?: number;
};

export function EtaCard({ order, animDelay = 500 }: Props) {
  const theme = useTheme();

  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardY = useRef(new Animated.Value(20)).current;
  const dotOpacity = useRef(new Animated.Value(1)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  // Typing dot refs
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Card entrance
    Animated.parallel([
      Animated.timing(cardOpacity, { toValue: 1, duration: animation.durations.slow, delay: animDelay, useNativeDriver: true }),
      Animated.timing(cardY, { toValue: 0, duration: animation.durations.slow, delay: animDelay, useNativeDriver: true }),
    ]).start();

    // Status dot pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotOpacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
        Animated.timing(dotOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();

    // Icon pulse glow
    Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, { toValue: 1.15, duration: animation.buttonSuccess, useNativeDriver: true }),
        Animated.timing(iconPulse, { toValue: 1, duration: animation.buttonSuccess, useNativeDriver: true }),
      ])
    ).start();

    // Typing dots bounce
    const makeBounce = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, { toValue: -3, duration: animation.durations.normal, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: animation.durations.normal, useNativeDriver: true }),
          Animated.delay(600),
        ])
      );
    makeBounce(dot1, 0).start();
    makeBounce(dot2, 200).start();
    makeBounce(dot3, 400).start();
  }, []);

  // ── ETA display values per status ─────────────────────────────────────────
  let etaLabel = 'Arriving in';
  let etaValue = order.etaMinutes ? `${order.etaMinutes} min` : '–';
  let etaSub = order.etaTime ? `By ${order.etaTime}` : '';
  let statusText = 'Restaurant is preparing your order';
  let showTypingDots = true;

  if (order.status === 'waiting') {
    etaLabel = 'Estimated';
    etaValue = '–';
    etaSub = 'ETA available after confirmation';
    statusText = 'Waiting for restaurant';
  } else if (order.status === 'scheduled') {
    etaLabel = 'Scheduled for';
    etaValue = 'Tomorrow';
    etaSub = order.scheduledSlot ?? '';
    statusText = 'Order will be prepared on time';
    showTypingDots = false;
  } else if (order.status === 'rejected') {
    etaLabel = 'Status';
    etaValue = 'Cancelled';
    etaSub = 'Refund initiated';
    statusText = 'Refund processing — 5 to 7 business days';
    showTypingDots = false;
  } else if (order.status === 'slow') {
    etaSub = 'Slightly delayed';
    statusText = 'Restaurant is taking longer than usual';
  }

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          ...theme.shadows.cardMd,
          opacity: cardOpacity,
          transform: [{ translateY: cardY }],
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[styles.glowSpot, { backgroundColor: theme.palette.forest + '0F' }]}
      />

      <Row align="center" gap="md" style={{ marginBottom: spacing.md, zIndex: 2 }}>
        <View style={[styles.iconBox, { backgroundColor: theme.colors.successSurface }]}>
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              styles.iconGlow,
              { backgroundColor: theme.palette.forest, transform: [{ scale: iconPulse }] },
            ]}
          />
          <Icon icon={Clock} size="md" color="primary" strokeWidth={2.2} />
        </View>

        <View style={{ flex: 1 }}>
          <ThemedText variant="label" color="textSecondary" style={styles.etaLabel}>
            {etaLabel.toUpperCase()}
          </ThemedText>
          <ThemedText variant="h1" style={styles.etaValue}>
            {etaValue}
          </ThemedText>
          {etaSub ? (
            <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2 }}>
              {etaSub}
            </ThemedText>
          ) : null}
        </View>
      </Row>

      <Row
        align="center"
        gap="sm"
        style={[styles.statusPill, { backgroundColor: theme.colors.background }]}
      >
        <Animated.View
          style={[styles.statusDot, { backgroundColor: theme.colors.primary, opacity: dotOpacity }]}
        />
        <ThemedText variant="smallStrong" style={{ flex: 1 }}>
          {statusText}
        </ThemedText>
        {showTypingDots && (
          <Row gap="xs" align="center">
            {[dot1, dot2, dot3].map((d, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.typingDot,
                  { backgroundColor: theme.colors.textSecondary, transform: [{ translateY: d }] },
                ]}
              />
            ))}
          </Row>
        )}
      </Row>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.hero,
    padding: spacing.lg,
    marginTop: spacing.lg,
    borderWidth: hairline1,
    overflow: 'hidden',
  },
  glowSpot: {
    position: 'absolute',
    top: 0, right: 0,
    width: 120, height: 120,
    borderRadius: 60,
  },
  iconBox: {
    width: 48, height: 48,
    borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  iconGlow: {
    opacity: 0.18,
    borderRadius: radii.card,
  },
  etaLabel: {
    letterSpacing: 1,
    marginBottom: 2,
  },
  etaValue: {
    fontSize: 24,
    lineHeight: 28,
  },
  statusPill: {
    borderRadius: radii.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  statusDot: {
    width: 8, height: 8,
    borderRadius: 4,
    flexShrink: 0,
  },
  typingDot: {
    width: 4, height: 4,
    borderRadius: 2,
  },
});

import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Zap, Check, XCircle } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface HeroProps {
  phase: GroceryTrackingPhase;
  etaString?: string;
  orderId: string;
}

export function GroceryTrackingHero({ phase, etaString, orderId }: HeroProps) {
  const theme = useTheme();
  const isDelivered = phase === 'delivered';
  const isCancelled = phase === 'cancelled';

  return (
    <LinearGradient
      colors={isCancelled ? [theme.colors.danger, theme.palette.darkRed] : [theme.colors.primary, theme.colors.primaryHover]}
      style={styles.container}
    >
      {/* Decorative glows */}
      {!isCancelled && (
        <>
          <View style={[styles.glowTopRight, { backgroundColor: theme.colors.muteGlow }]} />
          <View style={[styles.glowBottomLeft, { backgroundColor: theme.colors.accentGlow }]} />
        </>
      )}

      {isDelivered ? (
        <View style={styles.deliveredContent}>
          <View style={[styles.checkCircle, { backgroundColor: theme.colors.accent }]}>
            <Icon icon={Check} size="lg" color={theme.colors.accentOn} strokeWidth={3.5} />
          </View>
          <ThemedText style={[styles.deliveredTitle, { color: theme.colors.textOnDark }]}>Delivered!</ThemedText>
          <ThemedText style={[styles.deliveredSub, { color: theme.colors.textOverlaySecondary }]}>
            Enjoy your groceries · <ThemedText style={{ fontWeight: '700', color: theme.colors.textOnDark }}>Order {orderId}</ThemedText>
          </ThemedText>
        </View>
      ) : (
        <Row align="center" gap="lg" style={{ zIndex: 2 }}>
          <View style={[styles.boltCard, { backgroundColor: isCancelled ? theme.palette.white : theme.colors.accent, shadowColor: theme.colors.backdrop }]}>
            <PulseRing ringColor={isCancelled ? 'rgba(255,255,255,0.35)' : undefined} />
            <Icon icon={isCancelled ? XCircle : Zap} size="lg" color={isCancelled ? theme.colors.danger : theme.colors.accentOn} fill={isCancelled ? 'none' : theme.colors.accentOn} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText style={[styles.label, { color: theme.colors.textOverlaySecondary }]}>{isCancelled ? 'CANCELLED' : 'ARRIVING IN'}</ThemedText>
            <ThemedText style={[styles.value, { color: theme.colors.textOnDark }]}>{isCancelled ? 'Order cancelled' : (etaString || '18–22 min')}</ThemedText>
            <ThemedText style={[styles.sub, { color: theme.colors.textOverlaySecondary }]}>
              {isCancelled ? 'Refund initiated · ETA 2-3 business days' : (
                <>to <ThemedText style={{ fontWeight: '700', color: theme.colors.textOnDark }}>Koramangala 1st Block</ThemedText> · Cold-chain enabled</>
              )}
            </ThemedText>
          </View>
        </Row>
      )}
    </LinearGradient>
  );
}

function PulseRing({ ringColor }: { ringColor?: string }) {
  const theme = useTheme();
  const scale = React.useRef(new Animated.Value(1)).current;
  const opacity = React.useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.4, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, [scale, opacity]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          borderRadius: 22,
          borderWidth: 2,
          borderColor: ringColor || 'rgba(255,192,31,0.35)',
          opacity,
          transform: [{ scale }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 22,
    paddingHorizontal: 18,
    paddingBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  glowTopRight: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  boltCard: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  label: {
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 4,
  },
  value: {
    fontFamily: 'Fraunces',
    fontSize: 28,
    fontWeight: '500',
    lineHeight: 30,
    letterSpacing: -0.2,
  },
  sub: {
    fontSize: 12,
    marginTop: 4,
  },
  deliveredContent: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
    zIndex: 2,
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 28,
    elevation: 12,
  },
  deliveredTitle: {
    fontFamily: 'Fraunces',
    fontSize: 26,
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  deliveredSub: {
    fontSize: 12,
  }
});

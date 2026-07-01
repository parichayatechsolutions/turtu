import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Copy, Check } from '@/icons';
import * as Clipboard from 'expo-clipboard';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  orderId: string;
  totalStores: number;
  rejectedCount: number;
  deliveredCount?: number;
  awaitingCount: number;
  isCOD?: boolean;
};

const ConfettiPiece = ({ color, delay }: { color: string; delay: number }) => {
  const translateY = useRef(new Animated.Value(-20)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;
  const left = Math.random() * 100;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 400, duration: 1800, useNativeDriver: true }),
        Animated.timing(rotate, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.sequence([
          Animated.delay(1400),
          Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
        ]),
      ]),
    ]).start();
  }, [delay, opacity, rotate, scale, translateY]);

  const rotation = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  return (
    <Animated.View
      style={[
        styles.confetti,
        {
          backgroundColor: color,
          left: `${left}%`,
          top: '20%',
          opacity,
          transform: [
            { translateY },
            { rotate: rotation },
            { scale },
          ],
        },
      ]}
    />
  );
};

export function OrderConfirmedHero({ orderId, totalStores, awaitingCount, rejectedCount, deliveredCount, isCOD }: Props) {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  const checkScale = useRef(new Animated.Value(0)).current;
  
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(8)).current;
  
  const subOpacity = useRef(new Animated.Value(0)).current;
  const subTranslateY = useRef(new Animated.Value(8)).current;
  
  const pillOpacity = useRef(new Animated.Value(0)).current;
  const pillTranslateY = useRef(new Animated.Value(8)).current;

  const ring1Anim = useRef(new Animated.Value(0)).current;
  const ring2Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Checkmark scale
    Animated.sequence([
      Animated.delay(200),
      Animated.spring(checkScale, {
        toValue: 1,
        tension: 80,
        friction: 6,
        useNativeDriver: true,
      })
    ]).start();

    // Staggered text fade-ups
    const fadeUp = (op: Animated.Value, tr: Animated.Value, delay: number) => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(op, { toValue: 1, duration: 500, useNativeDriver: true }),
          Animated.timing(tr, { toValue: 0, duration: 500, useNativeDriver: true }),
        ])
      ]).start();
    };

    fadeUp(titleOpacity, titleTranslateY, 500);
    fadeUp(subOpacity, subTranslateY, 700);
    fadeUp(pillOpacity, pillTranslateY, 900);

    // Infinite expanding rings
    const startRing = (val: Animated.Value, delay: number) => {
      setTimeout(() => {
        Animated.loop(
          Animated.timing(val, {
            toValue: 1,
            duration: 1400,
            useNativeDriver: true,
          })
        ).start();
      }, delay);
    };

    startRing(ring1Anim, 700);
    startRing(ring2Anim, 1400);
  }, [checkScale, titleOpacity, titleTranslateY, subOpacity, subTranslateY, pillOpacity, pillTranslateY, ring1Anim, ring2Anim]);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colors = [theme.colors.warning, '#DE980D', '#FFFFFF', '#92CAAF', '#DEF3DF'];
  const confettiList = Array.from({ length: 28 }).map((_, i) => ({
    id: i,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 600,
  }));

  const renderSubtext = () => {
    if (rejectedCount > 0) {
      if (rejectedCount < totalStores) {
        return (
          <ThemedText style={styles.subtext}>
            <ThemedText style={styles.subtextStrong}>{totalStores - rejectedCount} of {totalStores} stores</ThemedText> proceeding · {isCOD ? `${rejectedCount} rejected (no charge)` : `${rejectedCount} rejected with refund`}
          </ThemedText>
        );
      }
      return (
        <ThemedText style={styles.subtext}>
          <ThemedText style={styles.subtextStrong}>All {totalStores} stores rejected</ThemedText> · {isCOD ? 'No amount charged' : 'Full refund initiated'}
        </ThemedText>
      );
    }
    if (deliveredCount === totalStores && totalStores > 0) {
      return (
        <ThemedText style={styles.subtext}>
          <ThemedText style={styles.subtextStrong}>All {totalStores} stores delivered</ThemedText> · Hope you enjoyed!
        </ThemedText>
      );
    }
    if (awaitingCount === 0 && totalStores > 0) {
      return (
        <ThemedText style={styles.subtext}>
          <ThemedText style={styles.subtextStrong}>All {totalStores} stores accepted</ThemedText> · Preparing your order
        </ThemedText>
      );
    }
    return (
      <ThemedText style={styles.subtext}>
        <ThemedText style={styles.subtextStrong}>{totalStores} stores</ThemedText> notified · Each store has 5 min to confirm
      </ThemedText>
    );
  };

  const getRingStyle = (val: Animated.Value) => ({
    transform: [{ scale: val.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] }) }],
    opacity: val.interpolate({ inputRange: [0, 1], outputRange: [0.7, 0] })
  });

  return (
    <LinearGradient colors={['#008D67', '#306B30', '#001D2F']} style={styles.container}>
      <View style={styles.glow1} />
      <View style={styles.glow2} />

      {confettiList.map((c) => (
        <ConfettiPiece key={c.id} color={c.color} delay={c.delay} />
      ))}

      <View style={styles.checkWrap}>
        <Animated.View style={[styles.checkRing, { borderColor: 'rgba(255,192,31,0.5)' }, getRingStyle(ring1Anim)]} />
        <Animated.View style={[styles.checkRing, { borderColor: 'rgba(255,192,31,0.5)' }, getRingStyle(ring2Anim)]} />
        <Animated.View style={[styles.checkCircle, { backgroundColor: theme.colors.warning, transform: [{ scale: checkScale }] }]}>
          <Icon icon={Check} size={32} color={theme.colors.background} strokeWidth={3} />
        </Animated.View>
      </View>

      <Animated.View style={{ opacity: titleOpacity, transform: [{ translateY: titleTranslateY }], alignItems: 'center' }}>
        <ThemedText variant="h1" style={styles.title}>Order placed!</ThemedText>
      </Animated.View>

      <Animated.View style={{ opacity: subOpacity, transform: [{ translateY: subTranslateY }], alignItems: 'center', width: '100%' }}>
        {renderSubtext()}
      </Animated.View>

      <Animated.View style={{ opacity: pillOpacity, transform: [{ translateY: pillTranslateY }], alignItems: 'center' }}>
        <View style={styles.pillWrap}>
          <ThemedText style={styles.pillText} onPress={handleCopy}>
            <Icon icon={copied ? Check : Copy} size={14} color={theme.colors.warning} style={{ marginRight: 6 }} /> #{orderId}
          </ThemedText>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 70,
    paddingBottom: 32,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    overflow: 'hidden',
  },
  glow1: {
    position: 'absolute',
    top: -60, right: -40,
    width: 200, height: 200,
    backgroundColor: 'rgba(146,202,175,0.4)',
    borderRadius: 100,
  },
  glow2: {
    position: 'absolute',
    bottom: -50, left: -40,
    width: 180, height: 180,
    backgroundColor: 'rgba(255,192,31,0.3)',
    borderRadius: 90,
  },
  confetti: {
    position: 'absolute',
    width: 8, height: 8,
    borderRadius: 2,
  },
  checkWrap: {
    position: 'relative',
    marginBottom: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    width: 80, height: 80,
  },
  checkCircle: {
    width: 80, height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    position: 'absolute',
  },
  checkRing: {
    position: 'absolute',
    inset: -4,
    borderWidth: 3,
    borderRadius: 50,
  },
  title: {
    color: 'white',
    fontSize: 28,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subtext: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  subtextStrong: {
    color: 'white',
    fontWeight: '600',
  },
  pillWrap: {
    backgroundColor: 'rgba(0,29,47,0.45)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  pillText: {
    color: '#FFC01F',
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: '700',
  },
});

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/themed/themed-text';
import { Icon, MapPin, Bell } from '@/icons';
import { useTheme, palette } from '@/theme';

/** Shown when the rider is online and waiting for a job to come in. */
export function WaitingZone() {
  const theme = useTheme();
  const router = useRouter();

  // Three pulsing radar rings — staggered by 0.8s each
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, { toValue: 1, duration: 1600, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]),
      ).start();

    pulse(ring1, 0);
    pulse(ring2, 800);
    pulse(ring3, 1600);

    return () => {
      ring1.stopAnimation();
      ring2.stopAnimation();
      ring3.stopAnimation();
    };
  }, [ring1, ring2, ring3]);

  const ringStyle = (anim: Animated.Value) => ({
    opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.8, 0.3, 0] }),
    transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.35, 1] }) }],
  });

  return (
    <View style={styles.container}>
      {/* Radar animation */}
      <View style={styles.radar}>
        <Animated.View style={[styles.radarRing, { borderColor: palette.sage }, ringStyle(ring1)]} />
        <Animated.View style={[styles.radarRing, { borderColor: palette.sage }, ringStyle(ring2)]} />
        <Animated.View style={[styles.radarRing, { borderColor: palette.sage }, ringStyle(ring3)]} />
        <View style={[styles.radarCore, { backgroundColor: palette.forest }]}>
          <Icon icon={MapPin} size="md" color="textOnDark" strokeWidth={1.75} />
        </View>
      </View>

      <Text variant="h2" color="text" style={styles.title}>
        Looking for jobs near you
      </Text>
      <Text variant="small" color="textSecondary" style={styles.sub}>
        You're online and at the top of the queue. We'll ping you the moment a job comes in.
      </Text>

      {/* Simulator Button */}
      <TouchableOpacity
        style={[styles.simulateBtn, { backgroundColor: theme.colors.surface }]}
        onPress={() => router.push('/deliveries/incoming-ping')}
        activeOpacity={0.8}
      >
        <Icon icon={Bell} size={16} color="warning" strokeWidth={2} />
        <Text variant="smallStrong" style={styles.simulateBtnText}>Simulate Dispatch Offer</Text>
      </TouchableOpacity>

      {/* Tip strip */}
      <View style={[styles.tipStrip, { backgroundColor: palette.frost }]}>
        <Text style={styles.tipEmoji}>💡</Text>
        <Text variant="caption" style={[styles.tipText, { color: palette.pine }]}>
          <Text variant="bodySmallStrong">Tip: </Text>
          Evening (5–10 PM) is peak — stay near restaurants in Koramangala for faster pings.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 20 },
  radar: { width: 120, height: 120, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  radarRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
  },
  radarCore: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  sub: { textAlign: 'center', maxWidth: 300, marginBottom: 14 },
  simulateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: palette.mist,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 16,
  },
  simulateBtnText: {
    color: palette.midnight,
  },
  tipStrip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    width: '100%',
  },
  tipEmoji: { fontSize: 14, marginTop: 1 },
  tipText: { flex: 1 },
});


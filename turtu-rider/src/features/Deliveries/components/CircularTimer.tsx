import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { palette } from '@/theme';

const RING_CIRCUMFERENCE = 2 * Math.PI * 28; // ~175.9
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CircularTimerProps {
  timeLeft: number;
  timerAnim: Animated.Value;
}

export function CircularTimer({ timeLeft, timerAnim }: CircularTimerProps) {
  const strokeDashoffset = timerAnim.interpolate({
    inputRange: [0, 15],
    outputRange: [RING_CIRCUMFERENCE, 0],
  });

  const strokeColor = timerAnim.interpolate({
    inputRange: [0, 5, 5.01, 15],
    outputRange: [palette.danger, palette.danger, palette.amber, palette.amber],
  });

  return (
    <View style={styles.ringContainer}>
      <Svg width={64} height={64} style={styles.ringSvg}>
        <Circle
          cx={32}
          cy={32}
          r={28}
          stroke={palette.whiteOverlayBorder}
          strokeWidth={5}
          fill="none"
        />
        <AnimatedCircle
          cx={32}
          cy={32}
          r={28}
          stroke={strokeColor}
          strokeWidth={5}
          fill="none"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation={-90}
          origin="32, 32"
        />
      </Svg>
      <View style={styles.ringTextContainer}>
        <Text variant="h2" style={[styles.ringText, timeLeft <= 5 && { color: palette.danger }]}>
          {timeLeft}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ringContainer: {
    width: 64,
    height: 64,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringSvg: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  ringTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    color: palette.white,
    fontSize: 20,
  },
});

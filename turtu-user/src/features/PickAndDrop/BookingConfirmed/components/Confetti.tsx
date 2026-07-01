import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { palette } from '@/theme/colors';

const CONFETTI_COUNT = 28;
const CONFETTI_COLORS = [
  palette.amber,
  palette.gold,
  palette.paper,
  palette.sage,
  palette.frost,
];

interface ConfettiPieceProps {
  delay: number;
  color: string;
  size: number;
  startX: number;
  startY: number;
  isCircle: boolean;
}

const ConfettiPiece: React.FC<ConfettiPieceProps> = ({
  delay,
  color,
  size,
  startX,
  startY,
  isCircle,
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(1, {
        duration: 1800,
        easing: Easing.out(Easing.ease),
      })
    );
  }, [delay, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    // 0% -> opacity 0, y: -20, rotate 0, scale 0
    // 20% -> opacity 1, y: 40, rotate 120, scale 1
    // 100% -> opacity 0, y: 400, rotate 720, scale 0.8
    const p = progress.value;

    let opacity = 0;
    if (p > 0 && p <= 0.2) {
      opacity = p / 0.2;
    } else if (p > 0.2 && p <= 1) {
      opacity = 1 - (p - 0.2) / 0.8;
    }

    let translateY = -20;
    if (p <= 0.2) {
      translateY = -20 + (p / 0.2) * 60; // -20 to 40
    } else {
      translateY = 40 + ((p - 0.2) / 0.8) * 360; // 40 to 400
    }

    const rotate = p * 720;

    let scale = 0;
    if (p <= 0.2) {
      scale = p / 0.2;
    } else {
      scale = 1 - ((p - 0.2) / 0.8) * 0.2; // 1 to 0.8
    }

    return {
      opacity,
      transform: [
        { translateY },
        { rotateZ: `${rotate}deg` },
        { scale },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: `${startX}%`,
          top: `${startY}%`,
          width: size,
          height: size,
          backgroundColor: color,
          borderRadius: isCircle ? size / 2 : 2,
        },
        animatedStyle,
      ]}
    />
  );
};

export const Confetti = () => {
  const pieces = useMemo(() => {
    return Array.from({ length: CONFETTI_COUNT }).map((_, i) => ({
      id: i,
      delay: Math.random() * 600,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: 4 + Math.random() * 8,
      startX: Math.random() * 100,
      startY: Math.random() * 30,
      isCircle: Math.random() > 0.5,
    }));
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </View>
  );
};

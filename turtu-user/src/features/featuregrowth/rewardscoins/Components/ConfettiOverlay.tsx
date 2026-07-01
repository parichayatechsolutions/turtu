import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useConfettiAnimation } from '@/theme';

const CONFETTI_COLORS = [
  '#FFC01F',
  '#DE980D',
  '#008D67',
  '#92CAAF',
  '#FFFFFF',
  '#001D2F',
];

interface PieceProps {
  color: string;
  delay: number;
  left: number;
  size: number;
  isCircle: boolean;
}

function ConfettiPiece({ color, delay, left, size, isCircle }: PieceProps) {
  const style = useConfettiAnimation(delay);

  return (
    <Animated.View
      style={[
        style,
        {
          position: 'absolute',
          left: `${left}%`,
          width: size,
          height: size,
          backgroundColor: color,
          borderRadius: isCircle ? size / 2 : 1,
        },
      ]}
    />
  );
}

export function ConfettiOverlay() {
  const pieces = React.useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => {
      const left = 10 + Math.random() * 80;
      const delay = Math.random() * 400;
      const color =
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const size = 6 + Math.random() * 6;
      const isCircle = Math.random() > 0.5;
      return { id: i, left, delay, color, size, isCircle };
    });
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </View>
  );
}

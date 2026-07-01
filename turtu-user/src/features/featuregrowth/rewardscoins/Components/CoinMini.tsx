import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

interface CoinMiniProps {
  size?: number;
}

export function GoldCoinMini({ size = 14 }: CoinMiniProps) {
  const theme = useTheme();
  const fontSize = Math.round(size * 0.65);
  const lineHeight = Math.round(size * 0.72);

  return (
    <View
      style={[
        styles.circle,
        {
          backgroundColor: theme.palette.amber,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.text,
          {
            color: theme.palette.midnight,
            fontSize,
            lineHeight,
          },
        ]}
      >
        ₵
      </ThemedText>
    </View>
  );
}

export function DarkCoinMini({ size = 14 }: CoinMiniProps) {
  const theme = useTheme();
  const fontSize = Math.round(size * 0.65);
  const lineHeight = Math.round(size * 0.72);

  return (
    <View
      style={[
        styles.circle,
        {
          backgroundColor: theme.palette.midnight,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.text,
          {
            color: theme.palette.amber,
            fontSize,
            lineHeight,
          },
        ]}
      >
        ₵
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Fraunces_700Bold',
    fontWeight: '700',
  },
});

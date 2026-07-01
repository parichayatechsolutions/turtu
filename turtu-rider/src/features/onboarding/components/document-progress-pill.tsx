import { View, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type DocumentProgressPillProps = {
  current: number;
  total: number;
};

export function DocumentProgressPill({ current, total }: DocumentProgressPillProps) {
  const theme = useTheme();
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: total > 0 ? current / total : 0,
      duration: 500,
      useNativeDriver: false, // Cannot animate width with native driver
    }).start();
  }, [current, total]);

  const widthStyle = {
    width: widthAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    }),
  };

  return (
    <View style={[styles.pill, { borderColor: theme.colors.border, backgroundColor: 'white' }]}>
      <View style={[styles.barBg, { backgroundColor: theme.colors.surfaceMuted }]}>
        <Animated.View style={[styles.barFill, widthStyle, { backgroundColor: theme.palette.forest }]} />
      </View>
      <ThemedText style={[styles.txt, { color: theme.colors.text }]}>
        {current} of {total}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 16,
    marginBottom: 14,
  },
  barBg: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
  txt: {
    fontSize: 11.5,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});

import { useEffect, useRef } from 'react';
import { animation } from '@/theme/animations';
import { View, StyleSheet, Animated } from 'react-native';
import { Card, Stack } from '@/components/layout';
import { useTheme, radii, spacing } from '@/theme';

export function RestaurantListSkeleton() {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: animation.buttonSuccess, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: animation.buttonSuccess, useNativeDriver: true }),
      ])
    ).start();
  }, [opacity]);

  return (
    <Stack gap="md">
      {[1, 2, 3, 4, 5].map((i) => (
        <Card key={i} padding="none" style={{ overflow: 'hidden' }}>
          <Animated.View style={[styles.imageSkeleton, { backgroundColor: theme.colors.surfaceMuted, opacity }]} />
          <View style={{ padding: theme.spacing.md }}>
            <Animated.View style={[styles.textLine, { width: '65%', backgroundColor: theme.colors.surfaceMuted, opacity }]} />
            <Animated.View style={[styles.textLine, { width: '50%', backgroundColor: theme.colors.surfaceMuted, opacity }]} />
            <Animated.View style={[styles.textLine, { width: '80%', marginTop: theme.spacing.md, backgroundColor: theme.colors.surfaceMuted, opacity }]} />
          </View>
        </Card>
      ))}
    </Stack>
  );
}

const styles = StyleSheet.create({
  imageSkeleton: {
    height: 156,
  },
  textLine: {
    height: 14,
    borderRadius: radii.sm,
    marginBottom: spacing.sm,
  },
});

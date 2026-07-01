import { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Card, Stack, Row } from '@/components/layout';
import { useTheme } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function SkeletonBlock({ style }: { style: any }) {
  const theme = useTheme();
  const translateX = useSharedValue(-SCREEN_WIDTH);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(SCREEN_WIDTH, { duration: 1200, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const isDark = theme.mode === 'dark';
  const baseColor = isDark ? theme.colors.surfaceMuted : theme.colors.border;
  const shimmerColor = isDark ? '#3A3F45' : theme.palette.white;

  return (
    <View style={[style, { backgroundColor: baseColor, overflow: 'hidden' }]}>
      <Animated.View style={[StyleSheet.absoluteFill, { width: SCREEN_WIDTH }, animatedStyle]}>
        <LinearGradient
          colors={[baseColor, shimmerColor, baseColor]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
}

export function NotificationsShimmer() {
  const theme = useTheme();

  return (
    <Stack gap="lg" style={{ padding: theme.spacing.lg }}>
      <Row justify="space-between" align="center" style={{ marginBottom: theme.spacing.xs }}>
        <SkeletonBlock style={[styles.textLine, { width: 80, height: 12 }]} />
      </Row>

      {[1, 2, 3, 4].map((i) => (
        <Card key={i} padding="md" style={styles.card}>
          <Row gap="md" align="flex-start">
            {/* Icon skeleton */}
            <SkeletonBlock style={styles.iconSkeleton} />

            {/* Info skeleton */}
            <Stack gap="xs" style={{ flex: 1 }}>
              <Row justify="space-between" align="center">
                <SkeletonBlock style={[styles.textLine, { width: '50%', height: 16 }]} />
                <SkeletonBlock style={[styles.textLine, { width: 30, height: 12 }]} />
              </Row>
              <SkeletonBlock style={[styles.textLine, { width: '90%', height: 12 }]} />
              <SkeletonBlock style={[styles.textLine, { width: '75%', height: 12 }]} />

              {/* CTA row for some cards */}
              {i % 2 === 1 && (
                <Row gap="sm" style={{ marginTop: theme.spacing.sm }}>
                  <SkeletonBlock style={styles.ctaButton} />
                  <SkeletonBlock style={[styles.ctaButton, { width: 70 }]} />
                </Row>
              )}
            </Stack>
          </Row>
        </Card>
      ))}
    </Stack>
  );
}

export function NotificationCardShimmer() {
  const theme = useTheme();
  return (
    <View style={[styles.cardShimmer, { backgroundColor: theme.colors.surface }]}>
      <Row gap="md" align="flex-start">
        {/* Icon skeleton */}
        <SkeletonBlock style={styles.iconSkeleton} />

        {/* Info skeleton */}
        <Stack gap="xs" style={{ flex: 1 }}>
          <Row justify="space-between" align="center">
            <SkeletonBlock style={[styles.textLine, { width: '50%', height: 14 }]} />
            <SkeletonBlock style={[styles.textLine, { width: 30, height: 10 }]} />
          </Row>
          <SkeletonBlock style={[styles.textLine, { width: '90%', height: 10 }]} />
          <SkeletonBlock style={[styles.textLine, { width: '75%', height: 10 }]} />
        </Stack>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  cardShimmer: {
    marginHorizontal: 16,
    marginBottom: 6,
    borderRadius: 14,
    padding: 12,
  },
  iconSkeleton: {
    width: 38,
    height: 38,
    borderRadius: 11,
  },
  textLine: {
    borderRadius: 4,
  },
  ctaButton: {
    width: 90,
    height: 28,
    borderRadius: 6,
  },
});

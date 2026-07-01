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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Stack, Row } from '@/components/layout';
import { useTheme, radii, spacing } from '@/theme';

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

export function RestaurantListSkeleton() {
  const theme = useTheme();

  return (
    <Stack gap="md">
      {[1, 2, 3, 4, 5].map((i) => (
        <Card key={i} padding="none" style={{ overflow: 'hidden' }}>
          <SkeletonBlock style={listStyles.imageSkeleton} />
          <View style={{ padding: theme.spacing.md }}>
            <SkeletonBlock style={[listStyles.textLine, { width: '65%' }]} />
            <SkeletonBlock style={[listStyles.textLine, { width: '50%' }]} />
            <SkeletonBlock style={[listStyles.textLine, { width: '80%', marginTop: theme.spacing.md }]} />
          </View>
        </Card>
      ))}
    </Stack>
  );
}

export function RestaurantDetailSkeleton() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[detailStyles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <SkeletonBlock style={detailStyles.circle} />
        <Row gap="sm">
          <SkeletonBlock style={detailStyles.circle} />
          <SkeletonBlock style={detailStyles.circle} />
          <SkeletonBlock style={detailStyles.circle} />
        </Row>
      </View>

      <SkeletonBlock style={detailStyles.heroImage} />

      <View style={{ padding: spacing.lg, paddingBottom: spacing.xl, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
         <SkeletonBlock style={[detailStyles.textLine, { width: '80%', height: 28, marginBottom: spacing.md }]} />
         <SkeletonBlock style={[detailStyles.textLine, { width: '60%' }]} />
         <SkeletonBlock style={[detailStyles.textLine, { width: '40%' }]} />
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
         <Row gap="sm">
           <SkeletonBlock style={detailStyles.pill} />
           <SkeletonBlock style={[detailStyles.pill, { width: 80 }]} />
           <SkeletonBlock style={[detailStyles.pill, { width: 100 }]} />
         </Row>
      </View>

      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.xl }}>
        <SkeletonBlock style={[detailStyles.textLine, { width: 120, height: 24, marginBottom: spacing.lg }]} />
        <Stack gap="xl">
          {[1, 2, 3].map(i => (
            <Row key={i} gap="md" style={{ alignItems: 'flex-start' }}>
              <View style={{ flex: 1 }}>
                <SkeletonBlock style={[detailStyles.textLine, { width: 20, height: 20, marginBottom: spacing.sm }]} />
                <SkeletonBlock style={[detailStyles.textLine, { width: '70%', height: 18, marginBottom: spacing.sm }]} />
                <SkeletonBlock style={[detailStyles.textLine, { width: '30%' }]} />
              </View>
              <SkeletonBlock style={detailStyles.itemImage} />
            </Row>
          ))}
        </Stack>
      </View>
    </View>
  );
}

const listStyles = StyleSheet.create({
  imageSkeleton: {
    height: 156,
  },
  textLine: {
    height: 14,
    borderRadius: radii.sm,
    marginBottom: spacing.sm,
  },
});

const detailStyles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  circle: {
    width: 38,
    height: 38,
    borderRadius: radii.card,
  },
  heroImage: {
    height: 250,
  },
  textLine: {
    height: 14,
    borderRadius: radii.sm,
    marginBottom: spacing.sm,
  },
  pill: {
    width: 60,
    height: 36,
    borderRadius: radii.pill,
  },
  itemImage: {
    width: 118,
    height: 118,
    borderRadius: radii.card,
  }
});

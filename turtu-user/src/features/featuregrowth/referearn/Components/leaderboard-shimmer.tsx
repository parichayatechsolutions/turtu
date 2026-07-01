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

export function LeaderboardShimmer() {
  const theme = useTheme();

  return (
    <View style={[styles.cardShimmer, { backgroundColor: theme.colors.surface }]}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View key={i} style={[styles.row, i > 1 && { borderTopWidth: 1, borderTopColor: theme.colors.divider }]}>
          <SkeletonBlock style={{ width: 14, height: 18, borderRadius: 4, marginRight: 12 }} />
          <SkeletonBlock style={styles.iconSkeleton} />
          
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <SkeletonBlock style={[styles.textLine, { width: '40%', height: 14, marginRight: 8 }]} />
              <SkeletonBlock style={[styles.textLine, { width: 36, height: 12 }]} />
            </View>
            <SkeletonBlock style={[styles.textLine, { width: '60%', height: 10 }]} />
          </View>
          
          <View style={{ alignItems: 'flex-end', paddingLeft: 12 }}>
            <SkeletonBlock style={[styles.textLine, { width: 20, height: 16, marginBottom: 4 }]} />
            <SkeletonBlock style={[styles.textLine, { width: 28, height: 10 }]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  cardShimmer: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  iconSkeleton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  textLine: {
    borderRadius: 4,
  },
});

import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Share2 } from '@/icons';
import { palette } from '@/theme/colors';
import { liveTrackingSize, radii, shadows, spacing } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import { useTheme } from '@/theme';
import type { TrackingPhase } from '@/features/live-tracking/types';

type Props = {
  phase: TrackingPhase;
  onBack: () => void;
};

export function LiveMapOverlay({ phase, onBack }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const isDelayed = phase === 'delayed';

  const dotOpacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(dotOpacity, { toValue: 0.3, duration: animation.liveTracking.liveDotBlinkDuration, useNativeDriver: true }),
        Animated.timing(dotOpacity, { toValue: 1,   duration: animation.liveTracking.liveDotBlinkDuration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  const pillBg        = isDelayed ? palette.gold    : palette.midnight;
  const pillDotColor  = isDelayed ? palette.midnight : palette.amber;
  const pillTextColor = isDelayed ? palette.midnight : palette.white;
  const pillText      = isDelayed ? 'PAUSED · Last seen 90s ago' : 'LIVE · Updated now';

  return (
    <View style={[styles.overlay, { paddingTop: spacing.sm }]}>
      <Pressable onPress={onBack} style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnPressed]}>
        <Icon icon={ArrowLeft} size="sm" color="text" strokeWidth={2.5} />
      </Pressable>

      <View style={[styles.pill, { backgroundColor: pillBg }]}>
        <Animated.View style={[styles.liveDot, { backgroundColor: pillDotColor, opacity: dotOpacity }]} />
        <ThemedText variant="captionStrong" style={{ color: pillTextColor, letterSpacing: 0.5 }}>
          {pillText}
        </ThemedText>
      </View>

      <Pressable style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnPressed]}>
        <Icon icon={Share2} size="sm" color="text" strokeWidth={2.2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 0, right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    zIndex: 10,
  },
  iconBtn: {
    width: liveTrackingSize.mapIconBtnSize, height: liveTrackingSize.mapIconBtnSize,
    backgroundColor: palette.white,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.cardMd,
  },
  iconBtnPressed: { transform: [{ scale: 0.94 }] },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm - 1,
    borderRadius: radii.pill,
    ...shadows.cardMd,
  },
  liveDot: { width: liveTrackingSize.liveDotSize, height: liveTrackingSize.liveDotSize, borderRadius: radii.pill },
});

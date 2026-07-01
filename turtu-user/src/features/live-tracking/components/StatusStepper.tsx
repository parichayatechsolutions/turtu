import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check } from '@/icons';
import { palette } from '@/theme/colors';
import { liveTrackingSize, radii, spacing } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import { useTheme } from '@/theme';
import type { TrackingPhase } from '@/features/live-tracking/types';

const STEPS = [
  { key: 1, label: 'Confirmed' },
  { key: 2, label: 'Preparing' },
  { key: 3, label: 'Picked up' },
  { key: 4, label: 'On the way' },
  { key: 5, label: 'Delivered' },
];

const PHASE_TO_STEP: Record<string, number> = {
  confirmed: 1, preparing: 2, 'picked-up': 3,
  'on-way': 4, delivered: 5, 'not-received': 5, delayed: 4, cancelled: 1,
};

type Props = { phase: TrackingPhase };

export function StatusStepper({ phase }: Props) {
  const theme = useTheme();
  const stepLevel = PHASE_TO_STEP[phase] ?? 1;
  const isCancelled = phase === 'cancelled';

  const fillWidth = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fillWidth, {
      // cancelled: no fill — animate to 0 regardless of stepLevel
      toValue: isCancelled ? 0 : (stepLevel - 1) / 4,
      duration: animation.liveTracking.stepperFillDuration,
      useNativeDriver: false,
    }).start();
  }, [stepLevel, isCancelled]);

  const ring = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(ring, { toValue: 1.6, duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
        Animated.timing(ring, { toValue: 1.0, duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <View style={[styles.stepper, { borderTopColor: theme.colors.border }]}>
      <View style={[styles.track, { backgroundColor: theme.colors.border }]}>
        <Animated.View
          style={[styles.trackFill, { backgroundColor: palette.forest, width: fillWidth.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]}
        />
      </View>

      <View style={styles.dotsRow}>
        {STEPS.map((step) => {
          // In cancelled state everything is greyed out — no complete/active highlights
          const isComplete = !isCancelled && (step.key < stepLevel || (step.key === stepLevel && stepLevel === 5));
          const isActive = !isCancelled && step.key === stepLevel && stepLevel < 5;

          return (
            <View key={step.key} style={styles.stepCol}>
              <View style={styles.dotWrap}>
                {/* Pulse ring — suppressed for cancelled */}
                {isActive && (
                  <Animated.View style={[styles.dotRing, { borderColor: palette.forest, transform: [{ scale: ring }] }]} />
                )}
                <View style={[
                  styles.dot,
                  { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                  isComplete && { backgroundColor: palette.forest, borderColor: palette.forest },
                  isActive && { borderColor: palette.forest },
                ]}>
                  {isComplete && <Icon icon={Check} size="xs" color={palette.white} strokeWidth={3} />}
                  {isActive && <View style={[styles.dotInner, { backgroundColor: palette.forest }]} />}
                </View>
              </View>
              <ThemedText
                variant="captionStrong"
                numberOfLines={1}
                style={[
                  { color: theme.colors.textSecondary, textAlign: 'center', fontWeight: '600' },
                  isComplete && { color: theme.colors.text },
                  isActive && { color: palette.forest, fontWeight: '700' },
                ]}
              >
                {step.label}
              </ThemedText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stepper: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    position: 'relative',
  },
  track: {
    position: 'absolute',
    top: liveTrackingSize.stepperTrackTopOffset,
    left: '10%', right: '10%',
    height: liveTrackingSize.stepperTrackHeight,
    borderRadius: radii.xxs,
    overflow: 'hidden',
  },
  trackFill: { height: liveTrackingSize.stepperTrackHeight, borderRadius: radii.xxs },
  dotsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  stepCol: { flex: 1, alignItems: 'center', gap: spacing.sm },
  dotWrap: { width: liveTrackingSize.stepperDotSize, height: liveTrackingSize.stepperDotSize, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  dotRing: { position: 'absolute', width: liveTrackingSize.stepperRingSize, height: liveTrackingSize.stepperRingSize, borderRadius: liveTrackingSize.stepperRingRadius, borderWidth: liveTrackingSize.stepperRingBorderWidth, opacity: liveTrackingSize.stepperRingOpacity },
  dot: {
    width: liveTrackingSize.stepperDotSize,
    height: liveTrackingSize.stepperDotSize,
    borderRadius: liveTrackingSize.stepperDotRadius,
    borderWidth: liveTrackingSize.stepperDotBorderWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotInner: { width: liveTrackingSize.stepperInnerSize, height: liveTrackingSize.stepperInnerSize, borderRadius: radii.xs },
});

/**
 * PulseRing — animated border ring used behind the hero badge.
 * SpinDot   — tiny spinning arc used inside "pending" status chips.
 * StatusChip — pending / approved / rejected pill.
 */
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import { Check, X } from '@/icons';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme, usePulseRingAnimation } from '@/theme';
import type { VerificationStatus } from '@/features/onboarding/types';

// ---------------------------------------------------------------------------
// PulseRing
// ---------------------------------------------------------------------------

type PulseRingProps = { color: string };

export function PulseRing({ color }: PulseRingProps) {
  const { start, animatedStyle } = usePulseRingAnimation(2200);
  useEffect(() => { start(); }, []);

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFillObject,
        { borderRadius: 26, borderWidth: 2, borderColor: color },
        animatedStyle,
      ]}
      pointerEvents="none"
    />
  );
}

// ---------------------------------------------------------------------------
// SpinDot
// ---------------------------------------------------------------------------

type SpinDotProps = { color: string };

export function SpinDot({ color }: SpinDotProps) {
  const rotate = useSharedValue(0);

  useEffect(() => {
    rotate.value = withRepeat(
      withTiming(360, { duration: 800, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: 11,
          height: 11,
          borderRadius: 5.5,
          borderWidth: 2,
          borderColor: `${color}40`,
          borderTopColor: color,
        },
        style,
      ]}
    />
  );
}

// ---------------------------------------------------------------------------
// StatusChip
// ---------------------------------------------------------------------------

type StatusChipProps = { status: VerificationStatus };

export function StatusChip({ status }: StatusChipProps) {
  const theme = useTheme();

  if (status === 'pending') {
    return (
      <Row
        align="center"
        gap="xs"
        style={[
          styles.chip,
          {
            backgroundColor: theme.colors.warningSurface,
            borderColor: theme.colors.warningBorder,
          },
        ]}
      >
        <SpinDot color={theme.palette.gold} />
        <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.palette.gold }}>
          Pending
        </ThemedText>
      </Row>
    );
  }

  if (status === 'approved') {
    return (
      <Row
        align="center"
        gap="xs"
        style={[
          styles.chip,
          {
            backgroundColor: theme.colors.successSurface,
            borderColor: theme.colors.successBorder,
          },
        ]}
      >
        <Icon icon={Check} size="sm" color={theme.palette.forest} />
        <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.palette.forest }}>
          Approved
        </ThemedText>
      </Row>
    );
  }

  return (
    <Row
      align="center"
      gap="xs"
      style={[
        styles.chip,
        {
          backgroundColor: theme.colors.dangerSurface,
          borderColor: theme.colors.dangerBorder,
        },
      ]}
    >
      <Icon icon={X} size="sm" color={theme.colors.danger} />
      <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.danger }}>
        Rejected
      </ThemedText>
    </Row>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    flexShrink: 0,
  },
});

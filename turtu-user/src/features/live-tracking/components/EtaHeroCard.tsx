import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock } from '@/icons';
import { palette } from '@/theme/colors';
import { liveTrackingSize, radii, shadows, spacing } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import { useTheme } from '@/theme';
import { StatusStepper } from '@/features/live-tracking/components/StatusStepper';
import type { TrackingPhase } from '@/features/live-tracking/types';

type EtaData = {
  label: string;
  value: string;
  subLineTime?: string;
  subLineText: string;
  valueColor?: string;
  subLineColor?: string;
  subLineTextColor?: string;
};

function etaForPhase(phase: TrackingPhase): EtaData {
  switch (phase) {
    case 'confirmed': return { label: 'Arriving in', value: '28 min', subLineTime: 'By 10:09 AM', subLineText: ' · Order confirmed' };
    case 'preparing': return { label: 'Arriving in', value: '24 min', subLineTime: 'By 10:09 AM', subLineText: ' · Restaurant is preparing' };
    case 'picked-up': return { label: 'Arriving in', value: '14 min', subLineTime: 'By 10:09 AM', subLineText: ' · Order picked up' };
    case 'on-way': return { label: 'Arriving in', value: '8 min', subLineTime: 'By 10:09 AM', subLineText: ' · On the way to you' };
    case 'delivered': return { label: 'Delivered', value: 'Just now', subLineTime: 'At 10:08 AM', subLineText: ' · 1 min ahead of ETA', valueColor: palette.forest, subLineTextColor: palette.forest };
    case 'not-received': return { label: 'Delivered', value: '12 min ago', subLineTime: 'At 9:56 AM', subLineText: ' · Marked delivered', valueColor: palette.forest };
    case 'delayed': return { label: 'Arriving in', value: '8 min', subLineTime: 'By 10:09 AM', subLineText: ' · Last seen 90 sec ago' };
    case 'cancelled': return { label: 'Status', value: 'Cancelled', subLineText: 'Refund of ₹1,430 initiated', valueColor: palette.danger, subLineColor: palette.danger };
    default: return { label: 'Arriving in', value: '28 min', subLineTime: 'By 10:09 AM', subLineText: ' · Order confirmed' };
  }
}

type Props = { phase: TrackingPhase };

export function EtaHeroCard({ phase }: Props) {
  const theme = useTheme();
  const eta = etaForPhase(phase);

  const glow = useRef(new Animated.Value(0.2)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 0, duration: animation.liveTracking.etaGlowDuration, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.2, duration: animation.liveTracking.etaGlowDuration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <View style={styles.glowOrb} pointerEvents="none" />
      <View style={styles.row}>
        <View style={[
          styles.iconWrap,
          { backgroundColor: phase === 'cancelled' ? theme.colors.dangerSurface : theme.colors.successSurface },
        ]}>
          <Animated.View style={[styles.iconPulse, { backgroundColor: phase === 'cancelled' ? palette.danger : palette.forest, opacity: glow }]} />
          <Icon icon={Clock} size="md" color={phase === 'cancelled' ? 'danger' : 'primary'} strokeWidth={2.4} style={{ zIndex: 2 }} />
        </View>
        <View style={styles.textBlock}>
          <ThemedText variant="labelStrong" color="textSecondary">{eta.label}</ThemedText>
          <ThemedText variant="h1" style={[{ letterSpacing: -0.2 }, eta.valueColor ? { color: eta.valueColor } : {}]}>
            {eta.value}
          </ThemedText>

          {/* UPDATED SUBLINE RENDERING */}
          <ThemedText variant="small" style={{ color: eta.subLineColor ?? undefined }} color={eta.subLineColor ? undefined : 'textSecondary'}>
            {eta.subLineTime && (
              <ThemedText variant="smallStrong" color="text">
                {eta.subLineTime}
              </ThemedText>
            )}
            {eta.subLineTextColor
              ? <ThemedText variant="smallStrong" style={{ color: eta.subLineTextColor }}>{eta.subLineText}</ThemedText>
              : eta.subLineText
            }
          </ThemedText>

        </View>
      </View>
      <StatusStepper phase={phase} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.hero,
    padding: spacing.lg,
    marginTop: spacing.lg,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    ...shadows.cardMd,
  },
  glowOrb: {
    position: 'absolute',
    top: 0, right: 0,
    width: liveTrackingSize.etaGlowOrbSize,
    height: liveTrackingSize.etaGlowOrbSize,
    borderRadius: liveTrackingSize.etaGlowOrbRadius,
    backgroundColor: palette.primaryGlowOrb,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconWrap: { width: liveTrackingSize.etaIconSize, height: liveTrackingSize.etaIconSize, borderRadius: radii.cardLg, alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative', overflow: 'hidden' },
  iconPulse: { ...StyleSheet.absoluteFillObject, borderRadius: radii.cardLg },
  textBlock: { flex: 1, gap: liveTrackingSize.etaTextGap },
});
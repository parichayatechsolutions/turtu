import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Phone, MessageCircle, Star } from '@/icons';
import { palette } from '@/theme/colors';
import { liveTrackingSize, radii, shadows, spacing } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import { useTheme } from '@/theme';
import type { CourierInfo, TrackingPhase } from '@/features/live-tracking/types';

function extraLineForPhase(phase: TrackingPhase, courier: CourierInfo): string {
  switch (phase) {
    case 'picked-up':    return `Just picked up your order · Speaks ${courier.languages}`;
    case 'on-way':       return `On the road for 4 minutes · Speaks ${courier.languages}`;
    case 'delivered':
    case 'not-received': return `Order delivered · Thanks ${courier.name.split(' ')[0]}!`;
    case 'delayed':      return 'Reconnecting to partner...';
    default:             return `On the road for 4 minutes · Speaks ${courier.languages}`;
  }
}

function extraDotColor(phase: TrackingPhase): string {
  if (phase === 'delayed') return palette.gold;
  if (phase === 'delivered' || phase === 'not-received') return palette.slate;
  return palette.forest;
}

type Props = {
  phase: TrackingPhase;
  courier: CourierInfo;
  onCall: () => void;
  onMessage: () => void;
};

export function PartnerCard({ phase, courier, onCall, onMessage }: Props) {
  const theme = useTheme();

  const dotOpacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (phase === 'delivered' || phase === 'not-received') return;
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(dotOpacity, { toValue: 0.5, duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
        Animated.timing(dotOpacity, { toValue: 1,   duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [phase, dotOpacity]);

  if (['confirmed', 'preparing', 'cancelled'].includes(phase)) return null;

  const extraText  = extraLineForPhase(phase, courier);
  const dotColor   = extraDotColor(phase);
  const extraColor = phase === 'delayed' ? palette.gold : theme.colors.textSecondary;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <ThemedText variant="h2" style={{ color: palette.white, fontFamily: 'Fraunces_600SemiBold' }}>
            {courier.initial}
          </ThemedText>
          <View style={[styles.onlineDot, { backgroundColor: palette.forest, borderColor: palette.white }]} />
        </View>

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <ThemedText variant="bodyStrong" color="text">{courier.name}</ThemedText>
            <View style={[styles.ratingBadge, { backgroundColor: theme.colors.successSurface }]}>
              <Icon icon={Star} size="xs" color={palette.gold} strokeWidth={2} />
              <ThemedText variant="captionStrong" style={{ color: palette.pine }}>
                {courier.rating.toFixed(1)}
              </ThemedText>
            </View>
          </View>
          <ThemedText variant="small" color="textSecondary">
            {courier.vehicle} · <ThemedText variant="smallStrong" color="text">{courier.plate}</ThemedText>
          </ThemedText>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onMessage} style={({ pressed }) => [styles.actionBtn, { backgroundColor: theme.colors.successSurface }, pressed && styles.btnPressed]}>
            <Icon icon={MessageCircle} size="sm" color="primary" strokeWidth={2.2} />
          </Pressable>
          <Pressable onPress={onCall} style={({ pressed }) => [styles.actionBtn, { backgroundColor: palette.forest }, pressed && styles.btnPressed]}>
            <Icon icon={Phone} size="sm" color={palette.white} strokeWidth={2.4} />
          </Pressable>
        </View>
      </View>

      <View style={[styles.extraRow, { borderTopColor: theme.colors.border }]}>
        <Animated.View style={[styles.pulseDot, { backgroundColor: dotColor, opacity: dotOpacity }]} />
        <ThemedText variant="caption" style={{ color: extraColor, fontWeight: phase === 'delayed' ? '600' : '400' }}>
          {extraText}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: spacing.md,
    marginTop: spacing.md,
    borderWidth: 1,
    ...shadows.card,
  },
  row:     { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar:  { width: liveTrackingSize.avatarSize, height: liveTrackingSize.avatarSize, borderRadius: liveTrackingSize.avatarRadius, backgroundColor: palette.forest, alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative', ...shadows.green },
  onlineDot: { position: 'absolute', bottom: liveTrackingSize.onlineDotOffset, right: liveTrackingSize.onlineDotOffset, width: liveTrackingSize.onlineDotSize, height: liveTrackingSize.onlineDotSize, borderRadius: liveTrackingSize.onlineDotRadius, borderWidth: liveTrackingSize.onlineDotBorderWidth },
  info:    { flex: 1, gap: liveTrackingSize.infoGap },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: liveTrackingSize.nameRowGap },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', gap: liveTrackingSize.ratingBadgeGap, paddingHorizontal: spacing.xs + 2, paddingVertical: liveTrackingSize.ratingBadgePaddingV, borderRadius: radii.xs + 1 },
  actions: { flexDirection: 'row', gap: spacing.sm, flexShrink: 0 },
  actionBtn:  { width: liveTrackingSize.actionBtnSize, height: liveTrackingSize.actionBtnSize, borderRadius: radii.card, alignItems: 'center', justifyContent: 'center' },
  btnPressed: { transform: [{ scale: 0.92 }] },
  extraRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderStyle: 'dashed' },
  pulseDot: { width: liveTrackingSize.pulseDotSize, height: liveTrackingSize.pulseDotSize, borderRadius: liveTrackingSize.pulseDotRadius, flexShrink: 0 },
});

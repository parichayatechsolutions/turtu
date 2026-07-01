import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, AlertCircle } from '@/icons';
import { palette } from '@/theme/colors';
import { radii, shadows, spacing } from '@/theme/spacing';
import type { TrackingPhase } from '@/features/live-tracking/types';

type Props = {
  phase: TrackingPhase;
  onRate: () => void;
  onReportNotReceived: () => void;
};

export function DeliveredCard({ phase, onRate, onReportNotReceived }: Props) {
  if (phase !== 'delivered' && phase !== 'not-received') return null;

  const subText = phase === 'not-received'
    ? 'Was your order received correctly?'
    : 'Hope you enjoyed your meal';

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Icon icon={Check} size="md" color={palette.white} strokeWidth={2.5} />
        </View>
        <View style={styles.textBlock}>
          <ThemedText variant="h2" style={{ color: palette.white }}>Delivered!</ThemedText>
          <ThemedText variant="small" style={{ color: palette.whiteOverlayHeavy }}>{subText}</ThemedText>
        </View>
        <Pressable onPress={onRate} style={({ pressed }) => [styles.rateBtn, { backgroundColor: palette.amber }, pressed && { opacity: 0.85 }]}>
          <ThemedText variant="smallStrong" style={{ color: palette.midnight }}>⭐ Rate</ThemedText>
        </Pressable>
      </View>

      {phase === 'not-received' && (
        <View style={styles.notReceived}>
          <Pressable onPress={onReportNotReceived} style={({ pressed }) => [styles.notReceivedBtn, { backgroundColor: palette.white }, pressed && { opacity: 0.85 }]}>
            <Icon icon={AlertCircle} size="xs" color="danger" strokeWidth={2.4} />
            <ThemedText variant="smallStrong" style={{ color: palette.danger }}>
              Didn't receive your order? Report issue
            </ThemedText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: spacing.md,
    marginTop: spacing.md,
    backgroundColor: palette.forest,
    gap: spacing.md,
    ...shadows.green,
  },
  row:       { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconBox:   { width: 44, height: 44, borderRadius: radii.card, backgroundColor: palette.whiteOverlayMedium, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  textBlock: { flex: 1, gap: 2 },
  rateBtn:   { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.md, flexShrink: 0 },
  notReceived: { borderTopWidth: 1, borderTopColor: palette.whiteOverlayDivider, paddingTop: spacing.md },
  notReceivedBtn: { width: '100%', height: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm - 2, borderRadius: radii.md },
});

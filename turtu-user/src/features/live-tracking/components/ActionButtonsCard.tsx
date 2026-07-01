import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Phone, HelpCircle, XCircle, Lock } from '@/icons';
import { palette } from '@/theme/colors';
import { radii, shadows, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme';
import type { TrackingPhase } from '@/features/live-tracking/types';

type Props = {
  phase: TrackingPhase;
  onContactRestaurant: () => void;
  onHelp: () => void;
  onCancel: () => void;
};

export function ActionButtonsCard({ phase, onContactRestaurant, onHelp, onCancel }: Props) {
  const theme = useTheme();

  // Spec: "not-received" is handled inside delivered card — no separate action card needed
  if (phase === 'not-received') return null;

  const canCancel = phase === 'confirmed';

  // Blocked notice: only when order is already in progress but NOT yet delivered/cancelled
  // Spec: preparing, picked-up, on-way, delayed → show blocked notice
  // Spec: delivered, cancelled → do NOT show blocked notice
  const showBlockedNotice = !canCancel && !['delivered', 'cancelled'].includes(phase);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <View style={styles.btnRow}>
        <Pressable
          onPress={onContactRestaurant}
          style={({ pressed }) => [styles.btn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, pressed && styles.btnPressed]}
        >
          <Icon icon={Phone} size="xs" color="text" strokeWidth={2.2} />
          <ThemedText variant="captionStrong" color="text" numberOfLines={2} style={{ flexShrink: 1, textAlign: 'center' }}>Contact{'\n'}restaurant</ThemedText>
        </Pressable>

        <Pressable
          onPress={onHelp}
          style={({ pressed }) => [styles.btn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, pressed && styles.btnPressed]}
        >
          <Icon icon={HelpCircle} size="xs" color="text" strokeWidth={2.2} />
          <ThemedText variant="captionStrong" color="text">Help</ThemedText>
        </Pressable>

        {canCancel && (
          <Pressable
            onPress={onCancel}
            style={({ pressed }) => [styles.btn, { backgroundColor: 'transparent', borderColor: theme.colors.dangerBorder }, pressed && styles.btnPressed]}
          >
            <Icon icon={XCircle} size="xs" color="danger" strokeWidth={2.2} />
            <ThemedText variant="captionStrong" color="danger">Cancel</ThemedText>
          </Pressable>
        )}
      </View>

      {showBlockedNotice && (
        <View style={[styles.blockedNotice, { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warningBorder }]}>
          <Icon icon={Lock} size="xs" color={palette.gold} strokeWidth={2.4} />
          <ThemedText variant="caption" style={{ color: palette.brownAlert, flex: 1, lineHeight: 18 }}>
            <ThemedText variant="captionStrong" style={{ color: palette.brownAlert }}>Cancellation no longer allowed. </ThemedText>
            The restaurant has started preparing your order. For help, please contact our support team.
          </ThemedText>
        </View>
      )}

      <View style={[styles.helpStrip, { backgroundColor: theme.colors.surfaceMuted, flexWrap: 'nowrap' }]}>
        <View style={{ marginRight: spacing.sm }}>
          <ThemedText variant="captionStrong" color="text">Need</ThemedText>
          <ThemedText variant="captionStrong" color="text">help?</ThemedText>
        </View>
        <ThemedText variant="caption" color="textSecondary" style={{ flex: 1, flexWrap: 'wrap' }}>
          Tap Help above or chat with our 24×7 support — we usually reply in{' '}
          <ThemedText variant="captionStrong" color="text">under 2 minutes</ThemedText>.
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
    gap: spacing.md,
    ...shadows.card,
  },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  btn: {
    flex: 1, minWidth: 100, minHeight: 44, paddingVertical: 8,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: spacing.xs + 2, borderWidth: 1.5, borderRadius: radii.card,
  },
  btnPressed: { transform: [{ scale: 0.98 }], opacity: 0.8 },
  blockedNotice: {
    flexDirection: 'row', alignItems: 'flex-start',
    gap: spacing.sm + 2, padding: spacing.md,
    borderWidth: 1, borderRadius: radii.card,
  },
  helpStrip: {
    flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center',
    padding: spacing.md, borderRadius: radii.md,
  },
});

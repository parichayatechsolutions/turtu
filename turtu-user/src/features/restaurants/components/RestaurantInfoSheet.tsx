import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, X, FileText, MapPin, Phone, Clock } from '@/icons';
import type { RestaurantDetail } from '@/features/restaurants/types';

type Props = {
  restaurant: RestaurantDetail;
  visible: boolean;
  onClose: () => void;
};

export function RestaurantInfoSheet({ restaurant: r, visible, onClose }: Props) {
  const theme = useTheme();

  if (!visible) return null;

  return (
    <>
      <Pressable onPress={onClose} style={[StyleSheet.absoluteFill, { zIndex: 40 }]}>
        <BlurView tint="dark" intensity={80} style={StyleSheet.absoluteFill} />
      </Pressable>

      <View style={[styles.sheet, {
        backgroundColor: theme.colors.surface,
        ...theme.shadows.sheet,
      }]}>
        <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <Row align="center" justify="space-between" style={{ marginBottom: spacing.lg }}>
            <ThemedText variant="h2">About {r.name}</ThemedText>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.colors.background }]}
              hitSlop={8}
            >
              <Icon icon={X} size="sm" color="textSecondary" />
            </Pressable>
          </Row>

          <ThemedText variant="label" color="textSecondary" style={{ marginBottom: spacing.sm }}>
            FSSAI License
          </ThemedText>
          <View style={[styles.block, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.blockIcon, { backgroundColor: theme.colors.surface }]}>
              <Icon icon={FileText} size="sm" color="steel" />
            </View>
            <View style={styles.flex1}>
              <ThemedText variant="caption" color="textSecondary">Lic No.</ThemedText>
              <ThemedText variant="bodyStrong">{r.fssaiLicense}</ThemedText>
            </View>
          </View>

          <ThemedText variant="label" color="textSecondary" style={[styles.sectionLabel]}>
            Address
          </ThemedText>
          <View style={[styles.block, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.blockIcon, { backgroundColor: theme.colors.surface }]}>
              <Icon icon={MapPin} size="sm" color="steel" />
            </View>
            <ThemedText variant="body" style={styles.flex1}>{r.address}</ThemedText>
          </View>
          <View style={[styles.block, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.blockIcon, { backgroundColor: theme.colors.surface }]}>
              <Icon icon={Phone} size="sm" color="steel" />
            </View>
            <View style={styles.flex1}>
              <ThemedText variant="caption" color="textSecondary">Phone</ThemedText>
              <ThemedText variant="bodyStrong">{r.phone}</ThemedText>
            </View>
          </View>

          <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
            Today's Timings
          </ThemedText>
          <View style={[styles.timingBox, { backgroundColor: theme.colors.background }]}>
            {r.timings.map((t) => (
              <Row key={t.day} justify="space-between" style={[styles.timingRow, { borderBottomColor: theme.colors.divider }]}>
                <ThemedText
                  variant={t.isToday ? 'smallStrong' : 'small'}
                  style={{ color: t.isToday ? theme.colors.primary : theme.colors.text }}
                >
                  {t.day}
                </ThemedText>
                <ThemedText
                  variant={t.isToday ? 'smallStrong' : 'small'}
                  style={{ color: t.isToday ? theme.colors.primary : theme.colors.textSecondary }}
                >
                  {t.hours}
                </ThemedText>
              </Row>
            ))}
          </View>

          <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
            Rating Breakdown · {r.ratingCount.toLocaleString()} reviews
          </ThemedText>
          <View style={[styles.timingBox, { backgroundColor: theme.colors.background }]}>
            {r.ratingBreakdown.map((rb) => {
              const barColor = rb.stars >= 4
                ? theme.colors.primary
                : rb.stars === 3 ? theme.colors.warning
                : theme.colors.danger;
              return (
                <Row key={rb.stars} align="center" gap="sm" style={styles.ratingRow}>
                  <ThemedText variant="smallStrong">{rb.stars}</ThemedText>
                  <View style={[styles.ratingTrack, { backgroundColor: theme.colors.border }]}>
                    <View style={[styles.ratingFill, { width: `${rb.pct}%` as any, backgroundColor: barColor }]} />
                  </View>
                  <ThemedText variant="caption" color="textSecondary" style={styles.ratingPct}>
                    {rb.pct}%
                  </ThemedText>
                </Row>
              );
            })}
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    borderTopLeftRadius: radii.sheet, borderTopRightRadius: radii.sheet,
    zIndex: 41, maxHeight: '82%',
  },
  handle: { width: 36, height: 4, borderRadius: 2, alignSelf: 'center', marginTop: spacing.md },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  closeBtn: {
    width: 32, height: 32, borderRadius: radii.pill,
    alignItems: 'center', justifyContent: 'center',
  },
  sectionLabel: { marginTop: spacing.lg, marginBottom: spacing.sm },
  block: {
    borderRadius: radii.card, padding: spacing.md,
    flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  blockIcon: {
    width: 32, height: 32, borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
  },
  flex1: { flex: 1 },
  timingBox: { borderRadius: radii.card, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  timingRow: {
    paddingVertical: spacing.sm, borderBottomWidth: 1,
  },
  ratingRow: { paddingVertical: spacing.xs },
  ratingTrack: { flex: 1, height: 6, borderRadius: radii.pill, overflow: 'hidden' },
  ratingFill: { height: '100%', borderRadius: radii.pill },
  ratingPct: { minWidth: 30, textAlign: 'right' },
});

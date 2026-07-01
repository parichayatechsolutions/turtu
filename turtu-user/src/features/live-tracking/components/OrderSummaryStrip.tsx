import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import { radii, shadows, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme';
import type { LiveOrder } from '@/features/live-tracking/types';

type Props = {
  order: LiveOrder;
  onPress: () => void;
};

export function OrderSummaryStrip({ order, onPress }: Props) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.strip, pressed && styles.pressed]}>
        <View style={[styles.imgBox, { backgroundColor: theme.colors.warningSurface }]}>
          <ThemedText style={{ fontSize: 20 }}>{order.restaurantEmoji}</ThemedText>
        </View>
        <View style={styles.info}>
          <ThemedText variant="smallStrong" color="text" numberOfLines={1}>{order.restaurantName}</ThemedText>
          <View style={styles.metaRow}>
            <ThemedText variant="caption" color="textSecondary">{order.itemCount} item{order.itemCount !== 1 ? 's' : ''}</ThemedText>
            <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
            <ThemedText variant="caption" color="textSecondary">₹{order.totalAmount.toLocaleString('en-IN')}</ThemedText>
            <View style={[styles.dot, { backgroundColor: theme.colors.border }]} />
            <ThemedText variant="caption" color="textSecondary">{order.id}</ThemedText>
          </View>
        </View>
        <Icon icon={ChevronRight} size="sm" color="textSecondary" strokeWidth={2.4} />
      </Pressable>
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
  strip:   { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.sm, borderRadius: radii.card },
  pressed: { transform: [{ scale: 0.99 }], opacity: 0.85 },
  imgBox:  { width: 40, height: 40, borderRadius: radii.card, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  info:    { flex: 1, gap: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm - 2, flexWrap: 'wrap' },
  dot:     { width: 3, height: 3, borderRadius: 2 },
});

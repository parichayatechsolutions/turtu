/**
 * StoreGroupCard
 *
 * Full card for one store's cart group:
 *   ┌─ StoreGroupHeader (logo, name, ETA) ─────────────┐
 *   │ CartItemRow × n                                   │
 *   │ + Add more from <store> link                      │
 *   │ [min-order warning if applicable]                 │
 *   └─ subtotal / delivery footer ──────────────────────┘
 *
 * PRD 9.6.2 – independent per-store subtotals + delivery.
 */
import { View, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, AlertCircle } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import { StoreGroupHeader } from '@/features/local-stores/cart/components/store-group-header';
import { CartItemRow } from '@/features/local-stores/cart/components/cart-item-row';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';

type StoreGroupCardProps = {
  group: StoreGroup;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onAddMore: (storeId: string) => void;
};

function fmt(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

export function StoreGroupCard({ group, onIncrement, onDecrement, onAddMore }: StoreGroupCardProps) {
  const theme = useTheme();

  const subtotalInPaise = group.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0);
  const isBelowMin = group.minOrderInPaise > 0 && subtotalInPaise < group.minOrderInPaise;
  const shortfallInPaise = group.minOrderInPaise - subtotalInPaise;
  const isFreeDelivery = group.deliveryFeeInPaise === 0;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
      {/* Header */}
      <StoreGroupHeader
        name={group.name}
        emoji={group.emoji}
        logoImage={group.logoImage}
        storeId={group.storeId}
        neighbourhood={group.neighbourhood}
        distanceKm={group.distanceKm}
        rating={group.rating}
        etaMinutes={group.etaMinutes}
      />

      {/* Items */}
      <View style={styles.itemsContainer}>
        {group.items.map((item, index) => (
          <CartItemRow
            key={item.id}
            item={item}
            isLast={index === group.items.length - 1}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        ))}
      </View>

      {/* Add more from store */}
      <Pressable
        onPress={() => onAddMore(group.storeId)}
        style={({ pressed }) => [
          styles.addMoreBtn,
          { borderTopColor: theme.colors.border },
          pressed && { backgroundColor: theme.colors.successSurface },
        ]}
        accessibilityLabel={`Add more items from ${group.name}`}
      >
        <Icon icon={Plus} size={11} color={theme.colors.primary} strokeWidth={2.5} />
        <ThemedText style={[styles.addMoreText, { color: theme.colors.primary }]}>
          Add more from {group.name.split(' ')[0]}
        </ThemedText>
      </Pressable>

      {/* Min-order warning */}
      {isBelowMin && (
        <View style={[styles.minWarn, { backgroundColor: theme.colors.dangerSurface, borderTopColor: theme.colors.dangerBorder }]}>
          <Icon icon={AlertCircle} size={14} color={theme.colors.danger} strokeWidth={2.4} />
          <ThemedText style={[styles.minWarnText, { color: theme.colors.danger }]}>
            Add{' '}
            <ThemedText
              variant='smallStrong'
              style={{ color: theme.colors.danger }}>
              {fmt(shortfallInPaise)} more
            </ThemedText>
            {' '}to meet{' '}
            <ThemedText
              variant='smallStrong'
              style={{ color: theme.colors.danger }}>
              {fmt(group.minOrderInPaise)} minimum
            </ThemedText>
          </ThemedText>
          <Pressable
            onPress={() => onAddMore(group.storeId)}
            style={[styles.browseCta, { backgroundColor: theme.colors.danger }]}
            hitSlop={4}
          >
            <ThemedText style={styles.browseCtaText}>BROWSE</ThemedText>
          </Pressable>
        </View>
      )}

      {/* Per-store totals footer */}
      <View style={[styles.totalsRow, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
        <View style={styles.totalsCell}>
          <ThemedText variant="micro" color="textSecondary" style={styles.totalsLabel}>
            SUBTOTAL
          </ThemedText>
          <ThemedText variant="bodySmallStrong" color="text" style={styles.totalsValue}>
            {fmt(subtotalInPaise)}
          </ThemedText>
        </View>
        <View style={[styles.totalsCell, { alignItems: 'flex-end' }]}>
          <ThemedText variant="micro" color="textSecondary" style={styles.totalsLabel}>
            DELIVERY · SEPARATE
          </ThemedText>
          <ThemedText
            variant="bodySmallStrong"
            style={[styles.totalsValue, { color: isFreeDelivery ? theme.colors.primary : theme.colors.text }]}
          >
            {isFreeDelivery ? 'FREE' : fmt(group.deliveryFeeInPaise)}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    overflow: 'hidden',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  itemsContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: 2,
  },
  addMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: spacing.sm + 1,
    paddingHorizontal: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth * 2,
    borderStyle: 'dashed',
  },
  addMoreText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  minWarn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm + 1,
    paddingHorizontal: spacing.md,
    borderTopWidth: 1,
  },
  minWarnText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 13,
  },
  minWarnBold: {
    fontWeight: '700',
  },
  browseCta: {
    paddingHorizontal: spacing.sm + 1,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    flexShrink: 0,
  },
  browseCtaText: {
    fontSize: 10,
    fontWeight: '700',
    color: palette.white,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  totalsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderTopWidth: 1,
  },
  totalsCell: {
    gap: 2,
  },
  totalsLabel: {
    letterSpacing: 0.06,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  totalsValue: {
    fontWeight: '700',
  },
});

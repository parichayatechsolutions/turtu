/**
 * MultiStoreBillCard
 *
 * Full bill breakdown for a multi-store order:
 *   ─ Item subtotals · Per store  (store emoji + name → amount)
 *   ─ Delivery · One per store    (store name → free/amount)
 *   ─────────────────────────────
 *     Subtotal | Delivery total | Discount (if applied) | GST
 *   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
 *     Grand total          ₹X,XXX
 *     YOU SAVED ₹XXX (if discount)
 *
 * PRD 9.6.2 – explicit per-store breakdown.
 */
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii } from '@/theme';
import type { StoreGroup, AppliedCoupon } from '@/features/local-stores/types/cart-types';

type BillRow = {
  label: string;
  value: string;
  isGreen?: boolean;
  isBold?: boolean;
};

type MultiStoreBillCardProps = {
  storeGroups: StoreGroup[];
  appliedCoupon: AppliedCoupon | null;
};

function fmt(paise: number) {
  return `₹${(paise / 100).toLocaleString('en-IN')}`;
}

function SectionLabel({ children }: { children: string }) {
  const theme = useTheme();
  return (
    <View style={styles.sectionLabelRow}>
      <ThemedText style={[styles.sectionLabelText, { color: theme.colors.textSecondary }]}>
        {children}
      </ThemedText>
      <View style={[styles.sectionLabelLine, { backgroundColor: theme.colors.border }]} />
    </View>
  );
}

function BillLineRow({ label, value, isGreen = false, isBold = false }: BillRow) {
  const theme = useTheme();
  return (
    <View style={styles.billRow}>
      <ThemedText variant="small" color="textSecondary" style={isBold ? styles.bold : undefined}>
        {label}
      </ThemedText>
      <ThemedText
        variant="small"
        style={[
          styles.billValue,
          { color: isGreen ? theme.colors.primary : theme.colors.text },
          isBold && styles.bold,
        ]}
      >
        {value}
      </ThemedText>
    </View>
  );
}

export function MultiStoreBillCard({ storeGroups, appliedCoupon }: MultiStoreBillCardProps) {
  const theme = useTheme();

  // Compute totals
  const storeSubtotals = storeGroups.map((sg) => ({
    ...sg,
    subtotal: sg.items.reduce((s, it) => s + it.unitPriceInPaise * it.qty, 0),
  }));

  const grandSubtotal = storeSubtotals.reduce((s, sg) => s + sg.subtotal, 0);
  const deliveryTotal = storeSubtotals.reduce((s, sg) => s + sg.deliveryFeeInPaise, 0);
  const discount = appliedCoupon ? appliedCoupon.discountInPaise : 0;
  const gst = Math.round((grandSubtotal - discount) * 0.18 + deliveryTotal * 0.05);
  const grandTotal = grandSubtotal + deliveryTotal - discount + gst;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
      {/* Title */}
      <ThemedText style={[styles.title, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
        Bill{' '}
        <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>
          summary
        </ThemedText>
      </ThemedText>

      {/* Per-store subtotals */}
      <SectionLabel>Item subtotals · Per store</SectionLabel>
      {storeSubtotals.map((sg) => (
        <BillLineRow
          key={sg.storeId}
          label={`${sg.emoji} ${sg.name}`}
          value={fmt(sg.subtotal)}
        />
      ))}

      {/* Per-store delivery */}
      <SectionLabel>Delivery · One per store</SectionLabel>
      {storeSubtotals.map((sg) => (
        <BillLineRow
          key={sg.storeId}
          label={`${sg.name.split(' ')[0]} delivery`}
          value={sg.deliveryFeeInPaise === 0 ? 'FREE' : fmt(sg.deliveryFeeInPaise)}
          isGreen={sg.deliveryFeeInPaise === 0}
        />
      ))}

      {/* Divider */}
      <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

      {/* Combined totals */}
      <BillLineRow label="Subtotal" value={fmt(grandSubtotal)} />
      <BillLineRow label="Delivery total" value={deliveryTotal === 0 ? 'FREE' : fmt(deliveryTotal)} isGreen={deliveryTotal === 0} />

      {discount > 0 && (
        <View style={styles.billRow}>
          <ThemedText variant="small" color="textSecondary">
            Discount · {appliedCoupon!.code}
          </ThemedText>
          <ThemedText variant="small" style={[styles.billValue, { color: theme.colors.primary, fontWeight: '700' }]}>
            – {fmt(discount)}
          </ThemedText>
        </View>
      )}

      <BillLineRow label="GST · 18% on items, 5% on delivery" value={fmt(gst)} />

      {/* Grand total */}
      <View style={[styles.grandTotalRow, { borderTopColor: theme.colors.border }]}>
        <View>
          <ThemedText style={[styles.grandTotalLabel, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            Grand total
          </ThemedText>
          {discount > 0 && (
            <View style={[styles.savingsTag, { backgroundColor: theme.colors.successSurface }]}>
              <ThemedText style={[styles.savingsText, { color: theme.colors.primaryHover }]}>
                YOU SAVED {fmt(discount)}
              </ThemedText>
            </View>
          )}
        </View>
        <ThemedText style={[styles.grandTotalValue, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          {fmt(grandTotal)}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: spacing.md,
    letterSpacing: -0.2,
  },
  titleItalic: {
    fontStyle: 'italic',
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  sectionLabelText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  sectionLabelLine: {
    flex: 1,
    height: 1,
  },
  billRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  billValue: {
    fontWeight: '600',
  },
  bold: {
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: spacing.sm,
  },
  grandTotalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    marginTop: spacing.sm,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
  },
  grandTotalLabel: {
    fontSize: 17,
    fontWeight: '500',
  },
  grandTotalValue: {
    fontSize: 26,
    fontWeight: '600',
  },
  savingsTag: {
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginTop: spacing.xs,
    alignSelf: 'flex-start',
  },
  savingsText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});

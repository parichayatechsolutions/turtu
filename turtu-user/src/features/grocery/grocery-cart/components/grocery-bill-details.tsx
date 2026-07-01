/**
 * GroceryBillDetails — matches LB_S03_16_GroceryCart.html bill section.
 *
 * Key changes from food BillDetails:
 *  - "Item total (2.4 kg)" — weight note inline
 *  - "Item-level deals" row for MRP savings
 *  - Dashed top border before "To pay" total
 *  - Charity donation row in gold colour
 *  - Savings banner with lightning icon
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Info } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { GroceryBillBreakdown } from '@/features/grocery/grocery-cart/types/cart';

type BillRowProps = {
  label: React.ReactNode;
  labelNote?: string;      // small grey note next to label e.g. "(2.4 kg)"
  value: string;
  valueColor?: string;
  infoTooltip?: string;
};

function BillRow({ label, labelNote, value, valueColor, infoTooltip }: BillRowProps) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <ThemedText style={{ fontSize: 13, color: theme.colors.steel }}>
          {label}
        </ThemedText>
        {labelNote ? (
          <ThemedText style={{ fontSize: 10, color: theme.colors.steel, marginLeft: spacing.xs }}>
            {labelNote}
          </ThemedText>
        ) : null}
        {infoTooltip ? (
          <Icon icon={Info} size="sm" color={theme.colors.textMuted} accessibilityHint={infoTooltip} />
        ) : null}
      </View>
      <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: valueColor ?? theme.colors.text }}>
        {value}
      </ThemedText>
    </View>
  );
}

type Props = { bill: GroceryBillBreakdown; appliedCoupons?: { code: string }[] };

export function GroceryBillDetails({ bill, appliedCoupons = [] }: Props) {
  const theme = useTheme();

  const fmtInt = (paise: number) =>
    `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const weightNote = bill.totalWeightGrams > 0
    ? `(${bill.totalWeightGrams >= 1000
        ? `${(bill.totalWeightGrams / 1000).toFixed(1)} kg`
        : `${bill.totalWeightGrams} g`})`
    : undefined;

  return (
    <View>
      <BillRow
        label="Item total"
        labelNote={weightNote}
        value={fmtInt(bill.itemTotalInPaise)}
      />

      {bill.couponDiscountInPaise > 0 && (
        <BillRow
          label={`Discount (${appliedCoupons[0]?.code ?? 'APPLIED'})`}
          value={`– ${fmtInt(bill.couponDiscountInPaise)}`}
          valueColor={theme.colors.primary}
        />
      )}

      {bill.itemDiscountInPaise > 0 && (
        <BillRow
          label="Item-level deals"
          value={`– ${fmtInt(bill.itemDiscountInPaise)}`}
          valueColor={theme.colors.primary}
        />
      )}

      {bill.deliveryFree ? (
        <BillRow
          label={<React.Fragment>Delivery fee | <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: theme.colors.steel }}>1.2</ThemedText> km</React.Fragment>}
          value="FREE"
          valueColor={theme.colors.primary}
          infoTooltip="Free delivery on orders above ₹499"
        />
      ) : (
        <BillRow
          label={<React.Fragment>Delivery fee | <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: theme.colors.steel }}>1.2</ThemedText> km</React.Fragment>}
          value={bill.deliveryFeeInPaise > 0 ? fmtInt(bill.deliveryFeeInPaise) : '—'}
        />
      )}

      <BillRow
        label="Handling fee"
        value={fmtInt(bill.platformFeeInPaise)}
        infoTooltip="Small fee to maintain the platform"
      />

      <BillRow
        label="GST"
        value={fmtInt(bill.taxInPaise)}
        infoTooltip="Goods & Services Tax on grocery items"
      />

      {bill.tipInPaise > 0 && (
        <BillRow
          label="Delivery partner tip"
          value={fmtInt(bill.tipInPaise)}
        />
      )}

      {bill.charityAmountInPaise > 0 && (
        <BillRow
          label="Donation · The Hunger Project"
          value={`+ ${fmtInt(bill.charityAmountInPaise)}`}
          valueColor={theme.colors.warning}
        />
      )}

      {/* Dashed divider before total — matches reference */}
      <View style={[styles.dashedDivider, { borderColor: theme.colors.border }]} />

      <View style={styles.totalRow}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          To pay
        </ThemedText>
        <ThemedText variant="h1" style={{ color: theme.colors.text }}>
          {fmtInt(bill.grandTotalInPaise)}
        </ThemedText>
      </View>

      {bill.totalSavingsInPaise > 0 && (
        <View style={[styles.savingsBanner, { backgroundColor: theme.colors.successSurface, borderRadius: theme.radii.md }]}>
          <ThemedText style={{ fontSize: 14 }}>⚡</ThemedText>
          <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: theme.colors.primary }}>
            You're saving{' '}
            <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: theme.colors.primary }}>
        
              {fmtInt(bill.totalSavingsInPaise)}
            </ThemedText>
            {' '}on this order!
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingVertical: 5 },
  rowLeft: {
    flexDirection: 'row', alignItems: 'center',
    gap: spacing.xs, flex: 1, paddingRight: spacing.md },
  dashedDivider: {
    height: 0,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    marginVertical: 10 },
  totalRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingTop: spacing.xs },
  savingsBanner: {
    flexDirection: 'row', alignItems: 'center',
    gap: spacing.sm, padding: spacing.sm, paddingHorizontal: spacing.md, marginTop: spacing.sm } });

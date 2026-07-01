import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Tag } from '@/icons';

import { useAppSelector } from '@/store/hooks';
import { 
  selectGroceryItems, 
  selectGroceryBillBreakdown,
  selectGroceryAppliedCoupons
} from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

import { GroceryTrackingPhase } from '../types';

interface OrderSummaryProps {
  phase: GroceryTrackingPhase;
}

export function GroceryOrderSummary({ phase }: OrderSummaryProps) {
  const theme = useTheme();
  const isCancelled = phase === 'cancelled';
  
  const items = useAppSelector(selectGroceryItems);
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const coupons = useAppSelector(selectGroceryAppliedCoupons);

  const itemCount = bill.itemCount || 0;
  
  const totalWeightGrams = bill.totalWeightGrams || 0;
  
  const weightString = totalWeightGrams > 0 
    ? (totalWeightGrams >= 1000 ? `${(totalWeightGrams / 1000).toFixed(1)} kg` : `${totalWeightGrams} g`)
    : 'Unknown weight';

  const coupon = coupons && coupons.length > 0 ? coupons[0] : null;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.backdrop }]}>
      <View style={styles.header}>
        <ThemedText style={[styles.title, { color: theme.colors.text }]}>Order summary</ThemedText>
        <Pressable hitSlop={8}>
          <ThemedText style={[styles.action, { color: theme.colors.primary }]}>View full →</ThemedText>
        </Pressable>
      </View>

      <ThemedText style={[styles.meta, { color: theme.colors.textSecondary }]}>
        {itemCount} items · {weightString} · Paid via <ThemedText style={{ fontWeight: '600', color: theme.colors.text }}>UPI</ThemedText>
      </ThemedText>

      {coupon && (
        <View style={styles.couponRow}>
          <View style={styles.couponLabel}>
            <Icon icon={Tag} size={12} color={theme.colors.success} />
            <ThemedText style={[styles.couponCode, { color: theme.colors.success }]}>{coupon.code} applied</ThemedText>
          </View>
          <ThemedText style={[styles.couponDiscount, { color: theme.colors.success }]}>-₹{Math.round(coupon.discountInPaise / 100)}</ThemedText>
        </View>
      )}

      {isCancelled && (
        <View style={[styles.totalRow, { borderTopColor: theme.colors.border, paddingTop: 10, marginTop: 10 }]}>
          <ThemedText style={[styles.totalLabel, { color: theme.colors.text }]}>Full refund</ThemedText>
          <ThemedText style={[styles.totalValue, { color: theme.colors.success }]}>-₹{Math.round(bill.grandTotalInPaise / 100)}</ThemedText>
        </View>
      )}

      <View style={[styles.totalRow, { borderTopColor: theme.colors.border }]}>
        <ThemedText style={[styles.totalLabel, { color: theme.colors.text }]}>Grand Total</ThemedText>
        <ThemedText style={[styles.totalValue, { color: theme.colors.text }]}>₹{isCancelled ? 0 : Math.round(bill.grandTotalInPaise / 100)}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
  },
  action: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  meta: {
    fontSize: 11,
    lineHeight: 16,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  couponLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  couponCode: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  couponDiscount: {
    fontSize: 12,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 10,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  totalValue: {
    fontFamily: 'Fraunces',
    fontSize: 18,
    fontWeight: '600',
  }
});

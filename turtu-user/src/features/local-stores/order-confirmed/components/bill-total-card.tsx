import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';

type Props = {
  totalPaidInPaise: number;
  totalTipInPaise: number;
  refundedInPaise: number;
  storesCount: number;
  rejectedCount: number;
  onPress: () => void;
  isCOD?: boolean;
};

export function BillTotalCard({ totalPaidInPaise, totalTipInPaise, refundedInPaise, storesCount, rejectedCount, onPress, isCOD }: Props) {
  const theme = useTheme();

  const isRefunded = rejectedCount > 0;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: pressed ? theme.colors.background : 'white' }]}>
      <View style={styles.textCol}>
        <ThemedText style={styles.label}>{isCOD ? 'CASH ON DELIVERY' : 'PAID VIA UPI'}</ThemedText>
        <ThemedText variant="h1" style={styles.amount}>₹{(totalPaidInPaise / 100).toFixed(0)}</ThemedText>
        
        {isRefunded ? (
          <ThemedText style={[styles.meta, { color: isCOD ? theme.colors.success : theme.colors.warning }]}>
            {isCOD ? `₹${(refundedInPaise / 100).toFixed(0)} removed from bill` : `Refund of ₹${(refundedInPaise / 100).toFixed(0)} initiated`} · {storesCount - rejectedCount} stores proceeding
          </ThemedText>
        ) : (
          <ThemedText style={[styles.meta, { color: theme.colors.primary }]}>
            {storesCount} stores · Tip ₹{(totalTipInPaise / 100).toFixed(0)} · Saved ₹150
          </ThemedText>
        )}
      </View>
      <Icon icon={ChevronRight} size={20} color={theme.colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  textCol: {
    flex: 1,
  },
  label: {
    fontSize: 9,
    color: '#5C8198',
    letterSpacing: 0.8,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  amount: {
    fontSize: 22,
    marginTop: 2,
  },
  meta: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
});

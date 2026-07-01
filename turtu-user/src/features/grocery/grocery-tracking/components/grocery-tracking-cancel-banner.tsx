import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, XCircle } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { GroceryTrackingPhase } from '../types';

interface CancelBannerProps {
  phase: GroceryTrackingPhase;
}

export function GroceryTrackingCancelBanner({ phase }: CancelBannerProps) {
  const theme = useTheme();
  const bill = useAppSelector(selectGroceryBillBreakdown);

  if (phase !== 'cancelled') return null;

  return (
    <View style={[styles.banner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.danger }]}>
        <Icon icon={XCircle} size={16} color={theme.colors.primaryOn} />
      </View>
      <View style={styles.textWrap}>
        <ThemedText style={[styles.title, { color: theme.colors.danger }]}>Order cancelled</ThemedText>
        <ThemedText style={[styles.desc, { color: theme.colors.danger }]}>
          You cancelled at 9:43 AM · <ThemedText style={{ fontWeight: '700', color: theme.colors.danger }}>₹{Math.round(bill.grandTotalInPaise / 100)} will be refunded</ThemedText> to UPI in 2-3 business days.
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginHorizontal: 12,
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  desc: {
    fontSize: 11,
    lineHeight: 16,
  }
});

import { View, StyleSheet } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { ArrowRight } from '@/icons';
import { useTheme } from '@/theme';

type Props = {
  bill: {
    grandTotalInPaise: number;
    totalSavingsInPaise: number;
    belowMinimum: boolean;
    shortfallInPaise: number;
  };
  appliedCoupons: any[];
  isCheckoutDisabled: boolean;
  onPlaceOrder: () => void;
};

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function CartActionBar({ bill, appliedCoupons, isCheckoutDisabled, onPlaceOrder }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const fmtRupees = (paise: number) =>
    `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <View
      style={[
        styles.actionBar,
        {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          paddingBottom: Math.max(16, insets.bottom + 8),
          ...theme.shadows.sheet,
        },
      ]}
    >
      <Row align="center" gap="md">
        <View style={styles.totalBlock}>
          <ThemedText variant="caption" color="textMuted" style={styles.totalLabel}>
            TOTAL
          </ThemedText>
          <ThemedText variant="h1" color="text">
            {fmtRupees(bill.grandTotalInPaise)}
          </ThemedText>
          {appliedCoupons.length > 0 && bill.totalSavingsInPaise > 0 ? (
            <ThemedText
              variant="caption"
              style={{ color: theme.colors.primary, fontWeight: '700', marginTop: 2 }}
            >
              SAVED {fmtRupees(bill.totalSavingsInPaise)}
            </ThemedText>
          ) : null}
        </View>

        <Button
          title={
            bill.belowMinimum
              ? `Add ₹${bill.shortfallInPaise / 100} more`
              : 'Proceed to Checkout'
          }
          variant="ink"
          size="lg"
          disabled={isCheckoutDisabled}
          onPress={onPlaceOrder}
          rightIcon={ArrowRight}
          style={{ flex: 1, height: 52 }}
          accessibilityLabel={
            bill.belowMinimum
              ? `Add ₹${bill.shortfallInPaise / 100} more to reach minimum`
              : 'Proceed to checkout'
          }
        />
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  actionBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  totalBlock: {
    flexShrink: 0,
  },
  totalLabel: {
    letterSpacing: 0.06,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
});

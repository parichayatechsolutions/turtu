/**
 * BillDetails
 *
 * Itemised bill breakdown card. All values are passed in paise and converted
 * to rupees here for display. Rows are conditionally shown — e.g. the free
 * delivery row swaps with the paid row, surge/small-order fees appear only
 * when applicable.
 */
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Info, Zap } from '@/icons';
import { useTheme } from '@/theme';
import type { BillBreakdown } from '@/features/cart/types';

type BillRowProps = {
  label: string;
  value: string;
  /** Optional colour override for value (e.g. green for discount, gold for surge) */
  valueColor?: string;
  labelColor?: string;
  infoTooltip?: string;
};

function BillRow({ label, value, valueColor, labelColor, infoTooltip }: BillRowProps) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <View style={styles.rowLabel}>
        <ThemedText
          variant="body"
          style={{ color: labelColor ?? theme.colors.textMuted }}
        >
          {label}
        </ThemedText>
        {infoTooltip ? (
          // Info icon — tooltip text accessible via accessibilityHint
          <Icon
            icon={Info}
            size="sm"
            color={theme.colors.textMuted}
            accessibilityHint={infoTooltip}
          />
        ) : null}
      </View>
      <ThemedText
        variant="bodyStrong"
        style={{ color: valueColor ?? theme.colors.text }}
      >
        {value}
      </ThemedText>
    </View>
  );
}

type Props = {
  bill: BillBreakdown;
};

export function BillDetails({ bill }: Props) {
  const theme = useTheme();

  const fmt = (paise: number) =>
    `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <View style={{ gap: 0 }}>
      <BillRow label="Item total" value={fmt(bill.itemTotalInPaise)} />

      {bill.couponDiscountInPaise > 0 ? (
        <BillRow
          label="Coupon discount"
          value={`− ${fmt(bill.couponDiscountInPaise)}`}
          valueColor={theme.colors.primary}
          labelColor={theme.colors.primary}
        />
      ) : null}

      {bill.deliveryFree ? (
        <BillRow
          label="Delivery fee"
          value="FREE"
          valueColor={theme.colors.primary}
          infoTooltip="Free delivery on orders above ₹349"
        />
      ) : (
        <BillRow
          label="Delivery fee · 1.2 km"
          value={fmt(bill.deliveryFeeInPaise)}
        />
      )}

      {bill.surgeFeeInPaise > 0 ? (
        <BillRow
          label="Surge fee"
          value={`+ ${fmt(bill.surgeFeeInPaise)}`}
          valueColor={theme.colors.warning}
          infoTooltip="Higher demand than usual in your area"
        />
      ) : null}

      {bill.smallOrderFeeInPaise > 0 ? (
        <BillRow
          label="Small order fee"
          value={`+ ${fmt(bill.smallOrderFeeInPaise)}`}
          infoTooltip="Applied on orders below ₹149"
        />
      ) : null}

      <BillRow label="Platform fee" value={fmt(bill.platformFeeInPaise)} />
      <BillRow label="Packaging" value={fmt(bill.packagingInPaise)} />
      <BillRow
        label="GST and restaurant charges"
        value={fmt(bill.taxInPaise)}
      />

      {bill.tipInPaise > 0 ? (
        <BillRow
          label="Delivery partner tip"
          value={fmt(bill.tipInPaise)}
          valueColor={theme.colors.primary}
        />
      ) : null}

      <View style={{ height: 1, backgroundColor: theme.colors.border, marginVertical: 8 }} />
      <View style={styles.totalRow}>
        <ThemedText variant="h3" color="text">
          To pay
        </ThemedText>
        <ThemedText
          variant="h1"
          color="text"
          style={{ fontFamily: 'Fraunces_500Medium' }}
        >
          {fmt(bill.grandTotalInPaise)}
        </ThemedText>
      </View>

      {bill.couponDiscountInPaise > 0 ? (
        <View
          style={[
            styles.savingsBanner,
            {
              backgroundColor: theme.colors.successSurface,
              borderRadius: theme.radii.md,
              marginTop: 8,
            },
          ]}
        >
          <Icon icon={Zap} size="sm" color={theme.colors.primary} />
          <ThemedText variant="small" style={{ color: theme.palette.pine }}>
            You saved{' '}
            <ThemedText variant="small" style={{ color: theme.palette.pine, fontWeight: '700' }}>
              {fmt(bill.totalSavingsInPaise)}
            </ThemedText>{' '}
            on this order!
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  rowLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  savingsBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
  },
});

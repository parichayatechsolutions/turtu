import React from 'react';
import { View } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing } from '@/theme';
import { useAppSelector } from '@/store/hooks';
import { selectGroceryCheckoutBill, selectCheckoutStep } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { selectGroceryItemCount } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

export function GroceryBillSummaryCard() {
  const theme = useTheme();
  const bill = useAppSelector(selectGroceryCheckoutBill);
  const currentStep = useAppSelector(selectCheckoutStep);
  const itemCount = useAppSelector(selectGroceryItemCount);

  const fmtRupees = (paise: number) =>
    `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const weightKg = (bill.totalWeightGrams / 1000).toFixed(1);

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      {/* Header */}
      <Row align="center" justify="space-between" style={{ marginBottom: spacing.md }}>
        <ThemedText variant="bodyStrong" color="text" style={{ fontSize: 12 }}>
          {currentStep === 1 ? `Order summary · ${itemCount} items · ${weightKg} kg` : 'Bill summary'}
        </ThemedText>
        {currentStep === 1 && (
          <ThemedText variant="small" color="primary" style={{ fontWeight: '700' }}>
            View
          </ThemedText>
        )}
      </Row>

      {/* Item total */}
      <BillRow
        label={currentStep === 2 ? `Item total · ${weightKg} kg` : 'Item total'}
        value={fmtRupees(bill.itemTotalInPaise)}
        theme={theme}
      />

      {/* Coupon savings */}
      {bill.couponDiscountInPaise > 0 && (
        <BillRow
          label={currentStep === 1 ? 'Coupon (FRESH100) + deals' : 'Coupon + deals'}
          value={`– ${fmtRupees(bill.couponDiscountInPaise)}`}
          valueColor={theme.colors.primary}
          theme={theme}
        />
      )}

      {/* Delivery fee */}
      <BillRow
        label={currentStep === 2 ? `Delivery fee · ${weightKg} kg` : 'Delivery fee'}
        value={bill.deliveryFree ? 'FREE' : fmtRupees(bill.deliveryFeeInPaise)}
        valueColor={bill.deliveryFree ? theme.colors.primary : undefined}
        theme={theme}
      />

      {/* Handling fee */}
      <BillRow
        label="Handling fee"
        value={fmtRupees(bill.handlingFeeInPaise)}
        theme={theme}
      />

      {/* Heavy order charge — dynamically injected only when weight > 10 kg */}
      {bill.heavyOrderChargeInPaise > 0 && (
        <BillRow
          label="Heavy order charge (>10 kg)"
          value={fmtRupees(bill.heavyOrderChargeInPaise)}
          valueColor={theme.colors.warning}
          theme={theme}
        />
      )}

      {/* Taxes & other charges */}
      <BillRow
        label={currentStep === 1 ? 'Handling · GST · Tip' : 'Platform · GST · Tip'}
        value={fmtRupees(bill.taxInPaise + bill.platformFeeInPaise + bill.tipInPaise)}
        theme={theme}
      />

      {/* Dashed separator */}
      <View style={{ height: 1.5, overflow: 'hidden', marginVertical: 10 }}>
        <View style={{ height: 3, borderWidth: 1.5, borderStyle: 'dashed', borderColor: theme.colors.border }} />
      </View>

      {/* Total */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <ThemedText variant="h3" color="text">
          {currentStep === 1 ? 'To pay' : 'Final amount'}
        </ThemedText>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText variant="h2" color="text">
            {fmtRupees(bill.checkoutGrandTotalInPaise)}
          </ThemedText>
          {bill.totalSavingsInPaise > 0 && (
            <ThemedText
              variant="caption"
              color="primary"
              style={{ fontWeight: '700', fontSize: 10, marginTop: 2 }}
            >
              SAVED {fmtRupees(bill.totalSavingsInPaise)}
            </ThemedText>
          )}
        </View>
      </View>
    </Card>
  );
}

// ── Helper component ────────────────────────────────────────────────────────

function BillRow({
  label,
  value,
  valueColor,
  theme }: {
  label: string;
  value: string;
  valueColor?: string;
  theme: any;
}) {
  return (
    <Row align="center" justify="space-between" style={{ paddingVertical: spacing.xs }}>
      <ThemedText variant="small" color="textSecondary" style={{ fontSize: 12 }}>
        {label}
      </ThemedText>
      <ThemedText
        variant="smallStrong" style={{
          color: valueColor ?? theme.colors.text,
          textTransform: value === 'FREE' ? 'uppercase' : undefined }}
      >
        {value}
      </ThemedText>
    </Row>
  );
}

import React from 'react';
import { View, Pressable } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type Props = {
  currentStep: 1 | 2;
  itemCount: number;
  subtotalInPaise: number;
  couponDiscountInPaise: number;
  deliveryFeeInPaise: number;
  taxesAndChargesInPaise: number;
  totalToPayInPaise: number;
};

export function BillSummaryCard({ currentStep, itemCount, subtotalInPaise, couponDiscountInPaise, deliveryFeeInPaise, taxesAndChargesInPaise, totalToPayInPaise }: Props) {
  const theme = useTheme();
  const fmtRupees = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      {currentStep === 1 ? (
        <Row align="center" justify="space-between" style={{ marginBottom: 12 }}>
          <ThemedText variant="bodyStrong" color="text">Order summary · {itemCount} items</ThemedText>
          <Pressable>
            <ThemedText variant="small" color="primary" style={{ fontWeight: '700' }}>View details</ThemedText>
          </Pressable>
        </Row>
      ) : (
        <ThemedText variant="bodyStrong" color="text" style={{ marginBottom: 12 }}>Bill summary</ThemedText>
      )}
      
      <Row align="center" justify="space-between" style={{ marginBottom: 8 }}>
        <ThemedText variant="small" color="textSecondary">Item total</ThemedText>
        <ThemedText variant="small" color="text" style={{ fontWeight: '600' }}>{fmtRupees(subtotalInPaise)}</ThemedText>
      </Row>
      <Row align="center" justify="space-between" style={{ marginBottom: 8 }}>
        <ThemedText variant="small" color="textSecondary">
          Coupon discount {currentStep === 1 && '(NEW50 + MEGHANA20)'}
        </ThemedText>
        <ThemedText variant="small" color="primary" style={{ fontWeight: '600' }}>- {fmtRupees(couponDiscountInPaise)}</ThemedText>
      </Row>
      <Row align="center" justify="space-between" style={{ marginBottom: 8 }}>
        <ThemedText variant="small" color="textSecondary">Delivery fee</ThemedText>
        <ThemedText variant="small" color="primary" style={{ fontWeight: '600', textTransform: 'uppercase' }}>
          {deliveryFeeInPaise === 0 ? 'FREE' : fmtRupees(deliveryFeeInPaise)}
        </ThemedText>
      </Row>
      <Row align="center" justify="space-between" style={{ marginBottom: 12 }}>
        <ThemedText variant="small" color="textSecondary">{currentStep === 1 ? 'Taxes & other charges' : 'Platform · Packaging · GST'}</ThemedText>
        <ThemedText variant="small" color="text" style={{ fontWeight: '600' }}>{fmtRupees(taxesAndChargesInPaise)}</ThemedText>
      </Row>

      <View style={{ height: 1.5, overflow: 'hidden', marginBottom: 12 }}>
        <View style={{ height: 3, borderWidth: 1.5, borderStyle: 'dashed', borderColor: theme.colors.border }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <ThemedText variant="h3" color="text">{currentStep === 1 ? 'To pay' : 'Final amount'}</ThemedText>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText variant="h2" color="text">{fmtRupees(totalToPayInPaise)}</ThemedText>
          {couponDiscountInPaise > 0 && (
            <ThemedText variant="caption" color="primary" style={{ fontWeight: '700', fontSize: 10, marginTop: 2 }}>SAVED {fmtRupees(couponDiscountInPaise)}</ThemedText>
          )}
        </View>
      </View>
    </Card>
  );
}

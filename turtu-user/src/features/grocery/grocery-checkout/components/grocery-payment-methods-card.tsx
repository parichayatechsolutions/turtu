import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, CreditCard, Store, Wallet, IndianRupee, ChevronRight, AlertTriangle } from '@/icons';
import { useTheme, type ColorToken, palette, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectSelectedPayment, selectIsCodDisabled } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { setPaymentMethod } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import type { GroceryPaymentMethod } from '@/features/grocery/grocery-checkout/types';
import { MOCK_GATEWAY_STATUSES } from '@/features/grocery/grocery-checkout/constants';
import { useToast } from '@/components/ui/toast';

const PAYMENT_OPTIONS: Array<{
  id: GroceryPaymentMethod;
  title: string;
  desc: string;
  type?: 'text';
  text?: string;
  icon?: any;
  bg: string;
  color: string;
  recommended?: boolean;
}> = [
  {
    id: 'upi',
    title: 'UPI',
    desc: '9876543210@paytm',
    type: 'text',
    text: 'UPI',
    bg: palette.upiBg,
    color: palette.upiText,
    recommended: true },
  {
    id: 'card',
    title: 'Credit / Debit Cards',
    desc: 'HDFC •••• 4521',
    icon: CreditCard,
    bg: palette.cardBg,
    color: palette.black },
  {
    id: 'netbanking',
    title: 'Net Banking',
    desc: 'All major Indian banks',
    icon: Store,
    bg: palette.sage,
    color: palette.white },
  {
    id: 'wallet',
    title: 'Wallets',
    desc: 'Paytm, PhonePe, Mobikwik',
    icon: Wallet,
    bg: palette.slate,
    color: palette.white },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    desc: 'Pay in cash when your order arrives',
    icon: IndianRupee,
    bg: palette.codBg,
    color: palette.codText },
];

export function GroceryPaymentMethodsCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const selectedPayment = useAppSelector(selectSelectedPayment);
  const isCodDisabled = useAppSelector(selectIsCodDisabled);

  const gatewayMap = Object.fromEntries(
    MOCK_GATEWAY_STATUSES.map((g) => [g.method, g]),
  );

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: spacing.lg }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={CreditCard} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text">Pay with</ThemedText>
      </Row>

      {PAYMENT_OPTIONS.map((pay) => {
        const isSelected = selectedPayment === pay.id;
        const disabled = pay.id === 'cod' && isCodDisabled;
        const gateway = gatewayMap[pay.id];
        const hasWarning = gateway?.highFailureRate;

        const handlePress = () => {
          if (disabled) {
            toast.show('COD not available for orders above ₹2,000', 'error');
            return;
          }
          dispatch(setPaymentMethod(pay.id));
        };

        return (
          <Pressable
            key={pay.id}
            onPress={handlePress}
            style={[
              styles.payRow,
              {
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface,
                opacity: disabled ? 0.55 : 1 },
            ]}
          >
            <Row align="center" gap="md">
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface },
                ]}
              >
                {isSelected && (
                  <View style={{ width: 8, height: 8, borderRadius: radii.xs, backgroundColor: theme.colors.primaryOn }} />
                )}
              </View>
              <View style={[styles.payIcon, { backgroundColor: pay.bg }]}>
                {pay.type === 'text' ? (
                  <ThemedText variant="captionStrong" style={{ color: pay.color, fontSize: 12 }}>
                    {pay.text}
                  </ThemedText>
                ) : (
                  <Icon icon={pay.icon!} size="sm" color={pay.color} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Row align="center" gap="sm">
                  <ThemedText variant="bodyStrong" color="text" style={{ fontSize: 13 }}>
                    {pay.title}
                  </ThemedText>
                  {pay.recommended && (
                    <View style={{ backgroundColor: theme.colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: radii.xs }}>
                      <ThemedText variant="captionStrong" style={{ color: theme.colors.primaryOn, fontSize: 9 }}>
                        RECOMMENDED
                      </ThemedText>
                    </View>
                  )}
                </Row>
                <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                  <ThemedText variant="caption" color="text" style={{ fontWeight: '600' }}>
                    {pay.desc}
                  </ThemedText>
                </ThemedText>
                {disabled && (
                  <ThemedText variant="caption" color="danger" style={{ marginTop: 2, fontWeight: '600', fontSize: 10 }}>
                    COD unavailable for orders above ₹2,000
                  </ThemedText>
                )}
                {hasWarning && (
                  <Row align="center" gap="xs" style={{ marginTop: spacing.xs }}>
                    <Icon icon={AlertTriangle} size={12} color={theme.colors.warning} />
                    <ThemedText variant="captionStrong" style={{ color: theme.colors.warning, fontSize: 10 }}>
                      {gateway?.message}
                    </ThemedText>
                  </Row>
                )}
              </View>
              <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
            </Row>
          </Pressable>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  payRow: { borderWidth: 1.5, borderRadius: radii.card, padding: 14, marginBottom: spacing.sm },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  payIcon: { width: 40, height: 40, borderRadius: radii.lg, alignItems: 'center', justifyContent: 'center' } });

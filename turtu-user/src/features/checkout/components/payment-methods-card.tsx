import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, CreditCard, Store, Wallet, IndianRupee, Check, ChevronRight } from '@/icons';
import { useTheme, palette } from '@/theme';
import { PaymentMethod } from '@/features/checkout/types';

type Props = {
  selectedPayment: PaymentMethod;
  setSelectedPayment: (method: PaymentMethod) => void;
  isCodDisabled: boolean;
};

export function PaymentMethodsCard({ selectedPayment, setSelectedPayment, isCodDisabled }: Props) {
  const theme = useTheme();

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: 16 }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={CreditCard} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text">Pay with</ThemedText>
      </Row>

      {[
        { id: 'upi', title: 'UPI', desc: '9876543210@paytm · 1 saved', type: 'text', text: 'UPI', bg: palette.upiBg, color: palette.upiText, recommended: true },
        { id: 'card', title: 'Credit / Debit Cards', desc: 'HDFC •••• 4521 · 2 saved', icon: CreditCard, bg: palette.cardBg, color: palette.black },
        { id: 'netbanking', title: 'Net Banking', desc: 'All major Indian banks supported', icon: Store, bg: palette.sage, color: palette.white },
        { id: 'wallet', title: 'Wallets', desc: 'Paytm, PhonePe, Mobikwik', icon: Wallet, bg: palette.slate, color: palette.white },
        { id: 'cod', title: 'Cash on Delivery', desc: 'Pay in cash when order arrives', icon: IndianRupee, bg: palette.codBg, color: palette.codText },
      ].map(pay => {
        const isSelected = selectedPayment === pay.id;
        const disabled = pay.id === 'cod' && isCodDisabled;

        return (
          <Pressable
            key={pay.id}
            onPress={() => !disabled && setSelectedPayment(pay.id as PaymentMethod)}
            style={[
              styles.addressRow,
              { 
                borderColor: isSelected ? theme.colors.primary : theme.colors.border, 
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.background,
                opacity: disabled ? 0.5 : 1
              }
            ]}
          >
            <Row align="center" gap="md">
              <View style={[styles.radio, { borderColor: isSelected ? theme.colors.primary : theme.colors.border, backgroundColor: isSelected ? theme.colors.primary : theme.colors.background }]}>
                {isSelected && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.primaryOn }} />}
              </View>
              <View style={[styles.cardIconWrap, { backgroundColor: pay.bg, width: 40, height: 40, borderRadius: 10 }]}>
                {pay.type === 'text' ? (
                  <ThemedText variant="caption" style={{ color: pay.color, fontWeight: '800' }}>{pay.text}</ThemedText>
                ) : (
                  <Icon icon={pay.icon!} size="sm" color={pay.color} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Row align="center" gap="sm">
                  <ThemedText variant="bodyStrong" color="text">{pay.title}</ThemedText>
                  {pay.recommended && (
                    <View style={{ backgroundColor: theme.colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                      <ThemedText variant="caption" style={{ color: theme.colors.primaryOn, fontWeight: '700', fontSize: 10 }}>RECOMMENDED</ThemedText>
                    </View>
                  )}
                </Row>
                <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                  <ThemedText variant="caption" color="text" style={{ fontWeight: '600' }}>{pay.desc.split('·')[0]}</ThemedText>
                  {pay.desc.includes('·') ? ' · ' + pay.desc.split('·')[1].trim() : ''}
                </ThemedText>
                {disabled && (
                  <ThemedText variant="caption" color="danger" style={{ marginTop: 2, fontWeight: '600' }}>
                    Not available for orders above ₹2,000
                  </ThemedText>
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
  cardIconWrap: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  addressRow: { borderWidth: 1.5, borderRadius: 12, padding: 12, marginBottom: 12 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
});

import { StyleSheet, View } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Card } from '@/components/layout';
import { Icon, CreditCard, IndianRupee } from '@/icons';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

type Props = {
  order: OrderConfirmed;
};

export function PaymentCard({ order }: Props) {
  const theme = useTheme();
  const { payment, status } = order;
  const isCod = payment.method === 'cod';
  const isPending = isCod || status === 'waiting';

  // Icon box gradient colours
  const iconBg = isCod
    ? { from: theme.palette.codBg, to: theme.palette.codText }
    : { from: theme.palette.upiBg, to: theme.palette.upiText };

  const payLabel = isCod ? 'Pay on delivery' : payment.method === 'upi' ? 'Paid via UPI' : 'Paid via Card';

  return (
    <Card padding="md" radius="cardLg" style={{ marginTop: spacing.md }}>
      <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
        PAYMENT
      </ThemedText>

      <Row align="center" gap="sm">
        <View style={[styles.iconBox, { backgroundColor: iconBg.from }]}>
          <Icon
            icon={isCod ? IndianRupee : CreditCard}
            size="sm"
            color={isCod ? theme.palette.codText : theme.palette.upiText}
            strokeWidth={2.2}
          />
        </View>

        <View style={{ flex: 1 }}>
          <ThemedText variant="small" color="textSecondary">{payLabel}</ThemedText>
          <ThemedText variant="smallStrong">{payment.identifier}</ThemedText>
        </View>

        <ThemedText
          variant="h2"
          style={[
            styles.amount,
            isPending && { color: theme.palette.gold },
          ]}
        >
          ₹{payment.totalAmount.toLocaleString('en-IN')}
        </ThemedText>
      </Row>

      {isCod && (
        <View
          style={[
            styles.codCallout,
            {
              backgroundColor: theme.palette.warningSurface,
              borderColor: theme.palette.warningBorder,
            },
          ]}
        >
          <Icon icon={IndianRupee} size={14} color={theme.palette.gold} strokeWidth={2.2} />
          <ThemedText variant="small" style={{ flex: 1, color: theme.palette.brownAlert, lineHeight: 18 }}>
            <ThemedText variant="smallStrong" style={{ color: theme.palette.brownAlert }}>
              Pay ₹{payment.totalAmount.toLocaleString('en-IN')} in cash{' '}
            </ThemedText>
            when your order arrives. Keep exact change ready if possible.
          </ThemedText>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 36, height: 36,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  amount: {
    fontSize: 17,
    flexShrink: 0,
  },
  codCallout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radii.card,
    padding: spacing.sm,
    marginTop: spacing.sm,
  },
});

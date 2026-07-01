import { StyleSheet, View } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Card } from '@/components/layout';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

type Props = {
  order: OrderConfirmed;
};

export function OrderSummaryCard({ order }: Props) {
  const theme = useTheme();

  const total = order.payment.totalAmount;

  return (
    <Card padding="md" radius="cardLg" style={{ marginTop: spacing.md }}>
      <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
        YOUR ORDER
      </ThemedText>

      <Row align="center" gap="md" style={{ paddingBottom: spacing.md }}>
        <View style={[styles.restaurantImg, { backgroundColor: theme.palette.allert }]}>
          <ThemedText style={{ fontSize: 22 }}>🍛</ThemedText>
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="bodyStrong">{order.restaurantName}</ThemedText>
          <ThemedText variant="small" color="textSecondary">
            {order.restaurantCuisine} · {order.restaurantLocation}
          </ThemedText>
        </View>
        <ThemedText variant="h2" style={{ fontSize: 17 }}>
          ₹{total.toLocaleString('en-IN')}
        </ThemedText>
      </Row>

      <View style={{ height: 0, borderWidth: 1, borderStyle: 'dashed', borderColor: theme.colors.divider, marginVertical: theme.spacing.md }} />

      <View style={styles.itemList}>
        {order.items.map((item) => (
          <Row key={item.id} justify="space-between" align="flex-start" style={styles.itemLine}>
            <ThemedText variant="small" color="textSecondary" style={{ flex: 1 }}>
              {item.qty} ×{' '}
              <ThemedText variant="small">{item.name}</ThemedText>
              {item.customisationLabel ? (
                <ThemedText variant="smallStrong"> ({item.customisationLabel})</ThemedText>
              ) : null}
            </ThemedText>
            <ThemedText variant="small" color="textSecondary">
              ₹{(item.price * item.qty).toLocaleString('en-IN')}
            </ThemedText>
          </Row>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  restaurantImg: {
    width: 44, height: 44,
    borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  itemList: { gap: spacing.xs },
  itemLine: { paddingVertical: 2 },
});

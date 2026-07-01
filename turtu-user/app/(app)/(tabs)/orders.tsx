import { Screen, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ShoppingBag } from '@/icons';

export default function OrdersScreen() {
  return (
    <Screen>
      <Stack gap="md" align="center" justify="center" style={{ flex: 1 }}>
        <Icon icon={ShoppingBag} color="textMuted" size="2xl" />
        <ThemedText variant="h2">No orders yet</ThemedText>
        <ThemedText variant="body" color="textSecondary">
          When you place an order, it&apos;ll show up here.
        </ThemedText>
      </Stack>
    </Screen>
  );
}
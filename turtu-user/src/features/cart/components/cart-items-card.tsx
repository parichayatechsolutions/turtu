import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, ChevronRight } from '@/icons';
import { useTheme } from '@/theme';
import { CartItemRow } from '@/features/cart/components/cart-item-row';
import type { CartItem } from '@/features/cart/types';

type Props = {
  items: CartItem[];
  itemCount: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemoveUnavailable: (id: string) => void;
  onAddMoreItems: () => void;
};

export function CartItemsCard({
  items,
  itemCount,
  onIncrement,
  onDecrement,
  onRemoveUnavailable,
  onAddMoreItems,
}: Props) {
  const theme = useTheme();

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" justify="space-between" style={{ marginBottom: 12 }}>
        <Row align="center" gap="sm">
          <ThemedText variant="bodyStrong" color="text">
            Items
          </ThemedText>
          <View
            style={[
              styles.countBadge,
              { backgroundColor: theme.colors.background, borderRadius: theme.radii.pill },
            ]}
          >
            <ThemedText variant="caption" color="textMuted">
              {itemCount} item{itemCount === 1 ? '' : 's'}
            </ThemedText>
          </View>
        </Row>
      </Row>

      {items.length === 0 ? null : (
        items.map((item, index) => (
          <CartItemRow
            key={item.id}
            item={item}
            isLast={index === items.length - 1}
            onIncrement={() => onIncrement(item.id)}
            onDecrement={() => onDecrement(item.id)}
            onRemove={() => onRemoveUnavailable(item.id)}
          />
        ))
      )}

      <Pressable
        onPress={onAddMoreItems}
        style={({ pressed }) => [
          styles.addMoreBtn,
          {
            borderColor: theme.colors.border,
            borderRadius: theme.radii.card,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        accessibilityLabel="Add more items from this restaurant"
      >
        <View
          style={[
            styles.addMoreIcon,
            {
              backgroundColor: theme.colors.background,
              borderRadius: theme.radii.md,
            },
          ]}
        >
          <Icon icon={Plus} size="sm" color={theme.colors.steel} strokeWidth={2.4} />
        </View>
        <ThemedText variant="bodyStrong" color="textSecondary" style={{ flex: 1 }}>
          Add more items
        </ThemedText>
        <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 1,
  },
  addMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    padding: 12,
    marginTop: 10,
  },
  addMoreIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

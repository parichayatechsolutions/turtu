import { View, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Stack, Row } from '@/components/layout';
import { Icon, RotateCw } from '@/icons';

interface OrderHistory {
  id: string;
  recency: string; // e.g. "2 DAYS AGO"
  itemCount: number;
  amount: number;
  itemsAvailable: number;
}

interface GroceryBuyAgainProps {
  orders: OrderHistory[];
  onReorder: (order: OrderHistory) => void;
}

export function GroceryBuyAgain({ orders, onReorder }: GroceryBuyAgainProps) {
  const theme = useTheme();
  const router = useRouter();

  if (!orders || orders.length === 0) return null;

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <Row justify="space-between" align="center" style={{ paddingHorizontal: theme.spacing.md, marginBottom: theme.spacing.sm }}>
        <ThemedText variant="h2">
          Buy <ThemedText variant="h2" style={{ color: theme.colors.primary, fontFamily: theme.typography.displayItalic.fontFamily }}>again</ThemedText>
        </ThemedText>
        <Pressable hitSlop={8} onPress={() => {
          router.push('/(app)/(tabs)/orders' as any);
        }}>
          <ThemedText variant="label" style={{ color: theme.colors.primary }}>View all</ThemedText>
        </Pressable>
      </Row>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: theme.spacing.md, gap: theme.spacing.sm }}>
        {orders.map(order => (
          <Pressable
            key={order.id}
            style={({ pressed }) => ({
              width: 200,
              backgroundColor: theme.colors.surface,
              borderRadius: 14,
              padding: 10,
              shadowColor: theme.colors.text,
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.04,
              shadowRadius: 6,
              elevation: 2,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <View style={{ width: 36, height: 36, backgroundColor: theme.colors.successSurface, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
                <Icon icon={RotateCw} size="sm" color="primary" />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="label" style={{ fontSize: 10, color: theme.colors.textSecondary, letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 1 }}>
                  {order.recency}
                </ThemedText>
                <ThemedText variant="bodyStrong" style={{ fontSize: 12, lineHeight: 16 }} numberOfLines={1}>
                  {order.itemCount} items · Milk, Bread, Eggs +{(order.itemCount > 3 ? order.itemCount - 3 : 0)}
                </ThemedText>
              </View>
            </View>
            <View style={{ height: 1, width: '100%', overflow: 'hidden', marginBottom: 8 }}>
              <View style={{ height: 2, borderWidth: 1, borderColor: theme.colors.border, borderStyle: 'dashed', margin: -1, marginTop: 0 }} />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <ThemedText variant="bodyStrong" style={{ fontSize: 12 }}>₹{order.amount}</ThemedText>
              <Pressable
                onPress={() => onReorder(order)}
                style={({ pressed }) => ({
                  backgroundColor: theme.colors.surfaceInverse,
                  borderRadius: 8,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  opacity: pressed ? 0.8 : 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4
                })}
              >
                <Icon icon={RotateCw} size={12} color="textOnActive" />
                <ThemedText variant="label" style={{ color: theme.colors.textOnActive, fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  Reorder
                </ThemedText>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

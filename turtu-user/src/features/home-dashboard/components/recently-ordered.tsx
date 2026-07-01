import { ScrollView, View } from 'react-native';
import { SectionHeader } from '@/components/ui/section-header';
import { RecentOrderCard } from '@/components/ui/recent-order-card';
import { useTheme } from '@/theme';
import type { RecentOrderData } from '@/features/home-dashboard/types';

type RecentlyOrderedProps = {
  orders: RecentOrderData[];
  onViewAll?: () => void;
  onCardPress?: (order: RecentOrderData) => void;
  onReorder?: (order: RecentOrderData) => void;
};

export function RecentlyOrdered({ orders, onViewAll, onCardPress, onReorder }: RecentlyOrderedProps) {
  const theme = useTheme();
  if (orders.length === 0) return null;

  return (
    <View>
      <SectionHeader title="Recently ordered" actionLabel="View all" onAction={onViewAll} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: theme.spacing.xl,
          paddingRight: theme.spacing.md,
          gap: theme.spacing.md,
        }}
        style={{ marginTop: theme.spacing.sm - 4 }}
      >
        {orders.slice(0, 5).map((order) => (
          <RecentOrderCard key={order.id} order={order} onPress={onCardPress} onReorder={onReorder} />
        ))}
      </ScrollView>
    </View>
  );
}

import { ScrollView, View } from 'react-native';
import { SectionHeader } from '@/components/ui/section-header';
import { ActiveOrderCard } from '@/components/ui/active-order-card';
import { useTheme } from '@/theme';
import type { ActiveOrderData } from '@/features/home-dashboard/types';

type ActiveOrderBannerProps = {
  orders: ActiveOrderData[];
  onViewAll?: () => void;
  onOrderPress?: (order: ActiveOrderData) => void;
};

export function ActiveOrderBanner({ orders, onViewAll, onOrderPress }: ActiveOrderBannerProps) {
  const theme = useTheme();
  if (orders.length === 0) return null;

  return (
    <View>
      <SectionHeader title="Active orders" actionLabel="View all" onAction={onViewAll} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: theme.spacing.xl,
          paddingRight: theme.spacing.md,
          gap: theme.spacing.sm,
        }}
        style={{ marginTop: theme.spacing.sm - 4 }}
      >
        {orders.map((order) => (
          <ActiveOrderCard key={order.id} order={order} onPress={onOrderPress} />
        ))}
      </ScrollView>
    </View>
  );
}

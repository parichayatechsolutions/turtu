import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { RecentOrderData } from '@/features/home-dashboard/types';

type RecentOrderCardProps = {
  order: RecentOrderData;
  onPress?: (order: RecentOrderData) => void;
  onReorder?: (order: RecentOrderData) => void;
};

export function RecentOrderCard({ order, onPress, onReorder }: RecentOrderCardProps) {
  const theme = useTheme();

  const gradientMap: Record<string, string> = {
    default: theme.palette.amber,
    veg: theme.palette.sage,
    bakery: '#C9A87C',
    cafe: '#8B6F47',
  };

  return (
    <Pressable
      onPress={() => onPress?.(order)}
      style={({ pressed }) => [
        {
          width: 140,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radii.card,
          overflow: 'hidden',
          transform: pressed ? [{ scale: 0.97 }] : [],
        },
        theme.shadows.card,
      ]}
    >
      <View
        style={{
          height: 90,
          backgroundColor: gradientMap[order.imageGradient] || gradientMap.default,
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {order.image && (
          <Image
            source={order.image}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
        )}
        <Pressable
          hitSlop={8}
          onPress={() => onReorder?.(order)}
          style={({ pressed }) => ({
            position: 'absolute',
            top: 6,
            right: 6,
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderRadius: 8,
            paddingVertical: 3,
            paddingHorizontal: 8,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <ThemedText
            variant="caption"
            style={{
              color: theme.palette.forest,
              fontWeight: '700',
              fontSize: 10,
            }}
          >
            ↻ Reorder
          </ThemedText>
        </Pressable>
      </View>
      <View style={{ padding: theme.spacing.sm + 2 }}>
        <ThemedText
          variant="bodyStrong"
          style={{ fontSize: 12, marginBottom: theme.spacing.xs }}
          numberOfLines={1}
        >
          {order.storeName}
        </ThemedText>
        <ThemedText variant="caption" color="textSecondary" style={{ fontSize: 10 }}>
          {order.dateLabel} · ₹{order.amount}
        </ThemedText>
      </View>
    </Pressable>
  );
}

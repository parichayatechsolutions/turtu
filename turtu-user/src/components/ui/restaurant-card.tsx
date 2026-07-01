import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Clock, MapPin, Heart, Icon } from '@/icons';
import type { RestaurantData } from '@/features/home-dashboard/types';

type RestaurantCardProps = {
  restaurant: RestaurantData;
  onPress?: (restaurant: RestaurantData) => void;
  onFavouriteToggle?: (restaurant: RestaurantData) => void;
};

export function RestaurantCard({ restaurant, onPress, onFavouriteToggle }: RestaurantCardProps) {
  const theme = useTheme();

  const imageBg: Record<string, string> = {
    r1: theme.palette.gold,
    r2: theme.palette.codText,
    r3: theme.palette.forest,
  };

  return (
    <Pressable
      onPress={() => onPress?.(restaurant)}
      style={({ pressed }) => [
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radii.cardLg,
          overflow: 'hidden',
          marginBottom: theme.spacing.md,
          transform: pressed ? [{ scale: 0.99 }] : [],
        },
        theme.shadows.card,
      ]}
    >
      <View
        style={{
          height: 140,
          backgroundColor: imageBg[restaurant.imageClass] || imageBg.r1,
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {restaurant.image && (
          <Image source={restaurant.image} style={{ width: 110, height: 110 }} contentFit="contain" />
        )}
        {restaurant.offers.length > 0 ? (
          <View
            style={{
              position: 'absolute',
              bottom: 8,
              left: 8,
              backgroundColor: theme.palette.midnight,
              borderRadius: 8,
              paddingVertical: theme.spacing.xs,
              paddingHorizontal: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: theme.spacing.xs,
            }}
          >
            <Image
              source={require('@assets/homedashboard-icons/star-icon.png')}
              style={{ width: 10, height: 10 }}
              tintColor={theme.palette.amber}
              contentFit="contain"
            />
            <ThemedText
              variant="caption"
              style={{
                color: theme.colors.textOnDark,
                fontWeight: '700',
                fontSize: 10,
                textTransform: 'uppercase',
              }}
            >
              {restaurant.offers[0]}
            </ThemedText>
          </View>
        ) : null}
        <Pressable
          hitSlop={8}
          onPress={() => onFavouriteToggle?.(restaurant)}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            width: 32,
            height: 32,
            backgroundColor: 'rgba(255,255,255,0.9)',
            borderRadius: theme.radii.pill,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon
            icon={Heart}
            color={restaurant.isFavourite ? 'danger' : 'textMuted'}
            size="sm"
            {...(restaurant.isFavourite ? { fill: theme.palette.danger } : {})}
          />
        </Pressable>
      </View>
      <View style={{ padding: theme.spacing.sm + 4 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: theme.spacing.xs,
          }}
        >
          <ThemedText
            variant="h3"
            style={{ fontSize: 16 }}
          >
            {restaurant.name}
          </ThemedText>
          <View
            style={{
              backgroundColor: theme.palette.forest,
              borderRadius: 6,
              paddingVertical: 3,
              paddingHorizontal: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 3,
            }}
          >
            <Image
              source={require('@assets/homedashboard-icons/star-icon.png')}
              style={{ width: 10, height: 10 }}
              tintColor={theme.palette.amber}
              contentFit="contain"
            />
            <ThemedText
              variant="caption"
              style={{ color: theme.colors.textOnDark, fontWeight: '700', fontSize: 11 }}
            >
              {restaurant.rating.toFixed(1)}
            </ThemedText>
          </View>
        </View>
        <ThemedText variant="small" color="textSecondary" style={{ marginBottom: theme.spacing.sm }}>
          {restaurant.cuisine}
        </ThemedText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.md,
            paddingTop: theme.spacing.sm,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border,
            borderStyle: 'dashed',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs }}>
            <Icon icon={Clock} color="textMuted" size="xs" />
            <ThemedText variant="small" color="textSecondary">
              <ThemedText variant="bodyStrong" style={{ fontSize: 12 }}>
                {restaurant.deliveryTime}
              </ThemedText>
            </ThemedText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs }}>
            <Icon icon={MapPin} color="textMuted" size="xs" />
            <ThemedText variant="small" color="textSecondary">
              {restaurant.distance}
            </ThemedText>
          </View>
          <ThemedText variant="small" color="textSecondary">
            {'₹'}{restaurant.costForTwo} for two
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

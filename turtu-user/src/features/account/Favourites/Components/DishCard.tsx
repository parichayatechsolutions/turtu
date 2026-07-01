import { View, Pressable, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart } from '@/icons';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import type { FavouriteDish } from '@/features/account/Favourites/Types';

type DishCardProps = {
  dish: FavouriteDish;
  onAdd?: (d: FavouriteDish) => void;
  onRemove?: (d: FavouriteDish) => void;
};

const DISH_BACKGROUNDS: Record<string, string> = {
  biryani: palette.warningSurface,
  'truffles-burger': palette.codBg,
  redvelvet: palette.codBg,
  cappuccino: palette.paper,
  dosa: palette.frost,
  vegpizza: palette.codBg,
  paneer: palette.warningSurface,
  cheesecake: palette.codBg,
  mutton: palette.codBg,
  pasta: palette.warningSurface,
  cookies: palette.warningSurface,
  filtercoffee: palette.paper,
};

function formatPrice(paise: number): string {
  const rupees = paise / 100;
  return `₹${rupees.toLocaleString('en-IN')}`;
}

export function DishCard({ dish, onAdd, onRemove }: DishCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      style={({ pressed }) => ({
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.cardLg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: 'hidden',
        ...theme.shadows.card,
        opacity: pressed ? 0.98 : 1,
      })}
    >
      {/* Image area */}
      <View
        style={{
          height: 90,
          backgroundColor: DISH_BACKGROUNDS[dish.id] ?? theme.colors.surfaceMuted,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {dish.imageUrl ? (
          <Image source={dish.imageUrl} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
        ) : (
          <ThemedText variant="display" style={{ fontSize: 38 }}>{dish.emoji}</ThemedText>
        )}

        {/* Heart button overlay */}
        <Pressable
          onPress={() => onRemove?.(dish)}
          style={({ pressed }) => ({
            position: 'absolute',
            top: theme.spacing.sm,
            right: theme.spacing.sm,
            width: 26,
            height: 26,
            backgroundColor: theme.palette.whiteOverlayHeavy,
            borderRadius: 13,
            alignItems: 'center',
            justifyContent: 'center',
            ...theme.shadows.card,
            opacity: pressed ? 0.7 : 1,
          })}
          hitSlop={6}
        >
          <Icon icon={Heart} size={14} color={theme.palette.danger} fill={theme.palette.danger} />
        </Pressable>

        {/* Veg/Non-veg indicator */}
        <View
          style={{
            position: 'absolute',
            bottom: theme.spacing.sm,
            left: theme.spacing.sm,
            width: 14,
            height: 14,
            backgroundColor: theme.colors.surface,
            borderWidth: 1.5,
            borderColor: dish.isVeg ? theme.palette.forest : palette.codText,
            borderRadius: 3,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {dish.isVeg ? (
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: theme.palette.forest,
              }}
            />
          ) : (
            <View
              style={{
                width: 0,
                height: 0,
                borderLeftWidth: 3,
                borderRightWidth: 3,
                borderBottomWidth: 5,
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
                borderBottomColor: palette.codText,
              }}
            />
          )}
        </View>
      </View>

      {/* Info */}
      <View style={{ padding: theme.spacing.md, flex: 1, justifyContent: 'space-between' }}>
        <View>
          <ThemedText
            variant="bodyStrong"
            style={{ marginBottom: 2 }}
            numberOfLines={2}
          >
            {dish.name}
          </ThemedText>
          <ThemedText
            variant="small"
            color="textSecondary"
            style={{ marginBottom: theme.spacing.sm }}
            numberOfLines={1}
          >
            {dish.merchantName}
            {dish.orderCount ? ` · ordered ${dish.orderCount}x` : ''}
            {dish.lastSaved ? ` · ${dish.lastSaved}` : ''}
          </ThemedText>
        </View>

        {/* Price + Add */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <ThemedText variant="h3">
            {formatPrice(dish.priceInPaise)}
          </ThemedText>
          <Pressable
            onPress={() => onAdd?.(dish)}
            style={({ pressed }) => ({
              backgroundColor: theme.palette.midnight,
              borderRadius: theme.radii.sm,
              paddingVertical: theme.spacing.xs,
              paddingHorizontal: theme.spacing.md,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <ThemedText
              variant="labelStrong"
              style={{
                color: theme.palette.amber,
                textTransform: 'uppercase',
              }}
            >
              + Add
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

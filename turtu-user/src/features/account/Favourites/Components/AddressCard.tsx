import { View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart, Star, MapPin, Briefcase } from '@/icons';
import { useTheme } from '@/theme';
import type { FavouriteAddress } from '@/features/account/Favourites/Types';

type AddressCardProps = {
  address: FavouriteAddress;
  onRemove?: (a: FavouriteAddress) => void;
};

const CATEGORY_ICONS = {
  star: Star,
  pin: MapPin,
  briefcase: Briefcase,
};

export function AddressCard({ address, onRemove }: AddressCardProps) {
  const theme = useTheme();
  const CategoryIcon = CATEGORY_ICONS[address.category];

  const iconBg = address.category === 'star'
    ? theme.palette.warningSurface
    : address.category === 'pin'
    ? theme.palette.infoSurface
    : theme.colors.successSurface;

  const iconColor = address.category === 'star'
    ? theme.palette.gold
    : address.category === 'pin'
    ? theme.palette.steel
    : theme.palette.forest;

  return (
    <Pressable
      style={({ pressed }) => ({
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.cardLg,
        padding: theme.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
        ...theme.shadows.card,
        opacity: pressed ? 0.98 : 1,
      })}
    >
      {/* Category icon */}
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: theme.radii.card - 1,
          backgroundColor: iconBg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon icon={CategoryIcon} size="sm" color={iconColor} />
      </View>

      {/* Info */}
      <View style={{ flex: 1, minWidth: 0 }}>
        <ThemedText
          variant="bodyStrong"
          numberOfLines={1}
        >
          {address.label}
        </ThemedText>
        <ThemedText
          variant="small"
          color="textSecondary"
          style={{ marginTop: 2, lineHeight: 14 }}
          numberOfLines={1}
        >
          {address.addressLine}
        </ThemedText>
        {address.deliveryCount > 0 && (
          <ThemedText
            variant="labelStrong"
            style={{
              color: theme.colors.textSecondary,
              letterSpacing: 0.3,
              textTransform: 'uppercase',
            }}
          >
            {address.deliveryCount} PARCEL DELIVERIES · {address.distanceKm} KM
          </ThemedText>
        )}
      </View>

      {/* Heart */}
      <Pressable
        onPress={() => onRemove?.(address)}
        style={({ pressed }) => ({
          width: 36,
          height: 36,
          borderRadius: 18,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.7 : 1,
        })}
        hitSlop={8}
      >
        <Icon icon={Heart} size="sm" color={theme.palette.danger} fill={theme.palette.danger} />
      </Pressable>
    </Pressable>
  );
}

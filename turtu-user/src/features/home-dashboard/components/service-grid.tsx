import { Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { ServiceTileData } from '@/features/home-dashboard/types';

const tiles: ServiceTileData[] = [
  { key: 'food', label: 'Food', description: '300+ restaurants', route: '/food', image: require('@assets/images/dashboard/service_food.png') },
  { key: 'grocery', label: 'Grocery', description: '25 min delivery', route: '/grocery', image: require('@assets/images/dashboard/service_grocery.png') },
  { key: 'parcel', label: 'Parcel', description: 'Send anywhere', route: '/pick-and-drop', image: require('@assets/images/dashboard/service_parcel.png') },
  { key: 'stores', label: 'Local Stores', description: 'Apparel · Books · more', route: '/stores', image: require('@assets/images/dashboard/service_retail.png') },
];

type ServiceGridProps = {
  onTilePress?: (tile: ServiceTileData) => void;
};

export function ServiceGrid({ onTilePress }: ServiceGridProps) {
  const theme = useTheme();

  const tileColors: Record<string, { bubble: string; gradient: readonly [string, string] }> = {
    food: { bubble: theme.palette.amber, gradient: [theme.palette.warningBorder, theme.palette.amber] as const },
    grocery: { bubble: theme.palette.forest, gradient: [theme.palette.frost, theme.palette.sage] as const },
    parcel: { bubble: theme.palette.danger, gradient: [theme.palette.dangerSurface, theme.palette.dangerBorder] as const },
    stores: { bubble: theme.palette.steel, gradient: [theme.palette.infoSurface, theme.palette.infoBorder] as const },
  };

  return (
    <View
      style={{
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.lg,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm + 2,
      }}
    >
      {tiles.map((tile) => {
        const colors = tileColors[tile.key];

        return (
          <Pressable
            key={tile.key}
            onPress={() => onTilePress?.(tile)}
            style={({ pressed }) => [
              {
                width: '48%',
                flexGrow: 1,
                backgroundColor: theme.colors.surface,
                borderRadius: 18,
                padding: theme.spacing.sm + 4,
                height: 110,
                justifyContent: 'space-between',
                overflow: 'hidden',
                transform: pressed ? [{ scale: 0.97 }] : [],
              },
              theme.shadows.card,
            ]}
          >
            <View
              style={{
                position: 'absolute',
                top: -20,
                right: -20,
                width: 90,
                height: 90,
                borderRadius: 45,
                opacity: 0.12,
                backgroundColor: colors.bubble,
              }}
            />

            <LinearGradient
              colors={colors.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 52,
                height: 52,
                borderRadius: theme.radii.card,
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <Image
                source={tile.image}
                style={{ width: 52, height: 52 }}
                contentFit="contain"
              />
            </LinearGradient>

            <View>
              <ThemedText variant="bodyStrong" style={{ fontSize: 16, marginBottom: theme.spacing.xs }}>
                {tile.label}
              </ThemedText>
              <ThemedText variant="caption" color="textSecondary" style={{ fontSize: 11 }}>
                {tile.description}
              </ThemedText>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

import { View, Pressable, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { FavouriteTab, FavouriteCounts } from '@/features/account/Favourites/Types';

type FavouriteTabsProps = {
  activeTab: FavouriteTab;
  counts: FavouriteCounts;
  onSelect: (tab: FavouriteTab) => void;
};

const TABS: { key: FavouriteTab; label: string }[] = [
  { key: 'restaurants', label: 'Restaurants' },
  { key: 'stores', label: 'Stores' },
  { key: 'dishes', label: 'Dishes' },
  { key: 'addresses', label: 'Addresses' },
];

export function FavouriteTabs({ activeTab, counts, onSelect }: FavouriteTabsProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        flexDirection: 'row',
      }}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const count = counts[tab.key] ?? 0;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onSelect(tab.key)}
            style={({ pressed }) => ({
              flex: 1,
              alignItems: 'center',
              paddingVertical: theme.spacing.md,
              gap: theme.spacing.xs,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <ThemedText
              variant="caption"
              style={{
                color: isActive ? theme.colors.text : theme.colors.textSecondary,
                fontWeight: '700',
                textTransform: 'none',
                letterSpacing: 0,
              }}
            >
              {tab.label}
            </ThemedText>
            <View
              style={{
                backgroundColor: isActive
                  ? theme.palette.midnight
                  : theme.colors.surfaceMuted,
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 1,
              }}
            >
              <ThemedText
                style={{
                  fontSize: 9.5,
                  fontWeight: '700',
                  color: isActive ? theme.palette.amber : theme.colors.textMuted,
                }}
              >
                {count > 99 ? '99+' : count}
              </ThemedText>
            </View>
            {/* Active indicator */}
            {isActive && (
              <View
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '16%',
                  right: '16%',
                  height: 3,
                  backgroundColor: theme.palette.midnight,
                  borderTopLeftRadius: theme.radii.xxs,
                  borderTopRightRadius: theme.radii.xxs,
                }}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

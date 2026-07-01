import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectActiveFilters, selectActiveSort } from '@/features/restaurants/store/selectors';
import { toggleFilter } from '@/features/restaurants/store/restaurants-slice';
import type { FilterOption } from '@/features/restaurants/types';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Filter, Tag, Zap, Star, IndianRupee } from '@/icons';
import { Image } from 'expo-image';
import { useTheme, radii, spacing, hairline1 } from '@/theme';

const filters: { id: FilterOption; label: string; image?: any; icon?: any; fill?: boolean }[] = [
  { id: 'pure-veg', label: 'Pure Veg', image: require('@assets/images/icons/icon_veg_1779952938867.png') },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'fast', label: 'Fast Delivery', icon: Zap },
  { id: 'rating', label: 'Rating 4.0+', icon: Star, fill: true },
  { id: 'cost', label: 'Cost', icon: IndianRupee },
];

export function FilterBar({ onSortPress }: { onSortPress: () => void }) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const activeFilters = useAppSelector(selectActiveFilters);
  const activeSort = useAppSelector(selectActiveSort);

  // We should determine the label for sort if it's not relevance
  const sortLabels: Record<string, string> = {
    relevance: 'Sort',
    rating: 'Rating',
    time: 'Delivery Time',
    distance: 'Distance',
    'cost-low': 'Cost: Low to High',
    'cost-high': 'Cost: High to Low',
  };

  const currentSortLabel = sortLabels[activeSort] || 'Sort';
  const hasActiveSort = activeSort !== 'relevance';

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.md }}
      style={[styles.container, { borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
    >
      <TouchableOpacity
        onPress={onSortPress}
        style={[
          styles.pill,
          {
            backgroundColor: theme.colors.surfaceActive,
            borderColor: theme.colors.surfaceActive,
          },
        ]}
      >
        <Icon icon={Filter} size="sm" color="textOnActive" />
        <ThemedText
          variant="smallStrong"
          style={{ color: theme.colors.textOnActive, marginLeft: theme.spacing.sm }}
        >
          {currentSortLabel}
        </ThemedText>
      </TouchableOpacity>

      {filters.map((f) => {
        const isActive = activeFilters.includes(f.id);
        return (
          <TouchableOpacity
            key={f.id}
            onPress={() => dispatch(toggleFilter(f.id))}
            style={[
              styles.pill,
              {
                backgroundColor: isActive ? theme.colors.surfaceActive : theme.colors.surface,
                borderColor: isActive ? theme.colors.surfaceActive : theme.colors.border,
              },
            ]}
          >
            {f.image && (
              <Image source={f.image} style={{ width: theme.spacing.xl, height: theme.spacing.xl, marginRight: theme.spacing.sm }} contentFit="contain" />
            )}
            {f.icon && (
              <Icon 
                icon={f.icon} 
                size={16} 
                color={isActive ? 'textOnActive' : 'text'} 
                fill={f.fill ? (isActive ? theme.colors.textOnActive : theme.colors.text) : 'transparent'}
                style={{ marginRight: theme.spacing.sm }} 
              />
            )}
            <ThemedText
              variant="smallStrong"
              style={{ color: isActive ? theme.colors.textOnActive : theme.colors.text }}
            >
              {f.label}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    flexGrow: 0,
    flexShrink: 0,
  },
  pill: {
    borderWidth: 1.5,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
  },
  sortCount: {
    borderRadius: radii.md,
    paddingHorizontal: spacing.xs,
    paddingVertical: hairline1,
    marginLeft: spacing.xs,
  },
});

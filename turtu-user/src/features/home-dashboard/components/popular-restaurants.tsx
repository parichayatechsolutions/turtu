import { ScrollView, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { SectionHeader } from '@/components/ui/section-header';
import { FilterChip } from '@/components/ui/filter-chip';
import { RestaurantCard } from '@/features/restaurants/components/restaurant-card';
import type { Restaurant } from '@/features/restaurants/types';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setRestaurantSort } from '@/features/home-dashboard/store/home-slice';
import { selectRestaurantSort } from '@/features/home-dashboard/store/selectors';
import type { RestaurantData, RestaurantSort } from '@/features/home-dashboard/types';

import { SlidersHorizontal, Tag } from '@/icons';

const sortOptions: { key: RestaurantSort; label: string; icon?: any; image?: number }[] = [
  { key: 'rating', label: 'Rating 4.0+', image: require('@assets/homedashboard-icons/star-icon.png') },
  { key: 'delivery-time', label: 'Fast Delivery', image: require('@assets/homedashboard-icons/fast-delivery-icon.png') },
  { key: 'pure-veg', label: 'Pure Veg', image: require('@assets/homedashboard-icons/pure-veg-icon.png') },
  { key: 'offers', label: 'Offers', icon: Tag },
  { key: 'cost', label: 'Cost', image: require('@assets/homedashboard-icons/money-icon.png') },
];

type PopularRestaurantsHeaderProps = {
  title?: string;
  subtitle?: React.ReactNode;
  showNotifyButton?: boolean;
  onNotifyMe?: () => void;
};

export function PopularRestaurantsHeader({
  title = 'Popular near you',
  subtitle,
  showNotifyButton = false,
  onNotifyMe,
  hideFilters = false,
}: PopularRestaurantsHeaderProps & { hideFilters?: boolean }) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const currentSort = useAppSelector(selectRestaurantSort);

  return (
    <View>
      <View style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.xl,
        paddingTop: theme.spacing.xxl,
        paddingBottom: theme.spacing.md,
      }}>
        <ThemedText variant="h2" style={{ fontSize: 18, letterSpacing: -0.01, flex: 1 }}>{title}</ThemedText>
        {subtitle ? (
          <View style={{ paddingBottom: 2 }}>
            {subtitle}
          </View>
        ) : null}
      </View>
      {!hideFilters && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingLeft: theme.spacing.xl,
            paddingRight: theme.spacing.md,
            gap: theme.spacing.sm,
            marginBottom: theme.spacing.md,
          }}
        >
          <FilterChip
            label="Sort"
            active={currentSort !== null}
            leftImage={require('@assets/homedashboard-icons/sort-icon.png')}
          />
          {sortOptions.map((opt) => (
            <FilterChip
              key={opt.key}
              label={opt.label}
              active={currentSort === opt.key}
              leftIcon={opt.image ? undefined : opt.icon}
              leftImage={opt.image}
              onPress={() => dispatch(setRestaurantSort(currentSort === opt.key ? null : opt.key))}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

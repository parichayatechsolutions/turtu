import { ScrollView, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { SectionHeader } from '@/components/ui/section-header';
import { FilterChip } from '@/components/ui/filter-chip';
import { StoreCard } from '@/components/ui/store-card';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setStoreFilter } from '@/features/home-dashboard/store/home-slice';
import { selectStoreFilter } from '@/features/home-dashboard/store/selectors';
import type { StoreData } from '@/features/home-dashboard/types';
import type { LucideIcon } from 'lucide-react-native';

const filterOptions: { label: string; value: string | null; icon?: LucideIcon; image?: number }[] = [
  { label: 'All', value: null },
  { label: 'Apparel', value: 'Apparel', image: require('@assets/homedashboard-icons/trends-icon.png') },
  { label: 'Books', value: 'Books', image: require('@assets/homedashboard-icons/books-icon.png') },
  { label: 'Bakery', value: 'Bakery', image: require('@assets/homedashboard-icons/bakery-icon.png') },
  { label: 'Jewellery', value: 'Jewellery', image: require('@assets/images/jewels-icon.png') },
  { label: 'Arts', value: 'Arts', image: require('@assets/homedashboard-icons/arts-icon.png') },
  { label: 'Florist', value: 'Florist', image: require('@assets/homedashboard-icons/florist-icon.png') },
];

type NearbyStoresProps = {
  stores: StoreData[];
  title?: string;
  subtitle?: string;
  onSeeMore?: () => void;
  onStorePress?: (store: StoreData) => void;
};

export function NearbyStores({
  stores,
  title = 'Nearby stores',
  subtitle,
  onSeeMore,
  onStorePress,
}: NearbyStoresProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const selectedFilter = useAppSelector(selectStoreFilter);

  if (stores.length === 0) return null;

  const filtered = selectedFilter
    ? stores.filter((s) => s.category.toLowerCase() === selectedFilter.toLowerCase())
    : stores;

  return (
    <View>
      <SectionHeader title={title} actionLabel="See more" onAction={onSeeMore} />
      {subtitle ? (
        <ThemedText
          variant="small"
          color="textSecondary"
          style={{ paddingHorizontal: theme.spacing.xl, marginTop: -4, marginBottom: theme.spacing.sm }}
        >
          {subtitle}
        </ThemedText>
      ) : null}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: theme.spacing.xl,
          paddingRight: theme.spacing.md,
          gap: theme.spacing.sm,
        }}
      >
        {filterOptions.map((opt) => (
          <FilterChip
            key={opt.label}
            label={opt.label}
            leftIcon={opt.icon}
            leftImage={opt.image}
            active={(!selectedFilter && !opt.value) || selectedFilter === opt.value}
            onPress={() => dispatch(setStoreFilter(opt.value))}
          />
        ))}
      </ScrollView>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: theme.spacing.xl,
          paddingRight: theme.spacing.md,
          gap: theme.spacing.md,
          marginTop: theme.spacing.md,
        }}
      >
        {filtered.map((store) => (
          <StoreCard key={store.id} store={store} onPress={onStorePress} />
        ))}
      </ScrollView>
    </View>
  );
}

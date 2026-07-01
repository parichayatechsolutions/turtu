import { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectActiveFilters, selectActiveSort, selectActiveCuisine, selectSearchQuery } from '@/features/restaurants/store/selectors';
import { setSearchQuery } from '@/features/restaurants/store/restaurants-slice';
import { useListRestaurantsQuery } from '@/features/restaurants/services/restaurants-api';

import { Screen, Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, Search, ChevronDown, X } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

import { SearchOverlay } from '@/features/home-dashboard/components/search-overlay';
import { CuisineRow } from '@/features/restaurants/components/cuisine-row';
import { FilterBar } from '@/features/restaurants/components/filter-bar';
import { SortBottomSheet } from '@/features/restaurants/components/sort-bottom-sheet';
import { RestaurantCard } from '@/features/restaurants/components/restaurant-card';
import { RestaurantListSkeleton } from '@/features/restaurants/components/skeletons';
import { EmptyState } from '@/features/restaurants/components/empty-state';

export function RestaurantListScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const activeSort = useAppSelector(selectActiveSort);
  const activeFilters = useAppSelector(selectActiveFilters);
  const activeCuisine = useAppSelector(selectActiveCuisine);
  const searchQuery = useAppSelector(selectSearchQuery);
  const dispatch = useAppDispatch();

  const [isSortSheetVisible, setIsSortSheetVisible] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const filtersObj = {
    pureVeg: activeFilters.includes('pure-veg'),
    offers: activeFilters.includes('offers'),
    fast: activeFilters.includes('fast'),
    rating: activeFilters.includes('rating'),
    cost: activeFilters.includes('cost'),
    cuisine: activeCuisine,
  };

  const { data, isFetching } = useListRestaurantsQuery({
    sort: activeSort,
    searchQuery,
    filters: filtersObj,
  });

  const items = data?.items ?? [];
  const closedItems = data?.closedItems ?? [];
  const hasItems = items.length > 0;

  let resultCountText = `**${items.length} restaurant${items.length === 1 ? '' : 's'}**`;
  if (activeFilters.length > 0) resultCountText += ' match your filters';
  else resultCountText += ' open near you';

  // FlatList data needs to handle empty state, open items, and closed items section
  const listData: Array<{ type: string; item?: any; text?: string; isClosed?: boolean }> = [];
  if (!isFetching) {
    listData.push({ type: 'count', text: resultCountText });
    if (!hasItems) {
      listData.push({ type: 'empty' });
    } else {
      items.forEach((item) => listData.push({ type: 'item', item }));

      if (closedItems.length > 0) {
        listData.push({ type: 'closedHeader' });
        closedItems.forEach((item) => listData.push({ type: 'item', item, isClosed: true }));
      }
    }
  }

  const renderItem = ({ item }: { item: any }) => {
    if (item.type === 'empty') return <EmptyState />;

    if (item.type === 'count') {
      return (
        <ThemedText variant="body" color="textSecondary" style={{ marginVertical: theme.spacing.md }}>
          <ThemedText variant="bodyStrong">{item.text.split('**')[1]}</ThemedText>
          {item.text.split('**')[2]}
        </ThemedText>
      );
    }

    if (item.type === 'closedHeader') {
      return (
        <View style={{ paddingTop: theme.spacing.xl, paddingBottom: theme.spacing.md, marginTop: theme.spacing.sm, borderTopWidth: 1, borderTopColor: theme.colors.border }}>
          <ThemedText variant="h3">Currently Unavailable</ThemedText>
          <ThemedText variant="small" color="textSecondary">These restaurants are closed right now</ThemedText>
        </View>
      );
    }

    if (item.type === 'item') {
      return <RestaurantCard restaurant={item.item} showSurge={true} />;
    }

    return null;
  };

  return (
    <Screen padding="none" edges={['bottom']}>
      <View style={[styles.header, { paddingTop: insets.top + theme.spacing.md, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        <Row align="center" gap="md" style={{ paddingHorizontal: theme.spacing.md }}>
          <TouchableOpacity 
            style={[styles.iconBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
            onPress={() => router.back()}
          >
            <Icon icon={ChevronLeft} size="sm" color="text" />
          </TouchableOpacity>

          <Stack gap="none" style={{ flex: 1 }}>
            <ThemedText variant="h3" numberOfLines={1}>Restaurants</ThemedText>
            <Row align="center" gap="xs" style={{ flexShrink: 1 }}>
              <Icon icon={ChevronDown} size="sm" color="textSecondary" />
              <ThemedText variant="small" color="textSecondary" numberOfLines={1} ellipsizeMode="tail" style={{ flexShrink: 1 }}>
                <ThemedText variant="small" color="text" style={{ fontWeight: '600' }}>Koramangala 1st Block</ThemedText> · 5th Cross
              </ThemedText>
            </Row>
          </Stack>

          <TouchableOpacity
            style={[styles.iconBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
            onPress={() => setIsSearching(true)}
          >
            <Icon icon={Search} size="sm" color="text" />
          </TouchableOpacity>
        </Row>

        <CuisineRow />
      </View>

      <View style={{ zIndex: 10 }}>
        <FilterBar onSortPress={() => setIsSortSheetVisible(true)} />
      </View>

      <View style={{ flex: 1, backgroundColor: theme.colors.surfaceMuted }}>
        {isFetching ? (
          <View style={{ padding: theme.spacing.md }}>
            <ThemedText variant="bodyStrong" style={{ marginBottom: theme.spacing.md }}>Finding restaurants near you...</ThemedText>
            <RestaurantListSkeleton />
          </View>
        ) : (
          <FlatList
            data={listData}
            keyExtractor={(item, index) => item.type + (item.item?.id || index)}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing['8xl'] }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <SortBottomSheet visible={isSortSheetVisible} onClose={() => setIsSortSheetVisible(false)} />

      <SearchOverlay 
        mode="restaurant-list"
        visible={isSearching} 
        onClose={() => setIsSearching(false)}
        onResultPress={(result) => {
          setIsSearching(false);
          router.push(`/(app)/restaurant/${result.id}` as any);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    zIndex: 20,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

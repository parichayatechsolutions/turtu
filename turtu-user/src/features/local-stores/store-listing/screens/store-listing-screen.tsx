import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, MapPin, PlusCircle, ChevronRight } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectActiveRadius } from '@/features/local-stores/store/selectors';
import { setActiveRadius } from '@/features/local-stores/store/local-stores-slice';
import {
  useGetStoreListingQuery,
  BAKERY_RECENT_SEARCHES,
  BAKERY_TRENDING_SEARCHES,
  useSearchLocalStoresQuery,
} from '@/features/local-stores/services/local-stores-api';
import type { ActiveFilters, StoreListingItem, RecentSearch } from '@/features/local-stores/types';

import { StoreListingHeader } from '@/features/local-stores/store-listing/components/store-listing-header';
import { FilterStrip } from '@/features/local-stores/store-listing/components/filter-strip';
import { StoreCard } from '@/features/local-stores/store-listing/components/store-card';
import { SortSheet } from '@/features/local-stores/store-listing/components/sort-sheet';
import { FilterSheet } from '@/features/local-stores/store-listing/components/filter-sheet';
import { SearchOverlay } from '@/features/local-stores/category-grid/components/search-overlay';
import { FloatingCartBar } from '@/features/local-stores/store-detail/components/floating-cart-bar';
import { selectLocalCartTotalItems, selectLocalCartSubtotal } from '@/features/local-stores/store/cart-selectors';

const DEFAULT_FILTERS: ActiveFilters = {
  sortBy: 'relevance',
  openNow: false,
  freeDelivery: false,
  rating4Plus: false,
  sponsored: false,
  isNew: false,
  openLate: false,
  openWeekend: false,
  rating45Plus: false,
  trustedStore: false,
  under30Min: false,
  walkingDistance: false,
  minOrderAny: false,
  minOrderUnder100: false,
  minOrderUnder200: false,
};

type StoreListingScreenProps = {
  categoryId?: string;
  categoryName?: string;
};

export function StoreListingScreen({
  categoryId = 'bakery',
  categoryName = 'Bakery',
}: StoreListingScreenProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const activeRadius = useAppSelector(selectActiveRadius);
  const toast = useToast();

  const [filters, setFilters] = useState<ActiveFilters>(DEFAULT_FILTERS);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [isSearchHistoryCleared, setIsSearchHistoryCleared] = useState(false);
  const [addedSearches, setAddedSearches] = useState<RecentSearch[]>([]);

  const { data, isFetching, refetch } = useGetStoreListingQuery({
    categoryId,
    radius: activeRadius,
  });

  const { data: searchResults = [], isFetching: isSearching } = useSearchLocalStoresQuery(
    { query: searchQuery },
    { skip: !searchQuery }
  );

  const cartItemCount = useAppSelector(selectLocalCartTotalItems);
  const cartTotal = useAppSelector(selectLocalCartSubtotal);

  const handleCartPress = useCallback(() => {
    router.push('/(app)/local-store-cart' as any);
  }, [router]);

  /* ── Local filter / sort logic ─────────────────────────────────────── */
  const applyFilters = useCallback(
    (items: StoreListingItem[]): StoreListingItem[] => {
      let result = [...items];

      if (filters.openNow) result = result.filter((s) => s.status !== 'closed');
      if (filters.freeDelivery) result = result.filter((s) => s.hasFreeDelivery);
      if (filters.rating4Plus) result = result.filter((s) => s.rating !== null && s.rating >= 4);
      if (filters.rating45Plus) result = result.filter((s) => s.rating !== null && s.rating >= 4.5);
      if (filters.sponsored) result = result.filter((s) => s.isSponsored);
      if (filters.isNew) result = result.filter((s) => s.isNew);
      if (filters.under30Min) result = result.filter((s) => s.deliveryMinutes < 30);
      if (filters.walkingDistance) result = result.filter((s) => s.distanceKm <= 1);
      if (filters.minOrderUnder100) result = result.filter((s) => s.minOrderInPaise < 10000);
      if (filters.minOrderUnder200) result = result.filter((s) => s.minOrderInPaise < 20000);

      // Primary sort
      if (filters.sortBy === 'distance') result.sort((a, b) => a.distanceKm - b.distanceKm);
      else if (filters.sortBy === 'rating') result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      else if (filters.sortBy === 'time') result.sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
      else if (filters.sortBy === 'min-order') result.sort((a, b) => a.minOrderInPaise - b.minOrderInPaise);

      // Closed stores always sink to the bottom regardless of sort order
      result.sort((a, b) => {
        const aVal = a.status === 'closed' ? 1 : 0;
        const bVal = b.status === 'closed' ? 1 : 0;
        return aVal - bVal;
      });

      return result;
    },
    [filters],
  );

  const rawItems = data?.items ?? [];
  const displayItems = applyFilters(
    rawItems.map((s) => ({ ...s, isBookmarked: bookmarked.has(s.id) })),
  );

  const hasActiveFilters = Object.entries(filters).some(
    ([k, v]) => k !== 'sortBy' && v === true,
  );

  const handleToggleChip = (key: keyof ActiveFilters, value: boolean) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => setFilters(DEFAULT_FILTERS);

  const handleToggleBookmark = (id: string) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      const saving = !next.has(id);
      saving ? next.add(id) : next.delete(id);
      toast.show(
        saving ? 'Saved to favourites' : 'Removed from saved',
        saving ? 'success' : 'info',
      );
      return next;
    });
  };

  const nextRadius = activeRadius < 3 ? 3 : (activeRadius < 5 ? 5 : 7);

  const handleExpandRadius = () => {
    dispatch(setActiveRadius(nextRadius));
  };

  const handleAddSearch = (item: any) => {
    const queryStr = typeof item === 'string' ? item : item.query;
    if (!queryStr || !queryStr.trim()) return;
    const newSearch: RecentSearch = {
      id: `local-${Date.now()}`,
      query: queryStr.trim(),
      storeId: item.storeId,
      type: item.type,
    };
    setAddedSearches((prev: RecentSearch[]) => {
      const filtered = prev.filter(s => s.query.toLowerCase() !== queryStr.trim().toLowerCase());
      return [newSearch as RecentSearch, ...filtered];
    });
    setSearchQuery('');
  };

  const combinedRecentSearches = [
    ...addedSearches,
    ...(isSearchHistoryCleared ? [] : BAKERY_RECENT_SEARCHES)
  ];

  /* ── Render helpers ────────────────────────────────────────────────── */
  const ListHeader = (
    <>
      {/* Result count strip */}
      <View style={styles.resultStrip}>
        <ThemedText variant="caption" color="textSecondary">
          <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
            {displayItems.length}
          </ThemedText>{' '}
          stores · sorted by{' '}
          <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
            {filters.sortBy === 'relevance'
              ? 'Relevance'
              : filters.sortBy === 'distance'
                ? 'Distance'
                : filters.sortBy === 'rating'
                  ? 'Rating'
                  : filters.sortBy === 'time'
                    ? 'Delivery time'
                    : 'Min order'}
          </ThemedText>
        </ThemedText>
        {hasActiveFilters && (
          <TouchableOpacity onPress={handleClearFilters}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>
              Clear filters
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>
    </>
  );

  const ListEmpty = (
    <View
      style={[styles.emptyCard, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}
    >
      <View style={[styles.emptyIcon, { backgroundColor: theme.colors.surfaceMuted }]}>
        <Icon icon={MapPin} size="md" color="textSecondary" />
      </View>
      <ThemedText
        variant="h3"
        style={[styles.emptyTitle, { fontFamily: theme.fontFamilies.display }]}
      >
        No stores match these filters
      </ThemedText>
      <ThemedText variant="caption" color="textSecondary" style={styles.emptyDesc}>
        {activeRadius < 7 ? (
          <>
            Try removing a filter, or{' '}
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              expand your radius to {nextRadius} km
            </ThemedText>{' '}
            to see more options.
          </>
        ) : (
          'Try removing a filter to see more options.'
        )}
      </ThemedText>
      <View style={styles.emptyActions}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleClearFilters}
          style={[
            styles.emptyBtn,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderWidth: 1.5,
            },
          ]}
        >
          <ThemedText variant="labelStrong" style={{ color: theme.colors.text }}>
            Clear filters
          </ThemedText>
        </TouchableOpacity>
        {activeRadius < 7 && (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleExpandRadius}
            style={[styles.emptyBtn, { backgroundColor: theme.colors.secondary, ...theme.shadows.dark }]}
          >
            <ThemedText variant="labelStrong" style={{ color: theme.colors.textOnDark }}>
              Expand to {nextRadius} km
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
  const ListFooter = (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleExpandRadius}
      style={[
        styles.expandCard,
        { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder },
      ]}
    >
      <View style={[styles.expandIcon, { backgroundColor: theme.colors.primary }]}>
        <Icon icon={PlusCircle} size={24} color={theme.colors.primaryOn} />
      </View>
      <View style={styles.expandText}>
        <ThemedText variant="bodySmallStrong" style={{ color: theme.palette.pine }}>
          Want more options?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.palette.pine, opacity: 0.8, marginTop: 2 }}>
          Expand to {nextRadius} km · {data?.nearbyMoreCount ?? 0} more bakeries
        </ThemedText>
      </View>
      <Icon icon={ChevronRight} size={16} color={theme.palette.pine} strokeWidth={2.5} />
    </TouchableOpacity>
  );



  return (
    <Screen padding="none" edges={['bottom']}>
      <StoreListingHeader
        categoryName={categoryName}
        storeCount={data?.totalCount ?? 0}
        locationLabel="Koramangala"
        radiusKm={activeRadius}
        onPressSearch={() => setIsSearchOpen(true)}
      />

      <FilterStrip
        filters={filters}
        onPressSortPill={() => setIsSortOpen(true)}
        onToggleChip={handleToggleChip}
        onPressMoreFilters={() => setIsFilterOpen(true)}
      />

      <FlatList
        data={displayItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StoreCard
            store={item}
            onPress={(store) => router.push(`/store-listing/store/${store.id}`)}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={displayItems.length > 0 && activeRadius < 7 ? ListFooter : null}
        ListEmptyComponent={displayItems.length === 0 && !isFetching ? ListEmpty : null}
        contentContainerStyle={[styles.list, { paddingBottom: cartItemCount > 0 ? 110 : 32 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            tintColor={theme.colors.primary}
          />
        }
      />

      <SortSheet
        visible={isSortOpen}
        selected={filters.sortBy}
        onSelect={(key) => setFilters((prev) => ({ ...prev, sortBy: key }))}
        onClose={() => setIsSortOpen(false)}
      />

      <FilterSheet
        visible={isFilterOpen}
        filters={filters}
        onToggle={handleToggleChip}
        onClear={handleClearFilters}
        onApply={() => setIsFilterOpen(false)}
        onClose={() => setIsFilterOpen(false)}
      />

      <SearchOverlay
        visible={isSearchOpen}
        query={searchQuery}
        onChangeQuery={setSearchQuery}
        onClose={() => { setIsSearchOpen(false); setSearchQuery(''); }}
        placeholder={`Search within ${categoryName}…`}
        recentSearches={combinedRecentSearches}
        trendingSearches={BAKERY_TRENDING_SEARCHES}
        searchResults={searchResults}
        isSearching={isSearching}
        onClearRecentSearches={() => {
          setIsSearchHistoryCleared(true);
          setAddedSearches([]);
        }}
        onRemoveRecentSearch={(itemToRemove) => {
          setAddedSearches(prev => prev.filter(item => item.id !== itemToRemove.id));
        }}
        onSubmitQuery={(item) => {
          handleAddSearch(item);
          setIsSearchOpen(false);
          if (item && item.storeId) {
            router.push(`/store-listing/store/${item.storeId}` as any);
          }
        }}
      />

      {/* Floating cart summary */}
      {cartItemCount > 0 && (
        <FloatingCartBar
          itemCount={cartItemCount}
          totalInPaise={cartTotal}
          onPress={handleCartPress}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 12,
    paddingBottom: 32,
  },
  resultStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  emptyCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 6,
  },
  emptyDesc: {
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 14,
  },
  emptyActions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  emptyBtn: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandCard: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  expandIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  expandText: {
    flex: 1,
  },

  flex1: {
    flex: 1,
  },
});

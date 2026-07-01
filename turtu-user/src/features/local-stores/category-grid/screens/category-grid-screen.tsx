import { useState, useRef, useEffect } from 'react';
import { ScrollView, RefreshControl, StyleSheet, View, TouchableOpacity, ToastAndroid, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useScrollToTop } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Screen, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ShoppingBag, Heart } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectActiveRadius, selectIsSearchActive, selectSearchQuery, selectCategoryOrder } from '@/features/local-stores/store/selectors';
import { setActiveRadius, setSearchActive, setSearchQuery, setCategoryOrder } from '@/features/local-stores/store/local-stores-slice';
import { useGetCategoriesQuery, useGetFeaturedStoresQuery, useGetSearchHistoryQuery, useGetTrendingSearchesQuery, useSearchLocalStoresQuery, DYNAMIC_RADIUS_OPTIONS } from '@/features/local-stores/services/local-stores-api';

import { LocationHeader } from '@/features/local-stores/category-grid/components/location-header';
import { RadiusSheet } from '@/features/local-stores/category-grid/components/radius-sheet';
import { SearchOverlay } from '@/features/local-stores/category-grid/components/search-overlay';
import { FeaturedCarousel } from '@/features/local-stores/category-grid/components/featured-carousel';
import { SponsoredInfoModal } from '@/features/local-stores/category-grid/components/sponsored-info-modal';
import { CategoryGrid } from '@/features/local-stores/category-grid/components/category-grid';
import { EmptyCategoryView } from '@/features/local-stores/category-grid/components/empty-category-view';
import type { RadiusOption, StoreCategory, RecentSearch } from '@/features/local-stores/types';

// Hardcoded radius options matching design
// Removed hardcoded RADIUS_OPTIONS in favor of DYNAMIC_RADIUS_OPTIONS

export function CategoryGridScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef); // Scrolls to top when tab is pressed

  // Selectors
  const activeRadius = useAppSelector(selectActiveRadius);
  const isSearchActive = useAppSelector(selectIsSearchActive);
  const searchQuery = useAppSelector(selectSearchQuery);
  const categoryOrder = useAppSelector(selectCategoryOrder);

  // Local state for modals/sheets
  const [isRadiusSheetOpen, setIsRadiusSheetOpen] = useState(false);
  const [isSponsoredInfoOpen, setIsSponsoredInfoOpen] = useState(false);
  const [emptyCategory, setEmptyCategory] = useState<StoreCategory | null>(null);
  const [isNotified, setIsNotified] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);
  const [isScrollEnabled, setIsScrollEnabled] = useState(true);
  const [isSearchHistoryCleared, setIsSearchHistoryCleared] = useState(false);
  const [addedSearches, setAddedSearches] = useState<RecentSearch[]>([]);

  // Data Queries
  const { data: categories = [], isFetching: isCatFetching, refetch: refetchCat } = useGetCategoriesQuery({ radius: activeRadius });
  const { data: featuredStores = [], isFetching: isFeatFetching, refetch: refetchFeat } = useGetFeaturedStoresQuery({ radius: activeRadius });
  const { data: searchHistory = [] } = useGetSearchHistoryQuery();
  const { data: trendingSearches = [] } = useGetTrendingSearchesQuery({ location: 'Bengaluru' });
  const { data: searchResults = [], isFetching: isSearching } = useSearchLocalStoresQuery({ query: searchQuery }, { skip: !searchQuery });

  // Local state for categories to allow reordering
  const [displayCategories, setDisplayCategories] = useState<StoreCategory[]>([]);

  useEffect(() => {
    if (!reorderMode) {
      if (categoryOrder && categoryOrder.length > 0) {
        const sorted = [...categories].sort((a, b) => {
          const indexA = categoryOrder.indexOf(a.id);
          const indexB = categoryOrder.indexOf(b.id);
          if (indexA === -1 && indexB === -1) return 0;
          if (indexA === -1) return 1; // Unordered items go to the end
          if (indexB === -1) return -1;
          return indexA - indexB;
        });
        setDisplayCategories(sorted);
      } else {
        setDisplayCategories(categories);
      }
    }
  }, [categories, reorderMode, categoryOrder]);

  // Refresh
  const isRefreshing = isCatFetching || isFeatFetching;
  const onRefresh = () => {
    refetchCat();
    refetchFeat();
  };

  // Reorder Mode
  const toggleReorderMode = () => {
    if (reorderMode) {
      dispatch(setCategoryOrder(displayCategories.map(c => c.id)));
    }
    setReorderMode(!reorderMode);
  };

  // Click handlers
  const handleCategoryPress = (category: StoreCategory) => {
    if (reorderMode) return; // Prevent navigation during reorder mode

    if (category.storeCount === 0) {
      // Wine & Spirits (and any zero-count category) shows the empty-state inline
      setEmptyCategory(category);
      setIsNotified(false);
    } else {
      router.push({
        pathname: '/store-listing/[category]',
        params: { category: category.id, name: category.name },
      });
    }
  };

  const handleExpandRadius = (radius: number) => {
    dispatch(setActiveRadius(radius));
    setEmptyCategory(null);
  };

  const handleNotifyMe = () => {
    setIsNotified(true);
    toast.show("We'll let you know when stores open nearby", 'success');
    setEmptyCategory(null);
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
    // Put new search at the beginning, filter duplicates
    setAddedSearches(prev => {
      const filtered = prev.filter(s => s.query.toLowerCase() !== queryStr.trim().toLowerCase());
      return [newSearch, ...filtered];
    });
    // Clear the search bar
    dispatch(setSearchQuery(''));
  };

  const combinedRecentSearches = [
    ...addedSearches,
    ...(isSearchHistoryCleared ? [] : searchHistory)
  ];

  return (
    <Screen padding="none" edges={['bottom']}>
        <LocationHeader 
          locationName="Home" 
          activeRadius={activeRadius} 
          storeCount={DYNAMIC_RADIUS_OPTIONS.find(o => o.value === activeRadius)?.storeCount || 0}
          onPressRadius={() => setIsRadiusSheetOpen(true)} 
          onPressSearch={() => dispatch(setSearchActive(true))} 
        />

      <ScrollView 
        ref={scrollRef} 
        style={styles.scroll}
        scrollEnabled={isScrollEnabled}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
      >
        {/* Status Card */}
        <LinearGradient
          colors={theme.gradients.heroStrip as readonly [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroStrip}
        >
          <View style={[styles.heroIconWrap, { backgroundColor: theme.colors.accent, shadowColor: theme.colors.text }]}>
            <Icon icon={ShoppingBag} size="md" color="text" />
          </View>
          <View style={styles.heroTextContainer}>
            <ThemedText style={[styles.heroTitle, { fontFamily: theme.fontFamilies.display }]}>
              Bengaluru's <ThemedText style={[styles.heroTitleItalic, { fontFamily: theme.fontFamilies.displayItalic, color: theme.colors.accent }]}>neighbourhood</ThemedText> stores
            </ThemedText>
            <ThemedText style={styles.heroSub}>
              <ThemedText style={styles.heroSubStrong}>{DYNAMIC_RADIUS_OPTIONS.find(o => o.value === activeRadius)?.storeCount} stores</ThemedText> across {categories.filter(c => c.storeCount > 0).length} categories within {activeRadius} km
            </ThemedText>
          </View>
        </LinearGradient>

        <FeaturedCarousel 
          stores={featuredStores} 
          onPressStore={(storeId) => router.push(`/store-listing/store/${storeId}` as any)} 
          onPressInfo={() => setIsSponsoredInfoOpen(true)} 
          onPressSeeAll={() => router.push({
            pathname: '/store-listing/[category]',
            params: { category: 'all', name: 'Featured Stores' },
          } as any)}
        />

        {emptyCategory ? (
          <EmptyCategoryView 
            categoryName={emptyCategory.name} 
            activeRadius={activeRadius}
            onExpandRadius={handleExpandRadius}
            onNotifyMe={handleNotifyMe}
            isNotified={isNotified}
          />
        ) : (
          <View style={styles.gridSection}>
            <Row align="center" justify="space-between" style={styles.sectionTitle}>
              <ThemedText style={[styles.sectionTitleText, { color: theme.colors.text, fontFamily: theme.fontFamilies.display }]}>
                Browse by <ThemedText style={[styles.sectionTitleItalic, { color: theme.colors.primary, fontFamily: theme.fontFamilies.displayItalic }]}>category</ThemedText>
              </ThemedText>
              <TouchableOpacity onPress={toggleReorderMode} style={styles.sectionTitleLink}>
                <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.primary }}>
                  {reorderMode ? 'Done' : 'Reorder'}
                </ThemedText>
              </TouchableOpacity>
            </Row>

            {reorderMode && (
              <View style={[styles.reorderHint, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
                <Icon icon={ShoppingBag} size="sm" color="primary" />
                <ThemedText variant="caption" color="primary" style={{ fontWeight: '700' }}>
                  Drag tiles to reorder · We'll save your preference
                </ThemedText>
              </View>
            )}

            <CategoryGrid 
              categories={displayCategories} 
              reorderMode={reorderMode} 
              onPressCategory={handleCategoryPress} 
              setScrollEnabled={setIsScrollEnabled}
              onReorderComplete={(newOrder) => setDisplayCategories(newOrder)}
            />
          </View>
        )}

        {/* Why Local Banner */}
        <LinearGradient
          colors={theme.gradients.whyLocal as readonly [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.whyLocal, { borderColor: theme.colors.successBorder }]}
        >
          <View style={[styles.whyLocalIcon, { backgroundColor: theme.colors.primary }]}>
            <Icon icon={Heart} size="md" color="surface" />
          </View>
          <View style={styles.flex1}>
            <ThemedText style={[styles.whyLocalTitle, { fontFamily: theme.fontFamilies.display, color: theme.colors.primaryHover }]}>Support neighbourhood stores</ThemedText>
            <ThemedText style={[styles.whyLocalSub, { color: theme.colors.primaryHover }]}>
              Every order helps a local Bengaluru business · Same-day delivery from nearby
            </ThemedText>
          </View>
        </LinearGradient>
      </ScrollView>

      {/* Modals & Overlays */}
      <RadiusSheet 
        visible={isRadiusSheetOpen}
        activeRadius={activeRadius}
        options={DYNAMIC_RADIUS_OPTIONS as any}
        onClose={() => setIsRadiusSheetOpen(false)}
        onSelect={(val) => {
          dispatch(setActiveRadius(val));
          setIsRadiusSheetOpen(false);
          setEmptyCategory(null);
        }}
      />

      <SearchOverlay 
        visible={isSearchActive}
        query={searchQuery}
        onChangeQuery={(q: string) => dispatch(setSearchQuery(q))}
        onClose={() => dispatch(setSearchActive(false))}
        recentSearches={combinedRecentSearches}
        trendingSearches={trendingSearches}
        onClearRecentSearches={() => {
          setIsSearchHistoryCleared(true);
          setAddedSearches([]);
        }}
        onRemoveRecentSearch={(itemToRemove) => {
          setAddedSearches(prev => prev.filter(item => item.id !== itemToRemove.id));
        }}
        searchResults={searchResults}
        isSearching={isSearching}
        onSubmitQuery={(item) => {
          handleAddSearch(item);
          dispatch(setSearchActive(false));
          if (item && item.storeId) {
            router.push(`/store-listing/store/${item.storeId}` as any);
          } else if (typeof item === 'string') {
            // fallback if it's just a string, no navigation since no storeId is known
          }
        }}
      />

      <SponsoredInfoModal 
        visible={isSponsoredInfoOpen}
        onClose={() => setIsSponsoredInfoOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  heroStrip: {
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 4,
  },
  heroTextContainer: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: '500',
    color: 'white',
    letterSpacing: -0.01,
    marginBottom: 2,
  },
  heroTitleItalic: {
    fontSize: 17,
    fontWeight: '500',
  },
  heroSub: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 15.4,
  },
  heroSubStrong: {
    fontSize: 11,
    color: 'white',
    fontWeight: '700',
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitleText: {
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  sectionTitleItalic: {
    fontSize: 18,
    fontWeight: '500',
  },
  sectionTitleLink: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
  },
  whyLocal: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  whyLocalIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyLocalTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  whyLocalSub: {
    fontSize: 11,
    opacity: 0.85,
    lineHeight: 15.4,
  },
  flex1: {
    flex: 1,
  },
  gridSection: {
    marginBottom: 24,
  },
  reorderHint: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 10,
    borderRadius: 12,
    borderStyle: 'dashed',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});

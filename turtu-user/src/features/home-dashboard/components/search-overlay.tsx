import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { BackHandler, Pressable, ScrollView, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, Search, X, Clock } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearchActive, setSearchQuery } from '@/features/home-dashboard/store/home-slice';
import { selectSearchActive } from '@/features/home-dashboard/store/selectors';
import type { ServiceTileKey } from '@/features/home-dashboard/types';
import { allResults, initialRecentSearches, trendingSearches, categoryLabels, type SearchResult } from '@/features/home-dashboard/components/search-data';
import { searchCategoryIcons } from '@/icons/category-icons';
import { useListRestaurantsQuery } from '@/features/restaurants/services/restaurants-api';
import { mockRestaurantDetail } from '@/features/restaurants/services/mock-data';
import { SearchEmptyScreen } from '@/features/empty-states';

type SearchOverlayProps = {
  onResultPress?: (result: SearchResult | any) => void;
  mode?: 'home' | 'restaurant-list' | 'restaurant-detail';
  visible?: boolean;
  onClose?: () => void;
  restaurantId?: string;
};

export function SearchOverlay({ 
  onResultPress, 
  mode = 'home', 
  visible = false, 
  onClose,
  restaurantId 
}: SearchOverlayProps) {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const reduxActive = useAppSelector(selectSearchActive);
  
  const isHome = mode === 'home';
  const active = isHome ? reduxActive : visible;

  const inputRef = useRef<TextInput>(null);
  const [localQuery, setLocalQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(initialRecentSearches);

  // Use local query if not home, otherwise we still maintain localQuery in sync for simplicity
  const query = localQuery;

  const { data: listData } = useListRestaurantsQuery(
    { searchQuery: query },
    { skip: mode !== 'restaurant-list' || query.length < 2 }
  );

  const results = useMemo(() => {
    if (query.length < 2) return [];
    const lower = query.toLowerCase();

    if (mode === 'home') {
      return allResults.filter(
        (r) =>
          r.name.toLowerCase().includes(lower) ||
          r.meta.toLowerCase().includes(lower),
      );
    }

    if (mode === 'restaurant-list') {
      const items = listData?.items ?? [];
      return items.map(r => ({
        id: r.id,
        name: r.name,
        meta: r.cuisine + ' · ' + r.rating,
        category: 'food',
        originalItem: r
      }));
    }

    if (mode === 'restaurant-detail' && restaurantId) {
      const details = mockRestaurantDetail[restaurantId] ?? mockRestaurantDetail[restaurantId.replace('rest-', '')] ?? mockRestaurantDetail['1'];
      if (!details) return [];
      const found: any[] = [];
      const seenIds = new Set<string>();
      
      for (const section of details.sections) {
        for (const item of section.items) {
          if (!seenIds.has(item.id) && (item.name.toLowerCase().includes(lower) || item.desc?.toLowerCase().includes(lower))) {
            seenIds.add(item.id);
            found.push({
              id: item.id,
              name: item.name,
              meta: `₹${item.price}` + (item.bestseller ? ' · Bestseller' : ''),
              category: 'food',
              originalItem: item,
            });
          }
        }
      }
      return found;
    }

    return [];
  }, [query, mode, listData, restaurantId]);

  const handleClose = useCallback(() => {
    if (isHome) {
      dispatch(setSearchActive(false));
      dispatch(setSearchQuery(''));
    }
    setLocalQuery('');
    onClose?.();
  }, [isHome, dispatch, onClose]);

  const handleChange = useCallback((text: string) => {
    setLocalQuery(text);
    if (isHome) dispatch(setSearchQuery(text));
  }, [isHome, dispatch]);

  const handleClear = useCallback(() => {
    setLocalQuery('');
    if (isHome) dispatch(setSearchQuery(''));
    inputRef.current?.focus();
  }, [isHome, dispatch]);

  const handleRecentTap = useCallback((term: string) => {
    setLocalQuery(term);
    if (isHome) dispatch(setSearchQuery(term));
  }, [isHome, dispatch]);

  const handleRemoveRecent = useCallback((term: string) => {
    setRecentSearches((prev) => prev.filter((s) => s !== term));
  }, []);

  const handleClearAllRecent = useCallback(() => {
    setRecentSearches([]);
  }, []);

  useEffect(() => {
    if (!active) return;
    const onBack = () => {
      handleClose();
      if (isHome) router.replace('/(app)/(tabs)');
      return true;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBack);
    return () => subscription.remove();
  }, [active, handleClose, router, isHome]);

  if (!active) return null;

  const grouped = results.reduce<Record<string, SearchResult[]>>((acc, r) => {
    (acc[r.category] ??= []).push(r);
    return acc;
  }, {});

  const categoryColors: Record<string, string> = {
    food: theme.palette.amber,
    grocery: theme.palette.sage,
    stores: theme.palette.infoBorder,
    parcel: theme.colors.border,
  };

  return (
    <View
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: theme.colors.background,
        zIndex: 999,
      }}
    >
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingTop: 47,
          paddingHorizontal: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.sm,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: 1.5,
            borderColor: query ? theme.colors.primary : theme.colors.border,
            borderRadius: theme.radii.card,
            paddingVertical: theme.spacing.sm,
            paddingHorizontal: theme.spacing.sm + 4,
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.sm,
          }}
        >
          <Icon icon={Search} color="textMuted" size="sm" />
          <TextInput
            ref={inputRef}
            autoFocus
            value={query}
            onChangeText={handleChange}
            placeholder={
              mode === 'home' ? "Search for food, groceries, stores..." :
              mode === 'restaurant-list' ? "Search restaurants and dishes..." :
              "Search inside restaurant..."
            }
            placeholderTextColor={theme.colors.textMuted}
            style={{
              flex: 1,
              fontSize: 14,
              color: theme.palette.midnight,
              fontFamily: theme.fontFamilies.body,
              padding: 0,
              outlineStyle: 'none' as any,
              outlineWidth: 0 as any,
            }}
          />
          {query ? (
            <Pressable onPress={handleClear}>
              <Icon icon={X} color="textMuted" size="sm" />
            </Pressable>
          ) : null}
        </View>
        <Pressable onPress={handleClose} style={{ padding: 6 }}>
          <ThemedText variant="body" color="textSecondary">
            Cancel
          </ThemedText>
        </Pressable>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: theme.spacing.xl }}
      >
        {query.length === 0 ? (
          <>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: theme.spacing.xs,
                marginBottom: theme.spacing.md,
              }}
            >
              <ThemedText variant="label">
                RECENT SEARCHES
              </ThemedText>
              {recentSearches.length > 0 ? (
                <Pressable onPress={handleClearAllRecent} style={{ padding: 4 }}>
                  <ThemedText
                    variant="caption"
                    style={{ color: theme.palette.forest, fontWeight: '600' }}
                  >
                    Clear all
                  </ThemedText>
                </Pressable>
              ) : null}
            </View>
            {recentSearches.map((s) => (
              <Pressable
                key={s}
                onPress={() => handleRecentTap(s)}
                style={({ pressed }) => [
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: theme.spacing.md,
                    paddingVertical: theme.spacing.md,
                    borderBottomWidth: 1,
                    borderBottomColor: theme.colors.border,
                    opacity: pressed ? 0.6 : 1,
                  },
                ]}
              >
                <Icon icon={Clock} color="textMuted" size="sm" />
                <ThemedText variant="body" style={{ flex: 1 }}>
                  {s}
                </ThemedText>
                <Pressable
                  onPress={() => handleRemoveRecent(s)}
                  hitSlop={8}
                  style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: 4 })}
                >
                  <Icon icon={X} color="textMuted" size="sm" />
                </Pressable>
              </Pressable>
            ))}

            <ThemedText
              variant="label"
              style={{ marginTop: theme.spacing.xxl, marginBottom: theme.spacing.md }}
            >
              TRENDING
            </ThemedText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
              {trendingSearches.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => handleRecentTap(s)}
                  style={({ pressed }) => ({
                    backgroundColor: theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radii.pill,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.sm + 4,
                    opacity: pressed ? 0.7 : 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 5,
                  })}
                >
                  <ThemedText style={{ color: theme.palette.danger, fontSize: 12 }}>🔥</ThemedText>
                  <ThemedText variant="small">{s}</ThemedText>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        {query.length >= 2 && results.length === 0 ? (
          <SearchEmptyScreen
            query={query}
            onClearSearch={handleClear}
            onSearchTerm={handleChange}
          />
        ) : null}

        {query.length >= 2 && results.length > 0
          ? Object.entries(grouped).map(([category, items]) => (
              <View key={category} style={{ marginBottom: theme.spacing.xl }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: theme.spacing.md,
                  }}
                >
                  <ThemedText variant="label">
                    {categoryLabels[category as ServiceTileKey]?.toUpperCase() ?? category.toUpperCase()}
                  </ThemedText>
                  {category !== 'parcel' ? (
                    <Pressable style={{ padding: theme.spacing.xs }}>
                      <ThemedText
                        variant="caption"
                        style={{ color: theme.palette.forest, fontWeight: '700' }}
                      >
                        View all
                      </ThemedText>
                    </Pressable>
                  ) : null}
                </View>
                {items.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => onResultPress?.(item)}
                    style={({ pressed }) => [
                      {
                        backgroundColor: theme.colors.surface,
                        borderRadius: theme.radii.card,
                        padding: theme.spacing.md,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: theme.spacing.md,
                        marginBottom: theme.spacing.sm,
                        transform: pressed ? [{ scale: 0.98 }] : [],
                      },
                    ]}
                  >
                    <View
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: theme.radii.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: categoryColors[category] || theme.colors.border,
                        overflow: 'hidden',
                      }}
                    >
                      <Icon icon={searchCategoryIcons[category as ServiceTileKey] ?? Search} color="textOnDark" size="md" />
                    </View>
                    <View style={{ flex: 1 }}>
                      <ThemedText
                        variant="bodyStrong"
                        style={{ fontSize: 14, marginBottom: theme.spacing.xs }}
                        numberOfLines={1}
                      >
                        {item.name}
                      </ThemedText>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <ThemedText
                          variant="small"
                          color="textSecondary"
                          style={{ fontSize: 11 }}
                        >
                          {item.meta}
                        </ThemedText>
                        {/· \d\.\d$/.test(item.meta) ? (
                          <Image
                            source={require('@assets/homedashboard-icons/star-icon.png')}
                            style={{ width: 16, height: 16, marginLeft: 3 }}
                            tintColor={theme.palette.amber}
                          />
                        ) : null}
                      </View>
                    </View>
                  </Pressable>
                ))}
              </View>
            ))
          : null}
      </ScrollView>
    </View>
  );
}

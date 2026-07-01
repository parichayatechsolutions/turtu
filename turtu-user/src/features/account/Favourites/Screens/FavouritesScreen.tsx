import { useState, useMemo } from 'react';
import { View, FlatList, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Heart } from '@/icons';
import { useTheme } from '@/theme';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectFavouritesTab, selectFavouritesSort } from '@/features/account/Favourites/Store/Selectors';
import { setActiveTab, setActiveSort } from '@/features/account/Favourites/Store/FavouritesSlice';
import { favouritesApi } from '@/features/account/Favourites/Services/FavouritesApi';
import { FavouriteTabs } from '@/features/account/Favourites/Components/FavouriteTabs';
import { SortRow } from '@/features/account/Favourites/Components/SortRow';
import { MerchantCard } from '@/features/account/Favourites/Components/MerchantCard';
import { DishCard } from '@/features/account/Favourites/Components/DishCard';
import { AddressCard } from '@/features/account/Favourites/Components/AddressCard';
import { EmptyState } from '@/features/account/Favourites/Components/EmptyState';
import { SortSheet } from '@/features/account/Favourites/Components/SortSheet';
import { OptionsSheet } from '@/features/account/Favourites/Components/OptionsSheet';
import { UndoSnackbar } from '@/features/account/Favourites/Components/UndoSnackbar';

import { addToCart } from '@/features/restaurants/store/CartSlice';
import { addGroceryItem } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';

import type {
  FavouriteTab,
  FavouriteSortOption,
  FavouriteMerchant,
  FavouriteDish,
  FavouriteAddress,
  FavouriteCounts,
} from '@/features/account/Favourites/Types';

export function FavouritesScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const activeTab = useAppSelector(selectFavouritesTab);
  const activeSort = useAppSelector(selectFavouritesSort);

  const { data } = favouritesApi.useListFavouritesQuery();
  const [removeFavourite] = favouritesApi.useRemoveFavouriteMutation();
  const [undoRemove] = favouritesApi.useUndoRemoveFavouriteMutation();

  const [sortSheetVisible, setSortSheetVisible] = useState(false);
  const [optionsVisible, setOptionsVisible] = useState(false);
  const [activeMerchant, setActiveMerchant] = useState<FavouriteMerchant | null>(null);

  const [snackVisible, setSnackVisible] = useState(false);
  const [snackItemName, setSnackItemName] = useState('');

  // ── Derived Data ──
  const counts = data?.counts ?? { restaurants: 0, stores: 0, dishes: 0, addresses: 0, total: 0 };
  const currentCount = counts[activeTab as keyof Omit<FavouriteCounts, 'total'>] ?? 0;

  const sortedData = useMemo(() => {
    if (!data) return [];
    let list: any[] = [];
    if (activeTab === 'restaurants') list = [...data.restaurants];
    else if (activeTab === 'stores') list = [...data.stores];
    else if (activeTab === 'dishes') list = [...data.dishes];
    else list = [...data.addresses];

    return list.sort((a, b) => {
      switch (activeSort) {
        case 'name-az':
          return (a.name || a.label).localeCompare(b.name || b.label);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'distance':
          return (a.distanceKm || 0) - (b.distanceKm || 0);
        case 'most-ordered':
          return (b.orderCount || b.deliveryCount || 0) - (a.orderCount || a.deliveryCount || 0);
        case 'recently-added':
        default:
          return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime();
      }
    });
  }, [data, activeTab, activeSort]);

  // ── Handlers ──
  const handleTabChange = (tab: FavouriteTab) => {
    dispatch(setActiveTab(tab));
  };

  const handleSortChange = (sort: FavouriteSortOption) => {
    dispatch(setActiveSort(sort));
    setSortSheetVisible(false);
  };

  const handleRemove = (id: string, name: string) => {
    removeFavourite({ id, type: activeTab });
    setSnackItemName(name);
    setSnackVisible(true);
  };

  const handleUndo = () => {
    setSnackVisible(false);
    undoRemove();
  };

  const sortLabelMap: Record<FavouriteSortOption, string> = {
    'recently-added': 'recently added',
    'name-az': 'name (A-Z)',
    'rating': 'rating',
    'distance': 'distance',
    'most-ordered': 'most ordered',
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + theme.spacing.md,
          paddingHorizontal: theme.spacing.md,
          paddingBottom: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          zIndex: 10,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 38,
            height: 38,
            borderRadius: theme.radii.md,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.colors.surface,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs }}>
            <ThemedText
              variant="h1"
            >
              Favourites
            </ThemedText>
            <Icon icon={Heart} size="md" color={theme.palette.danger} fill={theme.palette.danger} />
          </View>
          <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {counts.total}
            </ThemedText>
            {' saved · across 4 verticals'}
          </ThemedText>
        </View>
      </View>

      {/* Tabs */}
      <FavouriteTabs activeTab={activeTab} counts={counts} onSelect={handleTabChange} />

      {/* Body */}
      <FlatList
        data={sortedData}
        keyExtractor={(item) => item.id}
        key={activeTab === 'dishes' ? 'grid' : 'list'}
        numColumns={activeTab === 'dishes' ? 2 : 1}
        columnWrapperStyle={
          activeTab === 'dishes'
            ? { paddingHorizontal: theme.spacing.lg, gap: theme.spacing.md, marginBottom: theme.spacing.md }
            : undefined
        }
        contentContainerStyle={{
          paddingTop: theme.spacing.md,
          paddingBottom: insets.bottom + 80,
        }}
        ListHeaderComponent={
          <SortRow
            count={currentCount}
            categoryLabel={activeTab}
            sortLabel={sortLabelMap[activeSort as FavouriteSortOption]}
            onSort={() => setSortSheetVisible(true)}
          />
        }
        ListEmptyComponent={
          <EmptyState
            tab={activeTab}
            isGlobalEmpty={counts.total === 0}
            onCta={() => {
              if (activeTab === 'restaurants' || activeTab === 'stores' || activeTab === 'dishes') {
                router.replace('/(app)/(tabs)/' as any);
              } else {
                router.push('/(app)/(tabs)/profile' as any);
              }
            }}
          />
        }
        renderItem={({ item }) => {
          if (activeTab === 'restaurants' || activeTab === 'stores') {
            const merchant = item as FavouriteMerchant;
            return (
              <MerchantCard
                merchant={merchant}
                onPress={(m) => {
                  if (m.vertical === 'store') router.push(`/(app)/store/${m.id}` as any);
                  else router.push(`/(app)/restaurant/${m.id}` as any);
                }}
                onOrder={(m) => {
                  if (m.vertical === 'store') router.push(`/(app)/store/${m.id}` as any);
                  else router.push(`/(app)/restaurant/${m.id}` as any);
                }}
                onVisitMenu={(m) => {
                  if (m.vertical === 'store') router.push(`/(app)/store/${m.id}` as any);
                  else router.push(`/(app)/restaurant/${m.id}` as any);
                }}
                onMore={(m) => {
                  setActiveMerchant(m);
                  setOptionsVisible(true);
                }}
                onRemove={(m) => handleRemove(m.id, m.name)}
              />
            );
          }
          if (activeTab === 'dishes') {
            const dish = item as FavouriteDish;
            return (
              <DishCard
                dish={dish}
                onAdd={(d) => {
                  const isGrocery = d.vertical === 'store' || d.merchantName?.toLowerCase() === 'instamart';
                  if (isGrocery) {
                    dispatch(
                      addGroceryItem({
                        id: d.id,
                        name: d.name,
                        priceInPaise: d.priceInPaise,
                        originalPriceInPaise: d.priceInPaise,
                        weightLabel: '1 unit',
                        weightGrams: 0,
                        imageUrl: d.imageUrl,
                        categoryId: 'favourites',
                      } as any)
                    );
                    router.push('/(app)/grocery-cart' as any);
                  } else {
                    dispatch(
                      addToCart({
                        itemId: d.id,
                        restaurantId: d.merchantId || 'unknown_restaurant',
                        restaurantName: d.merchantName,
                        name: d.name,
                        price: d.priceInPaise / 100,
                        isVeg: d.isVeg,
                        imageUrl: d.imageUrl,
                      } as any)
                    );
                    router.push('/(app)/cart' as any);
                  }
                }}
                onRemove={(d) => handleRemove(d.id, d.name)}
              />
            );
          }
          if (activeTab === 'addresses') {
            const addr = item as FavouriteAddress;
            return (
              <AddressCard
                address={addr}
                onRemove={(a) => handleRemove(a.id, a.label)}
              />
            );
          }
          return null;
        }}
      />

      {/* Overlays */}
      <SortSheet
        visible={sortSheetVisible}
        onClose={() => setSortSheetVisible(false)}
        currentSort={activeSort}
        onApply={handleSortChange}
      />

      <OptionsSheet
        visible={optionsVisible}
        merchantName={activeMerchant?.name ?? ''}
        onClose={() => setOptionsVisible(false)}
        onOrderAgain={() => {
          setOptionsVisible(false);
          if (activeMerchant) {
            if (activeMerchant.vertical === 'store') router.push(`/(app)/store/${activeMerchant.id}` as any);
            else router.push(`/(app)/restaurant/${activeMerchant.id}` as any);
          }
        }}
        onVisitPage={() => {
          setOptionsVisible(false);
          if (activeMerchant) {
            if (activeMerchant.vertical === 'store') router.push(`/(app)/store/${activeMerchant.id}` as any);
            else router.push(`/(app)/restaurant/${activeMerchant.id}` as any);
          }
        }}
        onShare={() => {}}
        onRemove={() => {
          if (activeMerchant) {
            handleRemove(activeMerchant.id, activeMerchant.name);
          }
        }}
      />

      <UndoSnackbar
        visible={snackVisible}
        itemName={snackItemName}
        onUndo={handleUndo}
        onDismiss={() => setSnackVisible(false)}
      />
    </View>
  );
}

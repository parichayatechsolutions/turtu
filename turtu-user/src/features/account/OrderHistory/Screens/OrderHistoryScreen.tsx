import { useCallback, useMemo, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Pressable,
  SectionList,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme';
import { Icon, ListFilter, ArrowLeft } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast';
import { useRouter } from 'expo-router';

import { useListOrdersQuery, useReorderMutation, useSubmitRatingMutation } from '@/features/account/OrderHistory/Services/OrderHistoryApi';
import {
  setVertical,
  setSort,
  setFilterStatus,
  setSearchQuery,
  clearFilters,
  setHasActiveFilters,
} from '@/features/account/OrderHistory/Store/OrderHistorySlice';
import {
  selectActiveVertical,
  selectActiveSort,
  selectActiveFilterStatus,
  selectSearchQuery,
  selectHasActiveFilters,
} from '@/features/account/OrderHistory/Store/Selectors';

import type { RepoOrder } from '@/services/OrderRepo';
import type { OrderVertical, SortOption, FilterStatus } from '@/features/account/OrderHistory/Types';

import { SearchBar } from '@/features/account/OrderHistory/Components/SearchBar';
import { VerticalFilterPills } from '@/features/account/OrderHistory/Components/VerticalFilterPills';
import { StatusSegments } from '@/features/account/OrderHistory/Components/StatusSegments';
import { OrderCard } from '@/features/account/OrderHistory/Components/OrderCard';
import { SortFilterSheet } from '@/features/account/OrderHistory/Components/SortFilterSheet';
import { RateSheet } from '@/features/account/OrderHistory/Components/RateSheet';
import { EmptyState } from '@/features/account/OrderHistory/Components/EmptyState';

export function OrderHistoryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const toast = useToast();

  // Client-side filter state
  const activeVertical = useAppSelector(selectActiveVertical);
  const activeSort = useAppSelector(selectActiveSort);
  const activeFilterStatus = useAppSelector(selectActiveFilterStatus);
  const searchQuery = useAppSelector(selectSearchQuery);
  const hasActiveFilters = useAppSelector(selectHasActiveFilters);

  // Server data
  const { data, isLoading, refetch, isFetching } = useListOrdersQuery();
  const [reorder] = useReorderMutation();
  const [submitRating] = useSubmitRatingMutation();

  // UI state
  const [sortSheetVisible, setSortSheetVisible] = useState(false);
  const [rateSheetVisible, setRateSheetVisible] = useState(false);
  const [rateOrder, setRateOrder] = useState<RepoOrder | null>(null);

  // ── Derived filtered/sorted list ──
  const filteredOrders = useMemo(() => {
    let items = data?.items ?? [];
    const counts = data?.counts ?? { all: 0, food: 0, grocery: 0, parcel: 0, stores: 0, live: 0 };

    // Vertical
    if (activeVertical !== 'all') {
      items = items.filter((o) => o.vertical === activeVertical);
    }

    // Status segment
    if (activeFilterStatus === 'live') {
      items = items.filter((o) => o.status === 'live');
    } else if (activeFilterStatus === 'delivered') {
      items = items.filter((o) => o.status === 'completed');
    } else if (activeFilterStatus === 'cancelled') {
      items = items.filter((o) => o.status === 'cancelled' || o.status === 'refunded');
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter((o) => o.searchableText.toLowerCase().includes(q));
    }

    // Sort
    items = [...items].sort((a, b) => {
      switch (activeSort) {
        case 'newest':
          return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
        case 'oldest':
          return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
        case 'amount-high':
          return b.totalAmount - a.totalAmount;
        case 'amount-low':
          return a.totalAmount - a.totalAmount;
      }
    });

    // Filter status sub-filter
    if (activeFilterStatus === 'live') {
      items = items.filter((o) => o.status === 'live');
    } else if (activeFilterStatus === 'delivered') {
      items = items.filter((o) => o.status === 'completed');
    } else if (activeFilterStatus === 'cancelled') {
      items = items.filter((o) => o.status === 'cancelled' || o.status === 'refunded');
    } else if (activeFilterStatus === 'completed') {
      items = items.filter((o) => o.status === 'completed' || o.status === 'cancelled' || o.status === 'refunded');
    }

    return items;
  }, [data, activeVertical, activeSort, activeFilterStatus, searchQuery]);

  const isEmpty = !isLoading && filteredOrders.length === 0;

  // ── Determine empty state type ──
  const emptyType = useMemo((): 'no-orders' | 'search' | 'filter' | 'intersection' => {
    if (searchQuery) return 'search';
    if (activeFilterStatus !== 'all' || activeSort !== 'newest') {
      if (activeVertical !== 'all') return 'intersection';
      return 'filter';
    }
    return 'no-orders';
  }, [searchQuery, activeVertical, activeFilterStatus, activeSort]);

  // ── Generate sections ──
  const sections = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders: RepoOrder[] = [];
    const earlierOrders: RepoOrder[] = [];

    filteredOrders.forEach((o) => {
      const orderDate = new Date(o.orderDate);
      if (orderDate >= today) {
        todayOrders.push(o);
      } else {
        earlierOrders.push(o);
      }
    });

    const result = [];
    if (todayOrders.length > 0) result.push({ title: 'Today', data: todayOrders });
    if (earlierOrders.length > 0) result.push({ title: 'Earlier', data: earlierOrders });

    return result;
  }, [filteredOrders]);

  // ── Handlers ──
  const handleVertical = useCallback(
    (v: OrderVertical) => {
      dispatch(setVertical(v));
      dispatch(setHasActiveFilters(v !== 'all' || activeFilterStatus !== 'all' || activeSort !== 'newest' || searchQuery !== ''));
    },
    [dispatch, activeFilterStatus, activeSort, searchQuery],
  );

  const handleStatus = useCallback(
    (status: 'all' | 'live' | 'completed') => {
      if (status === 'live') {
        dispatch(setFilterStatus('live'));
        dispatch(setHasActiveFilters(true));
      } else if (status === 'completed') {
        dispatch(setFilterStatus('completed'));
        dispatch(setHasActiveFilters(true));
      } else if (status === 'all') {
        dispatch(setFilterStatus('all'));
        dispatch(setHasActiveFilters(activeVertical !== 'all' || activeSort !== 'newest' || searchQuery !== ''));
      }
    },
    [dispatch, activeVertical, activeSort, searchQuery],
  );

  const handleSearch = useCallback(
    (text: string) => {
      dispatch(setSearchQuery(text));
      dispatch(setHasActiveFilters(text !== '' || activeVertical !== 'all' || activeFilterStatus !== 'all' || activeSort !== 'newest'));
    },
    [dispatch, activeVertical, activeFilterStatus, activeSort],
  );

  const handleSortApply = useCallback(
    (sort: SortOption, filterStatus: FilterStatus) => {
      dispatch(setSort(sort));
      dispatch(setFilterStatus(filterStatus));
      dispatch(setHasActiveFilters(true));
      setSortSheetVisible(false);
      toast.show(
        sort !== 'newest'
          ? `Sorted: ${sort === 'oldest' ? 'Oldest first' : sort === 'amount-high' ? 'Amount: high to low' : 'Amount: low to high'}`
          : 'Filters applied',
        'success',
      );
    },
    [dispatch, toast],
  );

  const handleSortReset = useCallback(() => {
    dispatch(setSort('newest'));
    dispatch(setFilterStatus('all'));
    dispatch(setHasActiveFilters(false));
    setSortSheetVisible(false);
    toast.show('Filters reset', 'success');
  }, [dispatch, toast]);

  const handleClearFilters = useCallback(() => {
    dispatch(clearFilters());
    toast.show('Filters cleared', 'success');
  }, [dispatch, toast]);

  const handleReorder = useCallback(
    async (order: RepoOrder) => {
      try {
        await reorder({ orderId: order.id }).unwrap();
        toast.show(`Cart prefilled with ${order.merchantName} items`, 'success');
      } catch {
        toast.show('Unable to reorder. Please try again.', 'error');
      }
    },
    [reorder, toast],
  );

  const handleRate = useCallback((order: RepoOrder) => {
    setRateOrder(order);
    setRateSheetVisible(true);
  }, []);

  const handleRateSubmit = useCallback(
    async (rating: number, feedback?: string) => {
      if (!rateOrder) return;
      try {
        await submitRating({ orderId: rateOrder.id, rating, feedback }).unwrap();
        setRateSheetVisible(false);
        setRateOrder(null);
        toast.show(`${rating}-star rating submitted · Thanks!`, 'success');
      } catch {
        toast.show('Failed to submit rating. Please try again.', 'error');
      }
    },
    [rateOrder, submitRating, toast],
  );

  const handleTrack = useCallback(
    (order: RepoOrder) => {
      if (order.vertical === 'grocery') {
        router.push({ pathname: '/(app)/grocery-live-tracking', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'food') {
        router.push({ pathname: '/(app)/live-tracking', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'parcel') {
        router.push({ pathname: '/(app)/pick-and-drop/parcel-tracking', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'stores') {
        router.push({ pathname: '/(app)/local-store-tracking', params: { orderId: order.id } } as any);
      } else {
        toast.show(`→ Track order · ${order.orderId}`);
      }
    },
    [router, toast],
  );

  const handleBill = useCallback(
    (order: RepoOrder) => {
      toast.show(`→ Bill breakdown · ${order.orderId}`);
    },
    [toast],
  );

  const handleHelp = useCallback(
    (order: RepoOrder) => {
      router.push('/help-support');
    },
    [router],
  );

  const handleVisit = useCallback(
    (order: RepoOrder) => {
      toast.show(`→ ${order.merchantName} store page`, 'success');
    },
    [toast],
  );

  const handleCardPress = useCallback(
    (order: RepoOrder) => {
      if (order.vertical === 'grocery') {
        router.push({ pathname: '/(app)/grocery-order-confirmed', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'food') {
        router.push({ pathname: '/(app)/order-confirmed', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'parcel') {
        router.push({ pathname: '/(app)/pick-and-drop/booking-confirmed', params: { orderId: order.id } } as any);
      } else if (order.vertical === 'stores') {
        router.push({ pathname: '/(app)/local-store-order-confirmed', params: { orderId: order.id } } as any);
      } else {
        toast.show(`→ Order detail ${order.id}`);
      }
    },
    [router, toast],
  );

  // ── Render ──
  const renderItem = useCallback(
    ({ item }: { item: RepoOrder }) => (
      <OrderCard
        order={item}
        onPress={handleCardPress}
        onTrack={handleTrack}
        onReorder={handleReorder}
        onRate={item.rated ? undefined : handleRate}
        onBill={handleBill}
        onHelp={handleHelp}
        onVisit={handleVisit}
      />
    ),
    [handleCardPress, handleTrack, handleReorder, handleRate, handleBill, handleHelp, handleVisit],
  );

  const keyExtractor = useCallback((item: RepoOrder) => item.id, []);

  const liveCount = data?.counts?.live ?? 0;
  const totalCount = filteredOrders.length;
  const isTotalEmpty = data?.counts?.all === 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Top nav */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingTop: insets.top + theme.spacing.md,
          paddingBottom: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 38,
            height: 38,
            borderRadius: theme.radii.card,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h2" style={{ lineHeight: 24 }}>
            Order history
          </ThemedText>
          <ThemedText variant="caption" color="textMuted">
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {totalCount} {totalCount === 1 ? 'order' : 'orders'}
            </ThemedText>
            {liveCount > 0 && ` · ${liveCount} ongoing`}
          </ThemedText>
        </View>

        {/* Filter button with badge */}
        <Pressable
          onPress={() => setSortSheetVisible(true)}
          style={({ pressed }) => ({
            width: 38,
            height: 38,
            borderRadius: theme.radii.card,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ListFilter} size="sm" color={theme.colors.text} />
          {hasActiveFilters && (
            <View
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: theme.palette.amber,
                borderWidth: 2,
                borderColor: theme.colors.surface,
              }}
            />
          )}
        </Pressable>
      </View>

      {/* Search bar */}
      {!isTotalEmpty && <SearchBar value={searchQuery} onChange={handleSearch} matchCount={totalCount} />}

      {/* Vertical filter pills */}
      <VerticalFilterPills
        counts={data?.counts ?? { all: 0, food: 0, grocery: 0, parcel: 0, stores: 0, live: 0 }}
        activeVertical={activeVertical}
        onSelect={handleVertical}
      />

      {/* Status segments */}
      {!isTotalEmpty && (
        <StatusSegments
          activeStatus={activeFilterStatus === 'live' ? 'live' : activeFilterStatus !== 'all' ? 'completed' : 'all'}
          liveCount={liveCount}
          onSelect={handleStatus}
        />
      )}

      {/* Order list */}
      {isEmpty ? (
        <View style={{ flex: 1, paddingTop: emptyType === 'no-orders' ? 0 : theme.spacing['4xl'] }}>
          <EmptyState type={emptyType} searchTerm={searchQuery} onClearFilters={handleClearFilters} activeVertical={activeVertical} />
        </View>
      ) : (
        <SectionList
          sections={sections}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section: { title } }) => (
            <ThemedText
              variant="caption"
              color="textSecondary"
              style={{
                marginLeft: theme.spacing.lg,
                marginBottom: theme.spacing.sm,
                marginTop: title === 'Earlier' ? theme.spacing.md : 0,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontWeight: '700',
              }}
            >
              {title}
            </ThemedText>
          )}
          contentContainerStyle={{ paddingTop: theme.spacing.sm, paddingBottom: theme.spacing['4xl'] }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={refetch}
              tintColor={theme.palette.forest}
            />
          }
        />
      )}

      {/* Sort + Filter sheet */}
      <SortFilterSheet
        visible={sortSheetVisible}
        onClose={() => setSortSheetVisible(false)}
        currentSort={activeSort}
        currentFilterStatus={activeFilterStatus}
        onApply={handleSortApply}
        onReset={handleSortReset}
      />

      {/* Rate sheet */}
      <RateSheet
        visible={rateSheetVisible}
        onClose={() => {
          setRateSheetVisible(false);
          setRateOrder(null);
        }}
        order={rateOrder}
        onSubmit={handleRateSubmit}
      />
    </View>
  );
}

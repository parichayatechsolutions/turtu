import { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  FlatList,
  Dimensions,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import * as Clipboard from 'expo-clipboard';
import { useAppDispatch } from '@/store/hooks';

import {
  useListNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllReadMutation,
  useUndoMarkAllReadMutation,
  useMarkAsReadMutation,
  useRateNotificationMutation,
  useRedeemNotificationMutation,
  useDismissNotificationMutation,
  useRestoreNotificationMutation,
  useGetPreferencesQuery,
  useUpdatePreferencesMutation,
} from '../services/notifications-api';
import type { Notification, NotificationCategory } from '../types';
import { NotificationsShimmer, NotificationCardShimmer } from '../components/notifications-shimmer';
import { RatingModal } from '../components/rating-modal';
import { PreferencesModal } from '../components/preferences-modal';
import { NotificationCard } from '../components/notification-card';
import { NotificationTopBar } from '../components/notification-top-bar';
import { NotificationFilterBar } from '../components/notification-filter-bar';
import { NotificationEmptyState } from '../components/notification-empty-state';
import { NotificationPrefsBanner } from '../components/notification-prefs-banner';
import { NotificationUndoSnack } from '../components/notification-undo-snack';
import { useToast } from '@/components/ui/toast';

const { width: SCREEN_WIDTH } = Dimensions.get('window');



export function NotificationsInboxScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  // Component state
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [dismissedQueue, setDismissedQueue] = useState<string[]>([]);
  const [markAllDisabled, setMarkAllDisabled] = useState(false);
  const [undoType, setUndoType] = useState<'dismiss' | 'mark_all'>('dismiss');
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isChangingCategory, setIsChangingCategory] = useState(false);

  // Overlay states
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState<string>('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [prefsModalVisible, setPrefsModalVisible] = useState(false);

  // Throttling double clicks / rapid navigations
  const lastTapTime = useRef<number>(0);

  // Undo snackbar animation states
  const [showUndo, setShowUndo] = useState(false);
  const undoOpacity = useRef(new Animated.Value(0)).current;
  const undoTranslateY = useRef(new Animated.Value(20)).current;
  const undoTimer = useRef<any>(null);
  const dismissedObjects = useRef<Record<string, { notification: Notification; index: number }>>({});
  const dismissedIdsRef = useRef<Set<string>>(new Set());
  const filterListRef = useRef<FlatList>(null);
  const prevItemsSnapshot = useRef<Notification[]>([]);

  // RTK Queries & Mutations
  const {
    data: notificationsData,
    isLoading,
    isFetching,
  } = useListNotificationsQuery({
    category: activeFilter === 'all' ? undefined : activeFilter,
    page: currentPage,
  });

  const { data: unreadData } = useGetUnreadCountQuery();
  const { data: prefsData } = useGetPreferencesQuery();

  const [markAllRead] = useMarkAllReadMutation();
  const [undoMarkAllRead] = useUndoMarkAllReadMutation();
  const [markAsRead] = useMarkAsReadMutation();
  const [rateNotification] = useRateNotificationMutation();
  const [redeemNotification] = useRedeemNotificationMutation();
  const [dismissNotification] = useDismissNotificationMutation();
  const [restoreNotification] = useRestoreNotificationMutation();
  const [updatePreferences] = useUpdatePreferencesMutation();

  // Keep track of accumulated items to simulate infinite scroll
  const [accumulatedItems, setAccumulatedItems] = useState<Notification[]>([]);

  useEffect(() => {
    if (notificationsData?.items) {
      const filtered = notificationsData.items.filter((item) => !dismissedIdsRef.current.has(item.id));
      if (currentPage === 1) {
        setAccumulatedItems(filtered);
      } else if (currentPage === 2) {
        setAccumulatedItems((prev) => {
          const existingIds = new Set(prev.map((item) => item.id));
          const newItems = filtered.filter((item) => !existingIds.has(item.id));
          return [...prev, ...newItems];
        });
      }
    }
  }, [notificationsData, currentPage]);

  // Reset loading/fetching transition states when fetching completes (including instant cache hits)
  useEffect(() => {
    if (!isFetching) {
      setIsLoadingMore(false);
      setIsChangingCategory(false);
    }
  }, [isFetching, notificationsData]);

  // Throttle helper
  const isThrottled = () => {
    const now = Date.now();
    if (now - lastTapTime.current < 1000) return true;
    lastTapTime.current = now;
    return false;
  };

  // Show in-app Toast (delegating to global useToast hook)
  const showToast = useCallback((msg: string, type: 'success' | 'warn' | 'info' = 'info') => {
    toast.show(msg, type === 'warn' ? 'warning' : type);
  }, [toast]);

  // Show Undo Snackbar
  const triggerUndoSnack = useCallback((type: 'dismiss' | 'mark_all', queue?: string[]) => {
    setUndoType(type);
    if (type === 'dismiss' && queue) {
      setDismissedQueue(queue);
    }
    setShowUndo(true);

    Animated.parallel([
      Animated.timing(undoOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.timing(undoTranslateY, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();

    if (undoTimer.current) clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => {
      hideUndoSnack();
    }, 4500); // 4.5 seconds visibility
  }, [undoOpacity, undoTranslateY]);

  const hideUndoSnack = useCallback(() => {
    Animated.parallel([
      Animated.timing(undoOpacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(undoTranslateY, { toValue: 20, duration: 250, useNativeDriver: true }),
    ]).start(() => {
      setShowUndo(false);
      setDismissedQueue([]);
      dismissedObjects.current = {};
      dismissedIdsRef.current.clear();
    });
  }, [undoOpacity, undoTranslateY]);

  // Handles undo action
  const handleUndo = async () => {
    if (isThrottled()) return;

    if (undoType === 'dismiss' && dismissedQueue.length > 0) {
      // Optimistically restore items in local list state immediately
      setAccumulatedItems((prev) => {
        let updated = [...prev];
        const toRestore = dismissedQueue
          .map((id) => dismissedObjects.current[id])
          .filter(Boolean)
          .sort((a, b) => a.index - b.index);

        for (const item of toRestore) {
          if (item.index >= updated.length) {
            updated.push(item.notification);
          } else {
            updated.splice(item.index, 0, item.notification);
          }
          dismissedIdsRef.current.delete(item.notification.id);
        }
        return updated;
      });

      // Clear the saved objects
      dismissedObjects.current = {};

      await Promise.all(dismissedQueue.map((id) => restoreNotification(id)));
      hideUndoSnack();
      showToast(
        dismissedQueue.length === 1 ? 'Notification restored' : 'Notifications restored',
        'success'
      );
    } else if (undoType === 'mark_all') {
      if (prevItemsSnapshot.current.length > 0) {
        setAccumulatedItems(prevItemsSnapshot.current);
        prevItemsSnapshot.current = [];
      }
      await undoMarkAllRead();
      hideUndoSnack();
      showToast('Unread states restored', 'success');
    }
  };

  // Mark notification as read
  const handleMarkAsRead = async (notification: Notification) => {
    if (!notification.isRead) {
      setAccumulatedItems((prev) =>
        prev.map((item) =>
          item.id === notification.id ? { ...item, isRead: true } : item
        )
      );
      await markAsRead(notification.id);
    }
  };

  // Handle Swipe dismissal
  const handleDismiss = async (id: string) => {
    // Find the item and its index in accumulatedItems
    const index = accumulatedItems.findIndex((item) => item.id === id);
    if (index !== -1) {
      const notification = accumulatedItems[index];
      // Save it in our ref for optimistic restore
      dismissedObjects.current[id] = { notification, index };
      
      // Add to dismissedIdsRef
      dismissedIdsRef.current.add(id);
      
      // Optimistically remove from local list state instantly
      setAccumulatedItems((prev) => prev.filter((item) => item.id !== id));
    }

    // Append to dismissed queue
    setDismissedQueue((prev) => {
      const newQueue = [...prev, id];
      dismissNotification(id);
      triggerUndoSnack('dismiss', newQueue);
      return newQueue;
    });
  };

  // Perform bulk actions
  const handleMarkAllRead = async () => {
    if (markAllDisabled) return;

    // Throttle bulk action button
    setMarkAllDisabled(true);
    setTimeout(() => setMarkAllDisabled(false), 2000);

    // Save snapshot of current items before mutating, to support optimistic restore on undo
    prevItemsSnapshot.current = accumulatedItems;

    // Optimistically mark all visible items as read in local state
    setAccumulatedItems((prev) =>
      prev.map((item) =>
        activeFilter === 'all' || item.category === activeFilter
          ? { ...item, isRead: true }
          : item
      )
    );

    try {
      await markAllRead(activeFilter === 'all' ? undefined : activeFilter).unwrap();
      triggerUndoSnack('mark_all');
      showToast('All notifications marked as read', 'success');
    } catch (err) {
      showToast('Failed to mark as read. Please try again.', 'warn');
    }
  };

  // Handle CTA triggers
  const handleCtaPress = async (
    action: string,
    target?: string,
    isExpired?: boolean,
    isRated?: boolean,
    isRedeemed?: boolean,
    notification?: Notification
  ) => {
    if (isThrottled()) return;

    if (notification) {
      await handleMarkAsRead(notification);
    }

    if (isExpired) {
      showToast('This offer has expired', 'warn');
      return;
    }

    if (isRated || isRedeemed) {
      // Button already in complete status, skip
      return;
    }

    switch (action) {
      case 'track':
        // If already tracking, refresh page context instead of push duplicate
        showToast(`→ Live tracking · #${target}`, 'success');
        router.replace({ pathname: '/(app)/live-tracking', params: { orderId: target } } as any);
        break;
      case 'rate':
        setSelectedNotificationId(notification?.id || '');
        setSelectedOrderId(target || '');
        setRatingModalVisible(true);
        break;
      case 'wallet':
        showToast('→ Wallet · See balance ₹550', 'success');
        router.push('/(app)/(tabs)/profile' as any);
        break;
      case 'restaurant':
        // Code Auto-apply: auto copy promo code and save it in cart state
        if (target === '1' || target === 'meghana') {
          try {
            const { applyLocalCoupon } = await import(
              '@/features/local-stores/store/local-store-cart-slice'
            );
            dispatch(
              applyLocalCoupon({
                code: 'MEGHANA30',
                discountInPaise: 15000,
                title: 'Flat 30% off',
              })
            );
            
            const { applyCoupon } = await import(
              '@/features/cart/store/cart-slice'
            );
            dispatch(
              applyCoupon({
                code: 'MEGHANA30',
                discountInPaise: 0,
                discountPercent: 30,
                label: 'Flat 30% off (MEGHANA30)',
                minimumOrderInPaise: 29900,
                isExclusive: false,
              })
            );

            await Clipboard.setStringAsync('MEGHANA30');
            showToast('MEGHANA30 copied & auto-applied!', 'success');
          } catch (err) {
            showToast('Opening restaurant Menu...', 'success');
          }
        } else {
          showToast('Opening restaurant Menu...', 'success');
        }
        // Mark as redeemed
        if (notification) {
          await redeemNotification(notification.id);
        }
        router.push(`/(app)/restaurant/${target}` as any);
        break;
      case 'refer':
        showToast('→ Refer & Earn', 'success');
        router.push('/(app)/refer-earn' as any);
        break;
      case 'payment':
        showToast('→ Payment Methods', 'success');
        router.push('/(app)/payment-methods' as any);
        break;
      default:
        showToast(`→ Opening CTA: ${action}`);
        break;
    }
  };

  // Load next page
  const handleLoadMore = () => {
    if (notificationsData?.hasMore && !isFetching) {
      setIsLoadingMore(true);
      setCurrentPage(2);
    }
  };

  // Filter selection handler
  const handleSelectFilter = (category: string) => {
    if (category !== activeFilter) {
      setIsChangingCategory(true);
      setCurrentPage(1);
      setActiveFilter(category);
    }
    if (category === 'all') {
      filterListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }
  };

  const getUnreadCountForCategory = (cat: string) => {
    return unreadData?.categoryCounts[cat] ?? 0;
  };

  // Render individual notification card
  const renderNotificationCard = ({ item }: { item: Notification }) => (
    <NotificationCard
      item={item}
      theme={theme}
      onPress={() => handleMarkAsRead(item)}
      onCtaPress={(action, target, isExpired, isRated, isRedeemed) =>
        handleCtaPress(action, target, isExpired, isRated, isRedeemed, item)
      }
      onDismiss={() => handleDismiss(item.id)}
    />
  );

  // Group accumulated items by date headers
  const getSectionsData = () => {
    // Filter active items
    const filtered = accumulatedItems.filter((n) => activeFilter === 'all' || n.category === activeFilter);

    const todayItems = filtered.filter((n) => n.dateSection === 'today');
    const yesterdayItems = filtered.filter((n) => n.dateSection === 'yesterday');
    const thisWeekItems = filtered.filter((n) => n.dateSection === 'thisweek');
    const earlierItems = filtered.filter((n) => n.dateSection === 'earlier');

    const sections: Array<{ type: 'divider' | 'item'; section?: string; item?: Notification }> = [];

    if (todayItems.length > 0) {
      sections.push({ type: 'divider', section: 'TODAY' });
      todayItems.forEach((item) => sections.push({ type: 'item', item }));
    }
    if (yesterdayItems.length > 0) {
      sections.push({ type: 'divider', section: 'YESTERDAY' });
      yesterdayItems.forEach((item) => sections.push({ type: 'item', item }));
    }
    if (thisWeekItems.length > 0) {
      sections.push({ type: 'divider', section: 'THIS WEEK' });
      thisWeekItems.forEach((item) => sections.push({ type: 'item', item }));
    }
    if (earlierItems.length > 0) {
      sections.push({ type: 'divider', section: 'EARLIER' });
      earlierItems.forEach((item) => sections.push({ type: 'item', item }));
    }

    return sections;
  };

  const sectionsList = getSectionsData();
  const unreadCount = unreadData?.count ?? 0;
  const hasUnread = unreadCount > 0;

  // Determine global and contextual empty states
  const totalInboxNotifications = accumulatedItems.length;

  return (
    <Screen padding="none" edges={['bottom']}>
      {/* Top Nav */}
      <NotificationTopBar
        theme={theme}
        insets={insets}
        unreadCount={unreadCount}
        totalCount={totalInboxNotifications}
        markAllDisabled={markAllDisabled}
        onBackPress={() => router.back()}
        onMarkAllRead={handleMarkAllRead}
        onPrefsPress={() => setPrefsModalVisible(true)}
      />

      {/* Filter Chip Sticky Row */}
      <NotificationFilterBar
        ref={filterListRef}
        theme={theme}
        activeFilter={activeFilter}
        onSelectFilter={handleSelectFilter}
        getUnreadCountForCategory={getUnreadCountForCategory}
      />

      {/* Main Content Area */}
      {(isLoading || isChangingCategory) && currentPage === 1 ? (
        <NotificationsShimmer />
      ) : (
        <FlatList
          data={sectionsList}
          keyExtractor={(item, index) => (item.type === 'divider' ? `div-${item.section}` : `item-${item.item!.id}`)}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.15}
          renderItem={({ item }) => {
            if (item.type === 'divider') {
              return (
                <ThemedText variant="label" color="textSecondary" style={styles.sectionHeader}>
                  {item.section}
                </ThemedText>
              );
            }
            return renderNotificationCard({ item: item.item! });
          }}
          ListEmptyComponent={() => (
            <NotificationEmptyState
              theme={theme}
              onShowAllPress={() => handleSelectFilter('all')}
            />
          )}
          ListFooterComponent={() => (
            <>
              {isLoadingMore && <NotificationCardShimmer />}
              <NotificationPrefsBanner
                theme={theme}
                onPress={() => setPrefsModalVisible(true)}
              />
            </>
          )}
        />
      )}

      {/* Undo Snackbar Overlay */}
      <NotificationUndoSnack
        theme={theme}
        showUndo={showUndo}
        undoOpacity={undoOpacity}
        undoTranslateY={undoTranslateY}
        undoType={undoType}
        dismissedQueue={dismissedQueue}
        onUndo={handleUndo}
      />


      {/* Star Rating Modal */}
      <RatingModal
        visible={ratingModalVisible}
        onClose={() => {
          setRatingModalVisible(false);
          setSelectedNotificationId('');
          setSelectedOrderId('');
        }}
        onSubmit={async (rating) => {
          if (selectedNotificationId) {
            await rateNotification({ id: selectedNotificationId, rating });
            showToast('Thank you for rating!', 'success');
          }
        }}
        orderId={selectedOrderId}
      />

      {/* Notification Preferences Modal */}
      <PreferencesModal
        visible={prefsModalVisible}
        onClose={() => setPrefsModalVisible(false)}
        preferences={prefsData}
        onSave={async (prefs) => {
          await updatePreferences(prefs);
          showToast('Preferences updated successfully', 'success');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 9.5,
  },
  toast: {
  },
});

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { animation } from '@/theme/animations';
import { Animated, View, Alert, FlatList, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import NetInfo from '@react-native-community/netinfo';

import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Icon, Globe } from '@/icons';

import { LocationBar } from '@/features/home-dashboard/components/location-bar';
import { HeaderActions } from '@/features/home-dashboard/components/header-actions';
import { SearchBar } from '@/features/home-dashboard/components/search-bar';
import { SearchOverlay } from '@/features/home-dashboard/components/search-overlay';
import { ServiceGrid } from '@/features/home-dashboard/components/service-grid';
import { ActiveOrderBanner } from '@/features/home-dashboard/components/active-order-banner';
import { OffersScroll } from '@/features/home-dashboard/components/offers-scroll';
import { RecentlyOrdered } from '@/features/home-dashboard/components/recently-ordered';
import { NearbyStores } from '@/features/home-dashboard/components/nearby-stores';
import { PopularRestaurantsHeader } from '@/features/home-dashboard/components/popular-restaurants';
import { GpsDeniedBanner } from '@/features/home-dashboard/components/gps-denied-banner';
import { RestaurantCard } from '@/features/restaurants/components/restaurant-card';
import { NoCoverageCard } from '@/features/home-dashboard/components/no-coverage-card';
import { LocationPickerModal } from '@/features/home-dashboard/components/location-picker-modal';

import { ConnectionPill } from '@/features/OfflineConnectionStates/Components/ConnectionPill';
import { ConnectionBanner } from '@/features/OfflineConnectionStates/Components/ConnectionBanner';
import { OfflineTakeover } from '@/features/OfflineConnectionStates/Components/OfflineTakeover';
import { ActionQueueSheet } from '@/features/OfflineConnectionStates/Components/ActionQueueSheet';
import { DataSaverBanner } from '@/features/OfflineConnectionStates/Components/DataSaverBanner';
import { OfflineRestaurantCard } from '@/features/OfflineConnectionStates/Components/OfflineRestaurantCard';
import { setConnectionStatus, syncActions } from '@/features/OfflineConnectionStates/Store/OfflineConnectionStatesSlice';

import {
  setSearchActive,
  setLocation,
  setManualLocation,
  gpsDenied,
  gpsGranted,
} from '@/features/home-dashboard/store/home-slice';
import { selectLocation } from '@/features/home-dashboard/store/selectors';
import type {
  ServiceTileData,
  ActiveOrderData,
  OfferBannerData,
  RecentOrderData,
  StoreData,
} from '@/features/home-dashboard/types';

import { useGetHomeDashboardDataQuery } from '@/features/home-dashboard/services/home-dashboard-api';
import { useListRestaurantsQuery } from '@/features/restaurants/services/restaurants-api';
import { useGetUnreadCountQuery } from '@/features/featuregrowth/notifications/services/notifications-api';

// Mock data has been moved to home-dashboard-api.ts

export function HomeDashboardScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const location = useAppSelector(selectLocation);
  const router = useRouter();
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showActionQueue, setShowActionQueue] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const offlineStatus = useAppSelector(state => state.offlineConnection.status);
  const isDataSaverEnabled = useAppSelector(state => state.offlineConnection.isDataSaverEnabled);
  const { data: dashboardData } = useGetHomeDashboardDataQuery();
  const { data: restaurantsData } = useListRestaurantsQuery();
  const { data: unreadData } = useGetUnreadCountQuery();

  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    if (!toastMsg) return;

    toastOpacity.setValue(0);
    toastTranslateY.setValue(60);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 1, duration: animation.durations.normal, useNativeDriver: true }),
        Animated.timing(toastTranslateY, { toValue: 0, duration: animation.durations.normal, useNativeDriver: true }),
      ]),
      Animated.delay(1800),
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 0, duration: animation.durations.normal, useNativeDriver: true }),
        Animated.timing(toastTranslateY, { toValue: 60, duration: animation.durations.normal, useNativeDriver: true }),
      ]),
    ]).start(() => setToastMsg(null));
  }, [toastMsg, toastOpacity, toastTranslateY]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isOnline = state.isConnected && state.isInternetReachable !== false;
      
      if (isOnline) {
        if (offlineStatus === 'offline' || offlineStatus === 'lost' || offlineStatus === 'queue') {
          // If we were fully disconnected and now back online
          dispatch(setConnectionStatus('syncing'));
          setToastMsg('🔄 Back online · syncing actions...');
          setTimeout(() => {
            dispatch(syncActions());
          }, 300);
          setTimeout(() => {
            dispatch(setConnectionStatus('online'));
          }, 2500);
        } else if (offlineStatus !== 'datasaver' && offlineStatus !== 'syncing' && offlineStatus !== 'online') {
          dispatch(setConnectionStatus('online'));
        }
      } else {
        // Disconnected
        if (offlineStatus === 'online' || offlineStatus === 'syncing' || offlineStatus === 'weak') {
          dispatch(setConnectionStatus('lost'));
          setToastMsg('🔴 You are offline. Showing cached items.');
        }
      }
    });

    return () => unsubscribe();
  }, [offlineStatus, dispatch]);

  const locationPickerOptions = useMemo(() => [
    {
      text: 'Koramangala 1st Block (Active / Default)',
      onPress: () => {
        dispatch(setManualLocation({ area: 'Koramangala 1st Block', pincode: '560034' }));
        dispatch(setLocation({ subArea: '5th Cross · Bengaluru', city: 'Bengaluru', coverage: 'covered' }));
        dispatch(gpsGranted());
      },
    },
    {
      text: 'Whitefield Phase 3 (No Coverage)',
      onPress: () => {
        dispatch(setManualLocation({ area: 'Whitefield Phase 3', pincode: '560066' }));
        dispatch(setLocation({ subArea: 'Bengaluru', city: 'Bengaluru', coverage: 'no-coverage' }));
        dispatch(gpsGranted());
      },
    },
    {
      text: 'City Level (Location Off)',
      onPress: () => {
        dispatch(setManualLocation({ area: 'Set your area', pincode: '' }));
        dispatch(setLocation({ subArea: 'Or use your current location', city: 'Bengaluru', coverage: 'unknown' }));
        dispatch(gpsDenied());
      },
    },
    {
      text: 'GPS Denied (Completely Off)',
      onPress: () => {
        dispatch(gpsDenied());
        dispatch(setLocation({ area: '', subArea: '', city: 'Bengaluru', pincode: '', coverage: 'unknown' }));
      },
    },
  ], [dispatch]);

  const handleLocationPress = useCallback(() => {
    setShowLocationPicker(true);
  }, []);

  const handleSearchPress = useCallback(() => {
    dispatch(setSearchActive(true));
  }, [dispatch]);

  const handleCouponPress = useCallback(() => {
  }, []);

  const handleNotificationPress = useCallback(() => {
    router.push('/(app)/inbox' as any);
  }, [router]);

  const handleTilePress = useCallback((tile: ServiceTileData) => {
    router.push(tile.route as any);
  }, [router]);

  const handleSearchResultPress = useCallback(() => {
  }, []);

  const isCityLevel = location.status === 'gps-denied' && location.area === 'Set your area';

  const listData = useMemo(() => {
    if (location.coverage === 'no-coverage') return [];

    const data: Array<{ type: string; item?: any }> = [];
    if (offlineStatus === 'datasaver') data.push({ type: 'data-saver-banner' });
    if (isCityLevel) data.push({ type: 'city-level' });
    
    // In these states, only show the cached restaurants header and 4 items
    if (offlineStatus === 'lost' || offlineStatus === 'queue' || offlineStatus === 'reconnecting') {
      data.push({ type: 'popular-header' });
      if (restaurantsData?.items) {
        restaurantsData.items.slice(0, 4).forEach((r) => data.push({ type: 'restaurant', item: r }));
      }
      return data;
    }

    data.push({ type: 'services' });
    if (!isCityLevel && dashboardData?.activeOrders?.length) data.push({ type: 'active-orders' });
    if (dashboardData?.offers?.length) data.push({ type: 'offers' });
    if (!isCityLevel && dashboardData?.recentOrders?.length) data.push({ type: 'recent-orders' });
    if (dashboardData?.stores?.length) data.push({ type: 'nearby-stores' });
    data.push({ type: 'popular-header' });

    if (restaurantsData?.items) {
      restaurantsData.items.forEach((r) => data.push({ type: 'restaurant', item: r }));
    }

    return data;
  }, [location.coverage, isCityLevel, dashboardData, restaurantsData, offlineStatus, isDataSaverEnabled]);

  const renderItem = useCallback(({ item }: { item: any }) => {
    switch (item.type) {
      case 'data-saver-banner':
        return <DataSaverBanner onToggle={(enabled) => setToastMsg(enabled ? 'Data saver enabled · lite mode' : 'Data saver disabled · full quality')} />;
      case 'city-level':
        return (
          <View
            style={{
              marginHorizontal: theme.spacing.xl,
              marginTop: theme.spacing.md,
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.card,
              paddingVertical: theme.spacing.sm + 2,
              paddingHorizontal: theme.spacing.md,
              flexDirection: 'row',
              alignItems: 'center',
              gap: theme.spacing.sm,
            }}
          >
            <Icon icon={Globe} color="textMuted" size="sm" />
            <ThemedText variant="caption" color="textSecondary" style={{ flex: 1 }}>
              Showing{' '}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                popular in {location.city || 'Bengaluru'}
              </ThemedText>{' '}
              — set your area to see what{"'"}s near you
            </ThemedText>
          </View>
        );
      case 'services':
        return <ServiceGrid onTilePress={handleTilePress} />;
      case 'active-orders':
        return <ActiveOrderBanner orders={dashboardData?.activeOrders || []} onOrderPress={(order) => router.push({ pathname: '/(app)/live-tracking', params: { orderId: order.id } } as any)} />;
      case 'offers':
        return <OffersScroll offers={dashboardData?.offers || []} />;
      case 'recent-orders':
        return <RecentlyOrdered orders={dashboardData?.recentOrders || []} onViewAll={() => router.push('/(app)/order-history' as any)} />;
      case 'nearby-stores':
        return <NearbyStores stores={dashboardData?.stores || []} />;
      case 'popular-header': {
        let title = isCityLevel ? `Popular in ${location.city || 'Bengaluru'}` : '🍔 Restaurants near you';
        let subtitle: React.ReactNode = (
          <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
            Updated <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>0 sec ago</ThemedText>
          </ThemedText>
        );
        let hideFilters = false;
        
        if (offlineStatus === 'weak') {
           subtitle = (
             <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
               <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>Loading</ThemedText> · slow network
             </ThemedText>
           );
        } else if (offlineStatus === 'lost' || offlineStatus === 'queue') {
           title = '💾 Cached restaurants';
           subtitle = (
             <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
               Last updated <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>2 min ago</ThemedText>
             </ThemedText>
           );
           hideFilters = true;
        } else if (offlineStatus === 'reconnecting') {
           title = '💾 Cached restaurants';
           subtitle = (
             <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
               <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>Reconnecting</ThemedText> · please wait
             </ThemedText>
           );
           hideFilters = true;
        } else if (offlineStatus === 'syncing') {
           subtitle = (
             <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
               <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>Refreshing</ThemedText> · just back
             </ThemedText>
           );
        } else if (offlineStatus === 'datasaver') {
           title = '🍔 Restaurants near you · text-first';
           subtitle = (
             <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontWeight: '500' }}>
               Saving <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.palette.sage }}>~80% data</ThemedText>
             </ThemedText>
           );
        }

        return (
          <PopularRestaurantsHeader
            title={title}
            subtitle={subtitle}
            hideFilters={hideFilters}
          />
        );
      }
      case 'restaurant': {
        const useOfflineCard = (offlineStatus !== 'online' && offlineStatus !== 'datasaver') || isDataSaverEnabled;
        return (
          <View style={{ paddingHorizontal: theme.spacing.xl, marginBottom: 16 }}>
            {useOfflineCard ? (
              <OfflineRestaurantCard restaurant={item.item} />
            ) : (
              <RestaurantCard restaurant={item.item} showSurge={true} />
            )}
          </View>
        );
      }
      default:
        return null;
    }
  }, [theme, isCityLevel, location.city, handleTilePress, dashboardData, router, offlineStatus, isDataSaverEnabled]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <LinearGradient
        colors={[theme.palette.midnight, theme.palette.deepBlue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{
          paddingTop: insets.top,
          paddingBottom: theme.spacing.lg,
          zIndex: 5,
        }}
      >
        <LocationBar
          location={location}
          onPress={handleLocationPress}
          isOfflineMode={offlineStatus === 'offline' || offlineStatus === 'lost' || offlineStatus === 'reconnecting' || offlineStatus === 'queue'}
          actions={
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {offlineStatus !== 'online' && <ConnectionPill />}
              {!(offlineStatus === 'offline' || offlineStatus === 'lost' || offlineStatus === 'reconnecting' || offlineStatus === 'queue') && (
                <HeaderActions
                  couponCount={3}
                  hasUnreadNotifications
                  onCouponPress={handleCouponPress}
                  onNotificationPress={handleNotificationPress}
                />
              )}
            </View>
          }
        />
        {!(offlineStatus === 'offline' || offlineStatus === 'lost' || offlineStatus === 'reconnecting' || offlineStatus === 'queue') && (
          <SearchBar onPress={handleSearchPress} />
        )}
        <ConnectionBanner onAction={(action) => {
          if (action === 'VIEW') setShowActionQueue(true);
          else if (action === 'RETRY') { 
            setToastMsg('Retrying connection...');
            dispatch(setConnectionStatus('reconnecting')); 
            NetInfo.fetch().then(state => {
              const isOnline = state.isConnected && state.isInternetReachable !== false;
              setTimeout(() => {
                if (isOnline) {
                  dispatch(setConnectionStatus('online')); 
                } else {
                  dispatch(setConnectionStatus('offline'));
                  setToastMsg('Still offline. Please check your settings.');
                }
              }, 1500);
            });
          }
        }} />
        {location.status === 'gps-denied' && !location.area ? (
          <GpsDeniedBanner onPress={handleLocationPress} />
        ) : null}
      </LinearGradient>

      {offlineStatus === 'offline' ? (
        <OfflineTakeover 
          onRetry={() => { 
            setToastMsg('Retrying connection...');
            dispatch(setConnectionStatus('reconnecting')); 
            NetInfo.fetch().then(state => {
              const isOnline = state.isConnected && state.isInternetReachable !== false;
              setTimeout(() => {
                if (isOnline) {
                  dispatch(setConnectionStatus('online')); 
                } else {
                  dispatch(setConnectionStatus('offline'));
                  setToastMsg('Still offline. Please check your settings.');
                }
              }, 1500);
            });
          }} 
          onBrowse={() => {
            setToastMsg('Browsing cached items');
            dispatch(setConnectionStatus('lost'));
          }} 
        />
      ) : location.coverage === 'no-coverage' ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <NoCoverageCard
            areaName={location.area}
            onNotifyMe={() =>
              Alert.alert(
                'Thank You!',
                'We will notify you the moment we launch in your area.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      dispatch(setManualLocation({ area: 'Set your area', pincode: '' }));
                      dispatch(setLocation({ subArea: 'Or use your current location', city: 'Bengaluru', coverage: 'unknown' }));
                      dispatch(gpsDenied());
                    },
                  },
                ]
              )
            }
          />
        </ScrollView>
      ) : (
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          data={listData}
          keyExtractor={(item, index) => item.type + (item.item?.id || index)}
          renderItem={renderItem}
        />
      )}

      <SearchOverlay onResultPress={handleSearchResultPress} />

      {toastMsg ? (
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: 'absolute',
              alignSelf: 'center',
              bottom: 96,
              backgroundColor: theme.colors.surfaceInverse,
              borderRadius: 16,
              paddingVertical: 10,
              paddingHorizontal: 20,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: toastOpacity,
              transform: [{ translateY: toastTranslateY }],
              zIndex: 100,
            },
            theme.shadows.cardMd,
          ]}
        >
          <ThemedText
            variant="smallStrong"
            color="textOnDark"
          >
            {toastMsg}
          </ThemedText>
        </Animated.View>
      ) : null}

      <LocationPickerModal
        visible={showLocationPicker}
        onClose={() => setShowLocationPicker(false)}
        options={locationPickerOptions}
      />

      <ActionQueueSheet 
        visible={showActionQueue} 
        onClose={() => setShowActionQueue(false)} 
        onForceSync={() => {
           NetInfo.fetch().then(state => {
             const isOnline = state.isConnected && state.isInternetReachable !== false;
             if (isOnline) {
               setShowActionQueue(false);
               setToastMsg('🔄 Trying to sync · will retry every 30s');
               dispatch(setConnectionStatus('syncing'));
               setTimeout(() => {
                 dispatch(syncActions());
               }, 300);
               setTimeout(() => {
                 dispatch(setConnectionStatus('online'));
               }, 1500);
             } else {
               setToastMsg('Still offline. Sync failed.');
               setShowActionQueue(false);
             }
           });
        }}
      />
    </View>
  );
}
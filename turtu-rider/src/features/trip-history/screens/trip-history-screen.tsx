import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path, Circle as SvgCircle } from 'react-native-svg';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, ChevronLeft } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useGetTripHistoryQuery } from '../services/trip-history-api';
import { setCategory, toggleExpandedTripId } from '../store/trip-history-slice';
import { selectTripHistoryCategory, selectExpandedTripId } from '../store/selectors';
import { TripFilterChips } from '../components/trip-filter-chips';
import { TripCard } from '../components/trip-card';
import { TripSkeleton } from '../components/trip-skeleton';
import type { TripCategoryFilter } from '../types';

function EmptyListSearchIcon({ color = '#33617E', size = 36 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h14M4 11h9M4 16h5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <SvgCircle cx="16.5" cy="15.5" r="3" stroke={color} strokeWidth="2.2" />
      <Path d="M18.8 17.8L21 20" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </Svg>
  );
}

export function TripHistoryScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const selectedCategory = useAppSelector(selectTripHistoryCategory);
  const expandedTripId = useAppSelector(selectExpandedTripId);

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const { data, isLoading } = useGetTripHistoryQuery({
    category: selectedCategory,
  });

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleSelectCategory = (cat: TripCategoryFilter) => {
    dispatch(setCategory(cat));
    if (cat !== 'all') {
      const label = cat.charAt(0).toUpperCase() + cat.slice(1);
      showToast(`Filtered to ${label}`);
    }
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setLoadingMore(false);
      showToast('Earlier trips loaded');
    }, 800);
  };

  const showSkeleton = isLoading || isInitialLoading;

  const getNavSubtitle = () => {
    if (showSkeleton) return 'Loading…';
    switch (selectedCategory) {
      case 'food':
        return 'Food deliveries';
      case 'grocery':
        return 'Grocery deliveries';
      case 'parcel':
        return 'Parcel deliveries';
      case 'store':
        return 'Store deliveries';
      default:
        return 'Your past deliveries';
    }
  };

  const groups = data?.groups ?? [];

  return (
    <Screen padding="none" style={{ backgroundColor: theme.colors.background }}>
      {/* Top Header */}
      <View
        style={[
          styles.topNav,
          {
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.topNavRow}>
          <TouchableOpacity
            activeOpacity={0.65}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={() => router.back()}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Icon icon={ChevronLeft} size="md" color="text" />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <ThemedText variant="bodyStrong" style={{ fontSize: 16, color: theme.colors.text }}>
              Trip history
            </ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 1 }}>
              {getNavSubtitle()}
            </ThemedText>
          </View>
        </View>

        {/* Category Filter Chips */}
        <TripFilterChips selectedCategory={selectedCategory} onSelectCategory={handleSelectCategory} />
      </View>

      {/* Scrollable Body */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {showSkeleton ? (
          <TripSkeleton />
        ) : groups.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View
              style={[
                styles.emptyIconBox,
                {
                  backgroundColor: '#FFFFFF',
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <EmptyListSearchIcon color={theme.colors.info} size={36} />
            </View>
            <ThemedText variant="h2" style={styles.emptyTitle}>
              No trips match this filter
            </ThemedText>
            <ThemedText variant="body" style={styles.emptySub}>
              {'No deliveries here for the selected period.\nSwitch the filter or go online to pick up\nmore jobs.'}
            </ThemedText>
            <TouchableOpacity
              activeOpacity={0.75}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              onPress={() => handleSelectCategory('all')}
              style={[styles.emptyBtn, { backgroundColor: theme.colors.primary }]}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.colors.primaryOn, fontSize: 14 }}>
                Show all trips
              </ThemedText>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {groups.map((group, gIdx) => (
              <View key={group.dateHeader + gIdx} style={styles.groupWrap}>
                <View style={styles.dateHead}>
                  <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
                    {group.dateHeader}
                  </ThemedText>
                  <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
                    <ThemedText
                      variant="caption"
                      style={{ color: theme.colors.primary, fontWeight: '700' }}
                    >
                      {group.totalEarningsStr}
                    </ThemedText>{' '}
                    · {group.totalTripsCount} {group.totalTripsCount === 1 ? 'trip' : 'trips'}
                  </ThemedText>
                </View>

                {group.items.map((item) => (
                  <TripCard
                    key={item.id}
                    trip={item}
                    isExpanded={expandedTripId === item.id}
                    onToggleExpand={() => dispatch(toggleExpandedTripId(item.id))}
                  />
                ))}
              </View>
            ))}

            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              onPress={handleLoadMore}
              style={[
                styles.loadMoreBtn,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.colors.primary }}>
                {loadingMore ? 'Loading…' : 'Load earlier trips'}
              </ThemedText>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <View
          style={[
            styles.toast,
            {
              backgroundColor: theme.colors.surfaceInverse,
            },
          ]}
        >
          <ThemedText variant="smallStrong" style={{ color: theme.colors.textOnDark }}>
            {toastMessage}
          </ThemedText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topNav: {
    paddingTop: 12,
    borderBottomWidth: 1,
    zIndex: 10,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 40,
  },
  groupWrap: {
    marginBottom: 8,
  },
  dateHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 56,
    paddingHorizontal: 24,
  },
  emptyIconBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  emptyTitle: {
    fontFamily: 'Fraunces',
    fontSize: 20,
    fontWeight: '600',
    color: '#001D2F',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySub: {
    fontSize: 13.5,
    color: '#5C8198',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyBtn: {
    height: 46,
    paddingHorizontal: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadMoreBtn: {
    width: '100%',
    height: 46,
    borderWidth: 1.5,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  toast: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    zIndex: 100,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
});

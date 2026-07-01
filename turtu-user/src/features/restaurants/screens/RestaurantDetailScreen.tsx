import { useState, useRef, useCallback, useMemo } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolateColor,
  Extrapolation,
  interpolate,
  runOnJS
} from 'react-native-reanimated';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Screen, Row } from '@/components/layout';
import { Icon, ArrowLeft, Share2, Search, Heart } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectCartCount, selectCartTotal } from '@/features/restaurants/store/CartSelectors';
import { useGetRestaurantDetailQuery } from '@/features/restaurants/services/restaurants-api';
import { useListFavouritesQuery, useAddFavouriteMutation, useRemoveFavouriteMutation } from '@/features/account/Favourites/Services/FavouritesApi';
import { RestaurantHeroHeader } from '@/features/restaurants/components/RestaurantHeroHeader';
import { CategoryPillBar } from '@/features/restaurants/components/CategoryPillBar';
import { MenuItemCard } from '@/features/restaurants/components/MenuItemCard';
import { RestaurantInfoSheet } from '@/features/restaurants/components/RestaurantInfoSheet';
import { CartBar } from '@/features/restaurants/components/CartBar';
import { SearchOverlay } from '@/features/home-dashboard/components/search-overlay';
import { RestaurantDetailSkeleton } from '@/features/restaurants/components/skeletons';
import { useToast } from '@/components/ui/toast';

type Props = { id: string };

export function RestaurantDetailScreen({ id }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();

  const { data: restaurant, isLoading } = useGetRestaurantDetailQuery(id);

  const cartCount = useAppSelector(selectCartCount);
  const cartTotal = useAppSelector(selectCartTotal);

  const [activeSectionKey, setActiveSectionKey] = useState<string>('');
  const [infoSheetVisible, setInfoSheetVisible] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [lastSectionHeight, setLastSectionHeight] = useState(0);

  const { data: favData } = useListFavouritesQuery();
  const [addFav] = useAddFavouriteMutation();
  const [removeFav] = useRemoveFavouriteMutation();
  
  const isFav = favData?.restaurants?.some(r => r.id === restaurant?.id) || false;

  const scrollRef = useRef<Animated.ScrollView>(null);
  const sectionOffsets = useRef<Record<string, number>>({});

  const isScrollingTo = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const actualTopInset = Math.max(insets.top, 40);
  const topBarH = actualTopInset + spacing.sm + 38 + spacing.sm;
  const pillBarH = 60;
  const scrollY = useSharedValue(0);
  const pillBarY = useSharedValue(300);

  const visibleHeight = Dimensions.get('window').height - topBarH - pillBarH;
  const dynamicPaddingBottom = Math.max(160, visibleHeight - lastSectionHeight + 40);

  const debounceScrollEnd = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isScrollingTo.current = false;
    }, 100);
  };

  const updateActiveSection = (y: number, isAtBottom: boolean) => {
    if (isScrollingTo.current || !restaurant?.sections) return;

    let newKey = restaurant.sections[0]?.key;

    if (isAtBottom) {
      newKey = restaurant.sections[restaurant.sections.length - 1].key;
    } else {
      const threshold = y + topBarH + pillBarH + spacing['4xl'];
      for (const section of restaurant.sections) {
        if (sectionOffsets.current[section.key] <= threshold) {
          newKey = section.key;
        }
      }
    }

    if (newKey) {
      setActiveSectionKey((prev) => (prev !== newKey ? newKey : prev));
    }
  };

  const handleScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
      const isAtBottom = event.contentOffset.y + event.layoutMeasurement.height >= event.contentSize.height - 20;
      runOnJS(updateActiveSection)(event.contentOffset.y, isAtBottom);
      runOnJS(debounceScrollEnd)();
    },
  });

  const handleCategorySelect = useCallback((key: string) => {
    setActiveSectionKey(key);
    const y = sectionOffsets.current[key];
    if (y !== undefined) {
      isScrollingTo.current = true;
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

      const targetY = y - topBarH - pillBarH;
      scrollRef.current?.scrollTo({ y: Math.max(0, targetY), animated: true });

      scrollTimeout.current = setTimeout(() => {
        isScrollingTo.current = false;
      }, 1500);
    }
  }, [topBarH]);


  if (!activeSectionKey && (restaurant?.sections?.length ?? 0) > 0) {
    setActiveSectionKey(restaurant!.sections[0].key);
  }
  const topBarStyle = useAnimatedStyle(() => {
    const bgColor = interpolateColor(
      scrollY.value,
      [0, 80],
      ['transparent', theme.colors.surface]
    );
    const shadowOpacity = interpolate(scrollY.value, [0, 80], [0, 0.08], Extrapolation.CLAMP);

    return {
      backgroundColor: bgColor,
      borderBottomWidth: 1,
      borderBottomColor: `rgba(0,0,0,${shadowOpacity})`,
    };
  });

  const fixedPillBarStyle = useAnimatedStyle(() => {
    const threshold = Math.max(0, pillBarY.value - topBarH);
    const isStuck = scrollY.value >= threshold;
    return {
      opacity: isStuck ? 1 : 0,
      transform: [{ translateY: isStuck ? 0 : -9999 }],
    };
  });

  if (isLoading || !restaurant) {
    return <RestaurantDetailSkeleton />;
  }

  return (
    <Screen padding="none" edges={['bottom']} style={styles.root}>

      <Animated.View style={[styles.topBarContainer, { paddingTop: Math.max(insets.top, 40) }, topBarStyle]}>
        <View style={styles.topActions}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <BlurView tint="light" intensity={80} style={styles.overlayBtn}>
              <Icon icon={ArrowLeft} size="md" color={theme.palette.midnight} />
            </BlurView>
          </Pressable>
          <Row gap="sm">
            <Pressable hitSlop={8} onPress={() => setIsSearching(true)}>
              <BlurView tint="light" intensity={80} style={styles.overlayBtn}>
                <Icon icon={Search} size="sm" color={theme.palette.midnight} />
              </BlurView>
            </Pressable>
            <Pressable
              onPress={() => {
                if (!restaurant) return;
                if (isFav) {
                  removeFav({ id: restaurant.id, type: 'restaurants' });
                  toast.show('Removed from favorites', 'success');
                } else {
                  addFav({
                    type: 'restaurants',
                    item: {
                      id: restaurant.id,
                      name: restaurant.name,
                      tags: restaurant.cuisine || 'Restaurant',
                      rating: restaurant.rating || 4.0,
                      etaMinutes: restaurant.deliveryTime || 30,
                      distanceKm: 1.5,
                      status: restaurant.isClosed ? 'closed' : 'open',
                      vertical: 'restaurant',
                      emoji: '🍲',
                      savedAt: new Date().toISOString(),
                      imageUrl: restaurant.imageUrl,
                    }
                  });
                  toast.show('Added to favorites', 'success');
                }
              }}
              hitSlop={8}
            >
              <BlurView tint="light" intensity={80} style={styles.overlayBtn}>
                <Icon
                  icon={Heart} size="sm"
                  color={isFav ? theme.colors.danger : theme.palette.midnight}
                  fill={isFav ? theme.colors.danger : 'transparent'}
                />
              </BlurView>
            </Pressable>
            <Pressable hitSlop={8}>
              <BlurView tint="light" intensity={80} style={styles.overlayBtn}>
                <Icon icon={Share2} size="sm" color={theme.palette.midnight} />
              </BlurView>
            </Pressable>
          </Row>
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.fixedPillBar,
          { top: topBarH, backgroundColor: theme.colors.background },
          fixedPillBarStyle
        ]}
      >
        <CategoryPillBar
          sections={restaurant.sections}
          activeKey={activeSectionKey}
          onSelect={handleCategorySelect}
        />
      </Animated.View>

      <Animated.ScrollView
        ref={scrollRef}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: dynamicPaddingBottom }}
      >
        <RestaurantHeroHeader
          restaurant={restaurant}
          imageUrl={restaurant.imageUrl}
          onInfoPress={() => setInfoSheetVisible(true)}
        />

        <View
          onLayout={(e) => { pillBarY.value = e.nativeEvent.layout.y; }}
          style={{ backgroundColor: theme.colors.background }}
        >
          <CategoryPillBar
            sections={restaurant.sections}
            activeKey={activeSectionKey}
            onSelect={handleCategorySelect}
          />
        </View>

        {restaurant.sections.map((section, index) => {
          const isLast = index === restaurant.sections.length - 1;
          return (
          <View
            key={section.key}
            style={{ paddingHorizontal: spacing.lg }}
            onLayout={(e) => {
              sectionOffsets.current[section.key] = e.nativeEvent.layout.y;
              if (isLast) {
                setLastSectionHeight(e.nativeEvent.layout.height);
              }
            }}
          >
            <Row align="center" gap="sm" style={styles.sectionHeader}>
              <ThemedText variant="h2">{section.title}</ThemedText>
              <ThemedText variant="small" color="textSecondary">
                · {section.items.length} items
              </ThemedText>
              <View style={[styles.sectionDivider, { backgroundColor: theme.colors.border }]} />
            </Row>

            {[...section.items].sort((a, b) => {
              if (a.outOfStock && !b.outOfStock) return 1;
              if (!a.outOfStock && b.outOfStock) return -1;
              return 0;
            }).map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                restaurantId={restaurant.id}
                restaurantName={restaurant.name}
                disabled={restaurant.isClosed}
              />
            ))}
          </View>
        )})}
      </Animated.ScrollView>


      <CartBar
        count={cartCount}
        total={cartTotal}
        onPress={() => router.push('/(app)/cart' as any)}
      />

      {infoSheetVisible && (
        <RestaurantInfoSheet
          restaurant={restaurant}
          visible={infoSheetVisible}
          onClose={() => setInfoSheetVisible(false)}
        />
      )}

      <SearchOverlay
        mode="restaurant-detail"
        restaurantId={id}
        visible={isSearching}
        onClose={() => setIsSearching(false)}
        onResultPress={(result) => {
          setIsSearching(false);
          // Currently, tapping a search result in the overlay could do nothing,
          // or could auto-scroll if we had section references mapped by item ID.
          // For now, we'll just close the overlay since it functions as a search check.
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  topBarContainer: {
    position: 'absolute', left: 0, right: 0, top: 0,
    zIndex: 30,
    paddingBottom: spacing.sm,
  },
  topActions: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  overlayBtn: {
    width: 38, height: 38, borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  },
  fixedPillBar: {
    position: 'absolute', left: 0, right: 0,
    zIndex: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  sectionHeader: {
    paddingTop: spacing.xl, paddingBottom: spacing.md,
  },
  sectionDivider: { flex: 1, height: 1 },
});

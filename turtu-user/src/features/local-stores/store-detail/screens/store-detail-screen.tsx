import { useState, useCallback, useRef } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  ActivityIndicator,
  RefreshControl,
  Animated,
  TouchableOpacity,
  Share,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, ChevronLeft, Share2, Heart, Search, MapPin, Camera } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useToast } from '@/components/ui/toast';

import { useGetStoreDetailQuery } from '@/features/local-stores/services/local-stores-api';
import { StoreSearchOverlay } from '@/features/local-stores/store-detail/components/store-search-overlay';
import { CatalogueControls } from '@/features/local-stores/store-detail/components/catalogue-controls';
import { StoreDetailHero } from '@/features/local-stores/store-detail/components/store-detail-hero';
import { StoreIdentityCard } from '@/features/local-stores/store-detail/components/store-identity-card';
import { QuickActionsRow } from '@/features/local-stores/store-detail/components/quick-actions-row';
import { ProductCatalogue } from '@/features/local-stores/store-detail/components/product-catalogue';
import { ReviewsCard } from '@/features/local-stores/store-detail/components/reviews-card';
import { WeeklyScheduleSheet } from '@/features/local-stores/store-detail/components/weekly-schedule-sheet';
import { ChatSheet } from '@/features/local-stores/store-detail/components/chat-sheet';
import { CallModal } from '@/features/local-stores/store-detail/components/call-modal';
import { FloatingCartBar } from '@/features/local-stores/store-detail/components/floating-cart-bar';
import { useAppSelector } from '@/store/hooks';
import { selectLocalCartTotalItems, selectLocalCartSubtotal } from '@/features/local-stores/store/cart-selectors';

type StoreDetailScreenProps = {
  storeId: string;
};

export function StoreDetailScreen({ storeId }: StoreDetailScreenProps) {
  const theme = useTheme();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  /* ── Server state ──────────────────────────────────────────────────────── */
  const { data: store, isLoading, isError, refetch, isFetching } = useGetStoreDetailQuery({ storeId });

  /* ── Local UI state ────────────────────────────────────────────────────── */
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [controlsY, setControlsY] = useState(0);

  const scrollViewRef = useRef<ScrollView>(null);
  const headerHeight = insets.top + 60;

  /* ── Animation state ───────────────────────────────────────────────────── */
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  /* ── Cart totals ───────────────────────────────────────────────────────── */
  const cartItemCount = useAppSelector(selectLocalCartTotalItems);
  const cartTotal = useAppSelector(selectLocalCartSubtotal);

  /* ── Handlers ──────────────────────────────────────────────────────────── */
  const handleToggleBookmark = useCallback(() => {
    setIsBookmarked((prev) => {
      const next = !prev;
      toast.show(next ? 'Saved to favourites' : 'Removed from favourites', next ? 'success' : 'info');
      return next;
    });
  }, [toast]);

  const handleShare = useCallback(async () => {
    if (!store) return;
    try {
      await Share.share({
        message: `Check out ${store.name} on Turtu!`,
      });
    } catch (error) {
      toast.show('Failed to open sharing options', 'error');
    }
  }, [store, toast]);

  const handlePhotos = useCallback(() => {
    toast.show(`→ ${store?.photoCount ?? 0} photos gallery`, 'info');
  }, [store?.photoCount, toast]);

  const handleDirections = useCallback(() => {
    toast.show(`→ Open in Maps · ${store?.quickInfo.distanceKm.toFixed(1)} km`, 'info');
  }, [store?.quickInfo.distanceKm, toast]);

  const handleInfo = useCallback(() => {
    toast.show('→ Store info · FSSAI · Ownership', 'info');
  }, [toast]);

  const handleChatSend = useCallback((message: string) => {
    toast.show('Message sent · Store typically replies in ~5 min', 'success');
  }, [toast]);

  const handleCallConfirm = useCallback(() => {
    setIsCallOpen(false);
    toast.show('📞 Connecting via masked number...', 'success');
  }, [toast]);

  const handleCartPress = useCallback(() => {
    router.push('/(app)/local-store-cart' as any);
  }, [router]);

  const handleCategorySelect = useCallback((cat: string) => {
    setActiveCategory(cat);
    if (controlsY > 0 && scrollViewRef.current) {

      (scrollViewRef.current as any).scrollTo({ y: Math.max(0, controlsY), animated: true });
    }
  }, [controlsY]);

  /* ── Loading / error states ────────────────────────────────────────────── */
  if (isLoading) {
    return (
      <Screen padding="none">
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </Screen>
    );
  }

  if (isError || !store) {
    return (
      <Screen padding="none">
        <View style={styles.center}>
          <Icon icon={AlertCircle} size="lg" color="danger" />
          <ThemedText variant="body" color="textSecondary" style={{ marginTop: 8 }}>
            Could not load store details.
          </ThemedText>
        </View>
      </Screen>
    );
  }

  /* ── Trending terms ────────────────────────────────────────────────────── */
  const storeTrending = ['Red velvet', 'Eggless', 'Croissant', 'Cookies', 'Sourdough'];

  const catLabels: Record<string, string> = {
    all: 'All',
    cake: 'Cakes',
    pastry: 'Pastries',
    cookies: 'Cookies',
    bread: 'Breads',
    coffee: 'Coffee',
    donut: 'Donuts',
  };


  return (
    <Screen padding="none" edges={['bottom']}>
      {/* Animated Header */}
      <View
        style={[
          styles.animatedHeader,
          { paddingTop: insets.top + spacing.md }
        ]}
      >
        {/* Background layer for smooth native animation */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: theme.colors.surface,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
              opacity: scrollY.interpolate({
                inputRange: [0, headerHeight],
                outputRange: [0, 1],
                extrapolate: 'clamp',
              }),
            }
          ]}
        />
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Icon icon={ChevronLeft} size="sm" color="text" />
        </TouchableOpacity>

        <View style={styles.headerSpacer} />

        <TouchableOpacity
          onPress={handleShare}
          activeOpacity={0.7}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Icon icon={Share2} size="sm" color="text" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleToggleBookmark}
          activeOpacity={0.7}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
              marginLeft: 12,
            },
          ]}
        >
          <Icon
            icon={Heart}
            size="sm"
            color={isBookmarked ? 'danger' : 'text'}
            fill={isBookmarked ? theme.colors.danger : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      {/* Absolute Hero that scrolls up with the list */}
      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, transform: [{ translateY: Animated.multiply(scrollY, -1) }] }}>
        <StoreDetailHero
          storeName={store.name}
          emoji={store.emoji}
          image={store.image}
          hasCover={true}
          neighbourhood={store.quickInfo.neighbourhood}
          distanceKm={store.quickInfo.distanceKm}
          photoCount={store.photoCount}
          onPhotos={handlePhotos}
        />
      </Animated.View>

      <Animated.ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ marginTop: headerHeight }} // The viewport starts right below the animated header
        contentContainerStyle={[styles.scroll, { paddingTop: Math.max(0, 200 - headerHeight), paddingBottom: insets.bottom + 100 }]} // Space for the hero image to show through!
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        stickyHeaderIndices={[3]} // Native sticking at y=0 relative to ScrollView viewport!
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            tintColor={theme.colors.primary}
          />
        }
      >


        {/* Identity card (overlaps hero by -20px) */}
        <StoreIdentityCard
          store={store}
          onPressHours={() => setIsScheduleOpen(true)}
          onPressPhotos={handlePhotos}
        />

        {/* Quick action buttons (zIndex 10 to stay clickable over sticky padding) */}
        <View style={{ zIndex: 10, elevation: 10 }}>
          <QuickActionsRow
            onChat={() => setIsChatOpen(true)}
            onCall={() => setIsCallOpen(true)}
            onDirections={handleDirections}
            onInfo={handleInfo}
            distanceKm={store.quickInfo.distanceKm}
          />
        </View>

        {/* Section title (Catalogue) */}
        <View style={styles.sectionHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', paddingTop: spacing.lg }}>
            <ThemedText variant="displayItalicMedium" style={{ color: theme.colors.primary, lineHeight: 34 }}>
              Catalogue
            </ThemedText>
            <ThemedText
              variant="h2"
              style={[styles.sectionTitle, { paddingTop: 0, fontFamily: theme.fontFamilies.display }]}
            >
              {' '}· {store.products.length} items
            </ThemedText>
          </View>
          <ThemedText variant="caption" color="textSecondary" style={styles.sectionMeta}>
            All veg · FSSAI
          </ThemedText>
        </View>

        {/* Sticky search bar + category pills */}
        <View
          onLayout={(e) => setControlsY(e.nativeEvent.layout.y)}
          style={{ backgroundColor: theme.colors.background }}
        >
          <CatalogueControls
            storeName={store.name}
            productCategories={store.productCategories}
            products={store.products}
            activeCategory={activeCategory}
            setActiveCategory={handleCategorySelect}
            onPressSearch={() => setIsSearchOpen(true)}
            catLabels={catLabels}
          />
        </View>

        {/* Product catalogue Grid */}
        <View>
          <ProductCatalogue
            products={store.products}
            productCategories={store.productCategories}
            activeCategory={activeCategory}
            storeDetail={store}
            onProductPress={(p) => router.push(`/store-listing/store/${storeId}/product/${p.id}`)}
          />
        </View>

        {/* Reviews */}
        <ReviewsCard
          rating={store.rating}
          reviewCount={store.reviewCount}
          breakdown={store.ratingBreakdown}
          reviews={store.reviews}
          onSeeAll={() => toast.show(`→ All ${store.reviewCount.toLocaleString('en-IN')} reviews`, 'info')}
        />

        {/* Bottom spacer so floating cart doesn't cover content */}
        <View style={{ height: 100 }} />
      </Animated.ScrollView>

      {/* Floating hero chips — extracted from hero to render securely over the ScrollView */}
      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 200, pointerEvents: 'box-none', transform: [{ translateY: Animated.multiply(scrollY, -1) }] }}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.addrChip}
        >
          <Icon icon={MapPin} size={11} color="accent" />
          <ThemedText style={styles.chipText}>
            {store.quickInfo.neighbourhood} · {store.quickInfo.distanceKm.toFixed(1)} km
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePhotos}
          style={styles.photosPill}
        >
          <Icon icon={Camera} size={11} color="textOnDark" />
          <ThemedText style={styles.chipText}>{store.photoCount} photos</ThemedText>
        </TouchableOpacity>
      </Animated.View>

      {/* Floating cart strip */}
      <FloatingCartBar
        itemCount={cartItemCount}
        totalInPaise={cartTotal}
        storeName={store.name}
        deliveryMinutes={store.quickInfo.deliveryMinutes}
        onPress={handleCartPress}
      />


      {/* ── Bottom sheets & modals ── */}

      <WeeklyScheduleSheet
        visible={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        weeklyHours={store.weeklyHours}
        todayDayName={store.todayDayName}
      />

      <ChatSheet
        visible={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        storeName={store.name}
        storeEmoji={store.emoji}
        storeImage={store.image}
        onSend={handleChatSend}
      />

      <CallModal
        visible={isCallOpen}
        onClose={() => setIsCallOpen(false)}
        onConfirm={handleCallConfirm}
        storeName={store.name}
        maskedPhone={store.quickInfo.maskedPhone}
      />

      {/* Store-specific search overlay with product catalogue */}
      <StoreSearchOverlay
        visible={isSearchOpen}
        storeName={store.name}
        popularTerms={storeTrending}
        products={store.products}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => {
          setIsSearchOpen(false);
          router.push(`/store-listing/store/${storeId}/product/${p.id}`);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    // No top padding — hero sits flush with screen top
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: 12,
    zIndex: 50,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerSpacer: {
    flex: 1,
  },
  sectionHeader: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    paddingTop: spacing.lg,
    fontSize: 18,
    letterSpacing: -0.01,
  },
  sectionMeta: {
    paddingTop: spacing.lg,
    fontSize: 11,
    fontWeight: '600',
  },
  addrChip: {
    position: 'absolute',
    bottom: 10,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 100,
    backgroundColor: 'rgba(0,0,0,0.56)',
  },
  photosPill: {
    position: 'absolute',
    bottom: 10,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 100,
    backgroundColor: 'rgba(0, 0, 0, 0.56)',
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

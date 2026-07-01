import { useRef, useEffect, useState } from 'react';
import { palette } from '@/theme/colors';
import { View, StyleSheet, Pressable, ScrollView, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, spacing, radii, animation } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Star, Clock, MapPin, Info } from '@/icons';
import type { RestaurantDetail } from '@/features/restaurants/types';

type Props = {
  restaurant: RestaurantDetail;
  /** Restaurant banner photo — comes from mock/API data. Falls back to a colour swatch. */
  imageUrl?: any;
  onInfoPress: () => void;
};

export function RestaurantHeroHeader({ restaurant: r, imageUrl, onInfoPress }: Props) {
  const theme = useTheme();
  
  const scrollRef = useRef<ScrollView>(null);
  
  const offersList = r.offers?.length ? r.offers : (r.offer ? [r.offer] : []);
  const screenWidth = Dimensions.get('window').width;
  const itemWidth = screenWidth * 0.85;
  const sideGap = (screenWidth - itemWidth) / 2;
  const snapInterval = itemWidth + spacing.sm; // width + gap
  
  // Clone logic for bidirectional infinite carousel
  let baseOffers = offersList;
  if (baseOffers.length === 1) {
    baseOffers = [baseOffers[0], baseOffers[0]];
  }
  const infiniteOffers = [baseOffers[baseOffers.length - 1], ...baseOffers, baseOffers[0]];

  // Start at index 1 (the first real offer)
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Jump to initial position
  useEffect(() => {
    if (offersList.length > 0) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ x: snapInterval, animated: false });
      }, 0);
    }
  }, [snapInterval, offersList.length]);

  useEffect(() => {
    if (!isAutoScrolling || offersList.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        scrollRef.current?.scrollTo({ x: next * snapInterval, animated: true });
        
        if (next === baseOffers.length + 1) {
          setTimeout(() => {
            scrollRef.current?.scrollTo({ x: 1 * snapInterval, animated: false });
          }, animation.carouselScrollDuration);
          return 1; // Seamlessly jump back
        }
        return next;
      });
    }, animation.carouselInterval);
    return () => clearInterval(interval);
  }, [isAutoScrolling, snapInterval, baseOffers.length, offersList.length]);

  const startAutoScrollTimer = () => {
    if (autoScrollTimerRef.current) clearTimeout(autoScrollTimerRef.current);
    autoScrollTimerRef.current = setTimeout(() => {
      setIsAutoScrolling(true);
    }, 3000);
  };

  const handleScrollBeginDrag = () => {
    setIsAutoScrolling(false);
    if (autoScrollTimerRef.current) clearTimeout(autoScrollTimerRef.current);
  };

  const handleScrollEnd = (e: any) => {
    let newIdx = Math.round(e.nativeEvent.contentOffset.x / snapInterval);
    
    if (newIdx === 0) {
      newIdx = baseOffers.length;
      scrollRef.current?.scrollTo({ x: newIdx * snapInterval, animated: false });
    } else if (newIdx === baseOffers.length + 1) {
      newIdx = 1;
      scrollRef.current?.scrollTo({ x: newIdx * snapInterval, animated: false });
    }
    
    setCurrentIndex(newIdx);
    startAutoScrollTimer();
  };

  const activeDotIndex = currentIndex === 0 
    ? baseOffers.length - 1 
    : currentIndex === baseOffers.length + 1 
      ? 0 
      : currentIndex - 1;

  return (
    <View>
      <View style={styles.hero}>
        {imageUrl ? (
          <Image
            source={imageUrl}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={300}
            cachePolicy="memory-disk"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: palette.amber }]} />
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,29,47,0.75)']}
          style={[StyleSheet.absoluteFill, styles.heroGradient]}
        />
      </View>

      {r.isClosed && (
        <View style={[styles.closedBanner, { backgroundColor: palette.midnight }]}>
          <View style={[styles.closedIconWrap, { backgroundColor: 'rgba(255,192,31,0.2)' }]}>
            <Icon icon={Clock} size="md" color={palette.amber} />
          </View>
          <View style={styles.flex1}>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnDark }}>
              Restaurant is currently closed
            </ThemedText>
            <ThemedText variant="small" style={{ color: theme.colors.textOverlaySecondary }}>
              Opens at{' '}
              <ThemedText variant="smallStrong" style={{ color: palette.amber }}>
                {r.opensAt}
              </ThemedText>
              {' '}· You can browse but cannot order
            </ThemedText>
          </View>
        </View>
      )}

      <View style={[styles.infoCard, {
        backgroundColor: theme.colors.surface,
        ...theme.shadows.lg,
      }]}>
        <Row align="flex-start" justify="space-between" gap="md" style={{ marginBottom: spacing.xs }}>
          <ThemedText variant="h1" style={styles.flex1}>{r.name}</ThemedText>
          <View style={[styles.ratingBadge, { backgroundColor: theme.colors.primary }]}>
            <Icon icon={Star} size={11} color={palette.white} fill={palette.white} />
            <ThemedText variant="smallStrong" style={[styles.ratingText, { color: palette.white }]}>
              {r.rating}
            </ThemedText>
            <View style={[styles.ratingCount, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <ThemedText variant="captionStrong" style={{ color: palette.white }}>
                {(r.ratingCount / 1000).toFixed(1)}k
              </ThemedText>
            </View>
          </View>
        </Row>

        <ThemedText variant="small" color="textSecondary" style={{ marginBottom: spacing.md }}>
          {r.cuisine}
        </ThemedText>

        <Row align="center" gap="lg" style={[styles.metaRow, {
          borderColor: theme.colors.divider,
          paddingVertical: spacing.sm,
        }]}>
          <Row align="center" gap="xs">
            <View style={[styles.metaIcon, { backgroundColor: theme.colors.background }]}>
              <Icon icon={Clock} size="xs" color="text" />
            </View>
            <ThemedText variant="bodyStrong">{r.deliveryTime} min</ThemedText>
          </Row>
          <Row align="center" gap="xs">
            <View style={[styles.metaIcon, { backgroundColor: theme.colors.background }]}>
              <Icon icon={MapPin} size="xs" color="text" />
            </View>
            <ThemedText variant="bodyStrong">{r.distance} km</ThemedText>
          </Row>
          <ThemedText variant="small" color="textSecondary">
            Min order <ThemedText variant="smallStrong" color="text">₹{r.minOrder}</ThemedText>
          </ThemedText>
        </Row>

        <Row gap="sm" style={{ marginTop: spacing.sm }}>
          <Pressable
            onPress={onInfoPress}
            style={({ pressed }) => [styles.linkBtn, {
              backgroundColor: theme.colors.background,
              opacity: pressed ? 0.75 : 1,
            }]}
          >
            <Icon icon={Info} size="sm" color="steel" />
            <ThemedText variant="smallStrong">More info</ThemedText>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.linkBtn, {
              backgroundColor: theme.colors.background,
              opacity: pressed ? 0.75 : 1,
            }]}
          >
            <Icon icon={Star} size="sm" color="steel" />
            <ThemedText variant="smallStrong">Reviews</ThemedText>
          </Pressable>
        </Row>
      </View>

      {(!r.isClosed && offersList.length > 0) && (
        <View>
          <ScrollView
            ref={scrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.offerScrollContainer, { paddingHorizontal: sideGap }]}
            snapToInterval={snapInterval}
            decelerationRate="fast"
            onScrollBeginDrag={handleScrollBeginDrag}
            onMomentumScrollEnd={handleScrollEnd}
            snapToAlignment="center"
          >
            {infiniteOffers.map((offerText, idx) => (
              <View key={idx} style={[styles.offerBanner, { width: itemWidth, backgroundColor: palette.amber }]}>
                <View style={[styles.offerIcon, { backgroundColor: 'rgba(0,29,47,0.1)' }]}>
                  <Icon icon={Star} size="sm" color={palette.midnight} fill={palette.midnight} />
                </View>
                <ThemedText variant="small" style={{ color: palette.midnight, flex: 1 }}>
                  {offerText}
                </ThemedText>
              </View>
            ))}
          </ScrollView>
          {offersList.length > 1 && (
            <Row align="center" justify="center" gap="xs" style={{ marginTop: spacing.xs, marginBottom: spacing.sm }}>
              {baseOffers.map((_, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.paginationDot,
                    {
                      backgroundColor: activeDotIndex === idx ? theme.colors.primary : theme.colors.border,
                      width: activeDotIndex === idx ? 16 : 6,
                    }
                  ]}
                />
              ))}
            </Row>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 220,
    backgroundColor: palette.warningBorder,
    overflow: 'hidden',
  },
  heroGradient: {
    // gradient starts from 40% so the top part stays bright
    top: '40%',
  },
  closedBanner: {
    marginHorizontal: spacing.md, marginTop: spacing.md,
    borderRadius: radii.card, padding: spacing.md,
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
  },
  closedIconWrap: { width: 36, height: 36, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  infoCard: {
    marginHorizontal: spacing.md, marginTop: -spacing['8xl'] + spacing['6xl'],
    borderRadius: radii.hero, padding: spacing.lg, zIndex: 5,
  },
  ratingBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radii.md,
  },
  ratingText: { marginLeft: 2 },
  ratingCount: { paddingHorizontal: 4, paddingVertical: 1, borderRadius: radii.xs, marginLeft: 2 },
  metaRow: { borderTopWidth: 1, borderBottomWidth: 1, borderStyle: 'dashed' },
  metaIcon: { width: 26, height: 26, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  linkBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    borderRadius: radii.card, padding: spacing.sm,
  },
  offerScrollContainer: {
    gap: spacing.sm, marginTop: spacing.md,
  },
  offerBanner: {
    borderRadius: radii.card, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
  },
  paginationDot: {
    height: 6,
    borderRadius: 3,
  },
  offerIcon: { width: 32, height: 32, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  flex1: { flex: 1 },
});

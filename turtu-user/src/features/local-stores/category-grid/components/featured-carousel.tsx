import { useState, useRef, useEffect } from 'react';
import { ScrollView, TouchableOpacity, StyleSheet, View, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Info, MoveRight } from '@/icons';
import { useTheme } from '@/theme';
import type { FeaturedStore } from '../../types';

type FeaturedCarouselProps = {
  stores: FeaturedStore[];
  onPressStore: (storeId: string) => void;
  onPressInfo: () => void;
  onPressSeeAll?: () => void;
};

const CARD_WIDTH = 240;

export function FeaturedCarousel({ stores, onPressStore, onPressInfo, onPressSeeAll }: FeaturedCarouselProps) {
  const theme = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll logic
  useEffect(() => {
    if (stores.length <= 1 || isInteracting) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1 >= stores.length ? 0 : prev + 1;
        scrollRef.current?.scrollTo({ x: nextIndex * (CARD_WIDTH + 10), animated: true });
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [stores.length, isInteracting]);

  if (!stores || stores.length === 0) return null;

  return (
    <View style={styles.container}>
      <Row align="center" justify="space-between" style={styles.header}>
        <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 18, color: theme.colors.text }}>
          <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, fontSize: 18, color: theme.colors.primary }}>Featured</ThemedText> stores
        </ThemedText>
        <TouchableOpacity onPress={onPressSeeAll} style={[styles.seeAllRow, { flexDirection: 'row', alignItems: 'center', gap: 2 }]}>
          <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.primary }}>
            See all
          </ThemedText>
          <Icon icon={MoveRight} size={14} color="primary" />
        </TouchableOpacity>
      </Row>

      <ScrollView
        ref={scrollRef}
        horizontal
        scrollEnabled={stores.length > 1}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScrollBeginDrag={() => setIsInteracting(true)}
        onScrollEndDrag={() => setIsInteracting(false)}
        snapToInterval={CARD_WIDTH + 10}
        decelerationRate="fast"
      >
        {stores.map((store) => (
          <TouchableOpacity
            key={store.id}
            activeOpacity={0.9}
            onPress={() => onPressStore(store.id)}
            style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}
          >
            {/* Image Placeholder with Theme Gradient */}
            <LinearGradient
              colors={getThemeGradient(store.theme, theme) as readonly [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.imageContainer}
            >
              <Image 
                source={store.coverImageUrl || store.image} 
                style={StyleSheet.absoluteFill} 
                contentFit="cover"
                transition={200}
                cachePolicy="memory-disk"
              />
              
              <LinearGradient
                colors={['rgba(0,29,47,0.5)', 'transparent']}
                style={[StyleSheet.absoluteFill, { bottom: '50%' }]}
              />

              {/* Badge */}
              <TouchableOpacity 
                activeOpacity={0.8}
                onPress={onPressInfo}
                style={[
                  styles.badge,
                  store.type === 'sponsored' 
                    ? { backgroundColor: theme.colors.surfaceInverse, shadowColor: 'transparent' } 
                    : { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, elevation: 2 }
                ]}
              >
                <Icon icon={Star} size={10} color={store.type === 'sponsored' ? 'warning' : 'primary'} fill={store.type === 'sponsored' ? theme.colors.warning : theme.colors.primary} />
                <ThemedText style={{ fontSize: 9, fontWeight: '700', letterSpacing: 0.6, color: store.type === 'sponsored' ? theme.colors.accent : theme.colors.primary }}>
                  {store.type.toUpperCase()}
                </ThemedText>
              </TouchableOpacity>

              {/* Rating */}
              <View style={[styles.rating, { backgroundColor: theme.colors.surfaceInverse }]}>
                <Icon icon={Star} size={10} color="warning" fill={theme.colors.warning} />
                <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.textOnDark }}>
                  {store.rating.toFixed(1)}
                </ThemedText>
              </View>
            </LinearGradient>

            <View style={styles.details}>
              <ThemedText numberOfLines={2} style={[styles.storeName, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
                {store.name}
              </ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center', gap: 4 }} style={styles.storeCategoryRow}>
                <Image source={store.image} style={styles.smallImage} contentFit="contain" />
                <ThemedText variant="smallStrong" style={[styles.storeCategoryText, { color: theme.colors.textSecondary }]}>
                  {store.tags || store.category}
                </ThemedText>
              </ScrollView>
              <Row align="center" gap="xs">
                <ThemedText variant="small" color="textSecondary">
                  <ThemedText variant="smallStrong" color="text">{store.deliveryTime.split(' ')[0]}</ThemedText> {store.deliveryTime.split(' ')[1] || 'min'}
                </ThemedText>
                <ThemedText style={[styles.metaDot, { color: theme.colors.border }]}>·</ThemedText>
                <ThemedText variant="small" color="textSecondary">
                  <ThemedText variant="smallStrong" color="text">{store.distance.split(' ')[0]}</ThemedText> {store.distance.split(' ')[1] || 'km'}
                </ThemedText>
                <ThemedText style={[styles.metaDot, { color: theme.colors.border }]}>·</ThemedText>
                <ThemedText style={[styles.metaOpen, { color: theme.colors.primary }]}>
                  Open
                </ThemedText>
              </Row>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

function getThemeGradient(themeType: string, theme: any) {
  switch(themeType) {
    case 'bookstore': return theme.gradients.featuredBookstore;
    case 'bakery': return theme.gradients.featuredBakery;
    case 'apparel': return theme.gradients.featuredApparel;
    case 'jewellery': return theme.gradients.featuredJewellery;
    default: return theme.gradients.featuredDefault;
  }
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  seeAllRow: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  imageContainer: {
    height: 100,
    width: '100%',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselImage: {
    width: 64,
    height: 64,
  },
  smallImage: {
    width: 14,
    height: 14,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  details: {
    padding: 12,
    height: 98, // Fixed height to accommodate 2-line names without pushing cards out of alignment
    justifyContent: 'flex-start',
  },
  storeName: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
    lineHeight: 20,
    marginBottom: 4,
  },
  storeCategoryRow: {
    marginBottom: 6,
  },
  storeCategoryText: {
    fontSize: 11,
    fontWeight: '600',
  },
  metaStrong: {
    fontSize: 11,
    fontWeight: '600',
  },
  metaDot: {
    fontSize: 11,
  },
  metaOpen: {
    fontSize: 11,
    fontWeight: '700',
  },
});

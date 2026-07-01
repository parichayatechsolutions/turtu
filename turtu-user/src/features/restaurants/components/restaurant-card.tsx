import { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Card, Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Heart, Clock, MapPin, Tag, Truck } from '@/icons';
import { useTheme, radii, spacing, hairline2 } from '@/theme';
import { useToast } from '@/components/ui/toast';
import type { Restaurant } from '@/features/restaurants/types';
import { useListFavouritesQuery, useAddFavouriteMutation, useRemoveFavouriteMutation } from '@/features/account/Favourites/Services/FavouritesApi';

export function RestaurantCard({ restaurant, showSurge }: { restaurant: Restaurant; showSurge?: boolean }) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  
  const { data: favData } = useListFavouritesQuery();
  const [addFav] = useAddFavouriteMutation();
  const [removeFav] = useRemoveFavouriteMutation();
  const isFav = favData?.restaurants?.some((r) => r.id === restaurant.id) || false;

  const r = restaurant;
  const isClosed = r.isClosed;
  const showOffer = r.offer && !r.isFreeDelivery;
  const ratingColor = r.rating >= 4.4 ? theme.colors.primary : theme.colors.warning;

  return (
    <Pressable
      onPress={() => {
        if (!isClosed) {
          // Type cast to any because the destination route doesn't exist yet
          router.push(`/restaurant/${r.id}` as any);
        }
      }}
      onPressIn={() => {
        if (!isClosed) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      style={({ pressed }) => [
        {
          opacity: isClosed ? 0.6 : pressed ? 0.92 : 1,
          transform: [{ scale: pressed && !isClosed ? 0.98 : 1 }],
          marginBottom: theme.spacing.md
        }
      ]}
    >
      <Card padding="none" style={styles.card}>
        <View style={styles.imageContainer}>
          <Image
            source={r.imageUrl}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={200}
            cachePolicy="memory-disk"
          />

          <LinearGradient
            colors={['transparent', 'rgba(0,29,47,0.7)']}
            style={[StyleSheet.absoluteFill, styles.overlay]}
          />

          <View style={styles.badgeTopLeft}>
            <View style={[styles.vegBadge, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
              {r.isVeg ? (
                <View style={[styles.vegDot, { backgroundColor: theme.colors.primary, borderRadius: 5.5 }]} />
              ) : (
                <View style={[styles.nonVegTriangle, { borderBottomColor: theme.colors.danger }]} />
              )}
            </View>

            {!isClosed && showSurge && r.isSurge && (
              <View style={[styles.badgeInline, { backgroundColor: theme.colors.warning }]}>
                <ThemedText variant="label" style={[styles.badgeText, { color: theme.colors.text }]}>+₹15 SURGE</ThemedText>
              </View>
            )}
          </View>

          <Pressable
            onPress={(e) => {
              e.stopPropagation();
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
                    etaMinutes: restaurant.time || 30,
                    distanceKm: restaurant.distance || 1.5,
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
            style={[styles.favBadge, { backgroundColor: theme.colors.surface }]}
          >
            <Icon
              icon={Heart}
              size="sm"
              color={isFav ? 'danger' : 'textSecondary'}
              fill={isFav ? theme.colors.danger : 'transparent'}
            />
          </Pressable>

          {isClosed && (
            <View style={[styles.closedBanner, { backgroundColor: theme.colors.backdrop }]}>
              <View style={[styles.closedTextWrap, { backgroundColor: theme.colors.surface }]}>
                <Icon icon={Clock} size="sm" color="warning" />
                <ThemedText variant="label" style={[styles.closedText, { color: theme.colors.text }]}>
                  OPENS AT {r.opensAt}
                </ThemedText>
              </View>
            </View>
          )}

          {!isClosed && r.isFreeDelivery && (
            <View style={[styles.badgeBottomLeft, { backgroundColor: theme.colors.primary }]}>
              <Icon icon={Truck} size="sm" color="surface" />
              <ThemedText variant="label" style={[styles.badgeTextWithMargin, { color: theme.colors.surface }]}>FREE DELIVERY</ThemedText>
            </View>
          )}

          {!isClosed && showOffer && (
            <View style={[styles.badgeBottomLeft, { backgroundColor: theme.colors.text }]}>
              <Icon icon={Tag} size="sm" color="warning" />
              <ThemedText variant="label" style={[styles.badgeTextWithMargin, { color: theme.colors.surface }]}>{r.offer}</ThemedText>
            </View>
          )}
        </View>

        <View style={{ padding: theme.spacing.md }}>
          <Row align="flex-start" justify="space-between" gap="md" style={{ marginBottom: theme.spacing.xs }}>
            <ThemedText variant="h3" style={styles.flex1} numberOfLines={1}>{r.name}</ThemedText>
            <View style={[styles.ratingBadge, { backgroundColor: ratingColor }]}>
              <Icon icon={Star} size={12} color="surface" fill={theme.colors.surface} />
              <ThemedText variant="smallStrong" style={[styles.ratingText, { color: theme.colors.surface }]}>{r.rating}</ThemedText>
            </View>
          </Row>

          <ThemedText variant="body" color="textSecondary" style={{ marginBottom: theme.spacing.sm }}>
            {r.cuisine}
          </ThemedText>

          <Row align="center" style={[styles.footerRow, { paddingTop: theme.spacing.sm, borderTopColor: theme.colors.border }]}>
            <Row align="center" gap="xs" style={{ marginRight: theme.spacing.md }}>
              <Icon icon={Clock} size="sm" color="textSecondary" />
              <ThemedText variant="smallStrong" style={styles.footerItemText}>{r.time} min</ThemedText>
            </Row>
            <Row align="center" gap="xs" style={{ marginRight: theme.spacing.md }}>
              <Icon icon={MapPin} size="sm" color="textSecondary" />
              <ThemedText variant="small" color="textSecondary" style={styles.footerItemText}>{r.distance} km</ThemedText>
            </Row>
            <ThemedText variant="small" color="textSecondary" style={styles.footerItemText}>₹{r.costForTwo} for two</ThemedText>
            <View style={styles.footerRightAlign}>
              <ThemedText variant="caption" color="textSecondary" style={styles.minOrderText}>Min ₹{r.minOrder}</ThemedText>
            </View>
          </Row>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  imageContainer: {
    height: 156,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    top: '40%',
  },
  badgeText: {},
  badgeTextWithMargin: {
    marginLeft: spacing.xs,
  },
  flex1: {
    flex: 1,
  },
  ratingText: {
    marginLeft: hairline2,
  },
  closedText: {
    marginLeft: spacing.xs,
  },
  footerRow: {
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  footerItemText: {},
  footerRightAlign: {
    flex: 1,
    alignItems: 'flex-end',
  },
  minOrderText: {},
  badgeTopLeft: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  badgeInline: {
    borderRadius: radii.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeBottomLeft: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    borderRadius: radii.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vegBadge: {
    width: 22,
    height: 22,
    borderRadius: radii.xs,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 11,
    height: 11,
  },
  nonVegTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  favBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closedBanner: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closedTextWrap: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

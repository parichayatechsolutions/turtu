import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';
import { ProductDetail } from '@/features/grocery/types';

interface GroceryProductReviewsProps {
  productDetails: ProductDetail;
}

export function GroceryProductReviews({ productDetails }: GroceryProductReviewsProps) {
  const theme = useTheme();

  if (!productDetails.reviews || productDetails.reviews.list.length === 0) {
    return (
      <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, paddingVertical: 24, alignItems: 'center' }]}>
        <Icon icon={Star} size="xl" color="border" style={{ marginBottom: 12, opacity: 0.5 }} />
        <ThemedText variant="bodyStrong" style={{ marginBottom: 4 }}>No reviews yet</ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>You are first to write a review!</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
      <Row justify="space-between" align="center" style={{ marginBottom: 16 }}>
        <ThemedText variant="label" style={[styles.sectionTitle, { color: theme.colors.textSecondary, marginBottom: 0 }]}>Customer reviews</ThemedText>
        <ThemedText variant="labelStrong" style={{ color: theme.colors.primary, fontSize: 11 }}>See all {(productDetails.reviews.summary.totalRatings / 1000).toFixed(1)}k →</ThemedText>
      </Row>

      <Row align="center" gap="lg" style={{ paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.border, borderStyle: 'dashed', marginBottom: 16 }}>
        <View style={{ alignItems: 'center', minWidth: 64 }}>
          <ThemedText variant="h1" style={{ fontFamily: theme.typography.display.fontFamily, fontSize: 30, lineHeight: 32 }}>{productDetails.reviews.summary.rating}</ThemedText>
          <Row align="center" style={{ marginTop: 2, marginBottom: 4 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Icon key={star} icon={Star} color="warning" size={10} fill={theme.colors.warning} />
            ))}
          </Row>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>{productDetails.reviews.summary.totalRatings.toLocaleString()} ratings</ThemedText>
        </View>
        <View style={{ flex: 1 }}>
          {[
            { star: 5, perc: productDetails.reviews.summary.fiveStar },
            { star: 4, perc: productDetails.reviews.summary.fourStar },
            { star: 3, perc: productDetails.reviews.summary.threeStar },
            { star: 2, perc: productDetails.reviews.summary.twoStar },
            { star: 1, perc: productDetails.reviews.summary.oneStar },
          ].map((item) => (
            <Row key={item.star} align="center" gap="sm" style={{ marginBottom: 4 }}>
              <ThemedText variant="captionStrong" style={{ minWidth: 10 }}>{item.star}</ThemedText>
              <View style={{ flex: 1, height: 5, backgroundColor: theme.colors.background, borderRadius: 3, overflow: 'hidden' }}>
                <View style={{ height: '100%', width: `${item.perc}%`, backgroundColor: item.star >= 4 ? theme.colors.success : item.star >= 2 ? theme.colors.warning : theme.colors.danger, borderRadius: 3 }} />
              </View>
              <ThemedText variant="caption" style={{ minWidth: 30, textAlign: 'right' }}>{item.perc}%</ThemedText>
            </Row>
          ))}
        </View>
      </Row>

      {productDetails.reviews.list.map((review, idx) => (
        <View key={review.id} style={{ paddingVertical: 12, borderBottomWidth: idx === productDetails.reviews!.list.length - 1 ? 0 : 1, borderBottomColor: theme.colors.border, borderStyle: 'dashed' }}>
          <Row align="center" gap="sm" style={{ marginBottom: 6 }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: theme.colors.successSurface, alignItems: 'center', justifyContent: 'center' }}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.success, fontSize: 12 }}>{review.user[0]}</ThemedText>
            </View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12 }}>{review.user}</ThemedText>
            <Row align="center" style={{ backgroundColor: theme.colors.successSurface, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4 }}>
              <Icon icon={Star} color="warning" size={10} fill={theme.colors.warning} style={{ marginRight: 2 }} />
              <ThemedText variant="labelStrong" style={{ color: theme.colors.success, fontSize: 10 }}>{review.rating}</ThemedText>
            </Row>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginLeft: 'auto', fontSize: 10 }}>{review.time}</ThemedText>
          </Row>
          <ThemedText variant="body" style={{ fontSize: 12, lineHeight: 18, marginBottom: 8 }}>{review.text}</ThemedText>
          <Row align="center" gap="xs">
            <ThemedText style={{ fontSize: 10 }}>👍</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>{review.helpful} found this helpful</ThemedText>
          </Row>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionCard: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10,
  },
});

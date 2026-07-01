import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Card, Row, Stack } from '@/components/layout';
import type { ProductDetail } from '@/features/local-stores/types';

type Props = {
  product: ProductDetail;
};

export function ProductReviews({ product }: Props) {
  const theme = useTheme();

  return (
    <Card style={[styles.card, { shadowColor: theme.colors.text }]}>
      <Row align="center" justify="space-between" style={styles.header}>
        <ThemedText variant="h3" style={{ fontFamily: theme.fontFamilies.display }}>
          Reviews for this <ThemedText variant="h3" color="primary" style={{ fontFamily: theme.fontFamilies.displayItalic }}>cake</ThemedText>
        </ThemedText>
        <View style={[styles.explainerPill, { backgroundColor: theme.colors.successSurface }]}>
          <ThemedText variant="label" style={[styles.explainerText, { color: theme.colors.primaryHover }]}>PRODUCT-LEVEL</ThemedText>
        </View>
      </Row>

      <Row align="center" gap="md" style={[styles.summaryRow, { borderColor: theme.colors.border }]}>
        <View>
          <ThemedText variant="display" style={styles.ratingNum}>{product.rating}</ThemedText>
          <ThemedText style={[styles.stars, { color: theme.colors.warning }]}>★★★★★</ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.ratingCount}>
            {product.ratingCount} reviews
          </ThemedText>
        </View>
        <ThemedText style={[styles.vsText, { color: theme.colors.textSecondary }]}>
          <Text style={{ fontWeight: '700' }}>This cake rates higher than the store average</Text> ({product.storeName}: {product.storeAvgRating} across {product.storeAvgRatingCount.toLocaleString()} reviews)
        </ThemedText>
      </Row>

      <Row style={styles.tagRow}>
        {product.sentimentTags.map((tag, i) => (
          <View key={i} style={[styles.tag, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}>
            <ThemedText style={[styles.tagText, { color: theme.colors.text }]}>
              {tag.label} <Text style={{ fontWeight: '700' }}>· {tag.percentage}%</Text>
            </ThemedText>
          </View>
        ))}
      </Row>

      <Stack gap="md">
        {product.reviews.map((review, i) => (
          <View key={review.id} style={[styles.reviewRow, i < product.reviews.length - 1 && [styles.reviewBorder, { borderColor: theme.colors.border }]]}>
            <Row align="center" gap="sm" style={styles.reviewHeader}>
              <View style={[styles.avatar, { backgroundColor: theme.colors.info }]}>
                <ThemedText variant="caption" color="textOnDark" style={{ fontWeight: '600' }}>{review.userInitial}</ThemedText>
              </View>
              <ThemedText style={styles.reviewName}>{review.userName}</ThemedText>
              <ThemedText style={[styles.starsSmall, { color: theme.colors.warning }]}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </ThemedText>
              <View style={styles.spacer} />
              <ThemedText variant="caption" color="textSecondary">{review.dateStr}</ThemedText>
            </Row>
            <ThemedText style={[styles.reviewComment, { color: theme.colors.textSecondary }]}>{review.comment}</ThemedText>
          </View>
        ))}
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    marginBottom: 14,
  },
  explainerPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 100,
  },
  explainerText: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  summaryRow: {
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  ratingNum: {
    fontSize: 32,
    lineHeight: 32,
  },
  stars: {
    fontSize: 12,
    marginTop: 2,
  },
  ratingCount: {
    fontWeight: '600',
    marginTop: 4,
  },
  vsText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 15,
  },
  tagRow: {
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 12,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  reviewRow: {
    paddingBottom: 10,
  },
  reviewBorder: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    marginBottom: 10,
  },
  reviewHeader: {
    marginBottom: 4,
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewName: {
    fontSize: 12,
    fontWeight: '700',
  },
  starsSmall: {
    fontSize: 9,
  },
  spacer: {
    flex: 1,
  },
  reviewComment: {
    fontSize: 11.5,
    lineHeight: 17,
  },
});

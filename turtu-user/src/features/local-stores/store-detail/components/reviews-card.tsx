import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, ArrowRight } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreReview, RatingBreakdown } from '@/features/local-stores/types';

type ReviewsCardProps = {
  rating: number;
  reviewCount: number;
  breakdown: RatingBreakdown;
  reviews: StoreReview[];
  onSeeAll: () => void;
};

export function ReviewsCard({
  rating,
  reviewCount,
  breakdown,
  reviews,
  onSeeAll,
}: ReviewsCardProps) {
  const theme = useTheme();

  const bars = [
    { label: '5', pct: breakdown.five },
    { label: '4', pct: breakdown.four },
    { label: '3', pct: breakdown.three },
    { label: '2', pct: breakdown.two },
    { label: '1', pct: breakdown.one },
  ];

  return (
    <View
      style={[
        styles.card,
        { 
          backgroundColor: theme.colors.surface, 
          ...theme.shadows.card,
          elevation: 0,
          borderWidth: 1,
          borderColor: theme.colors.border,
        },
      ]}
    >
      {/* Rating summary row */}
      <View style={[styles.summaryRow, { borderBottomColor: theme.colors.border }]}>
        {/* Big number */}
        <View style={styles.ratingBlock}>
          <ThemedText
            style={[styles.ratingNum, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}
          >
            {rating.toFixed(1)}
          </ThemedText>
          <ThemedText style={[styles.ratingStars, { color: theme.colors.warning }]}>
            ★★★★★
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.ratingCount}>
            {reviewCount.toLocaleString('en-IN')} reviews
          </ThemedText>
        </View>

        {/* Bar chart */}
        <View style={styles.barsBlock}>
          {bars.map((b) => (
            <View key={b.label} style={styles.barRow}>
              <ThemedText style={[styles.barLabelLeft, { color: theme.colors.textSecondary }]}>
                {b.label}
              </ThemedText>
              <View style={[styles.barTrack, { backgroundColor: theme.colors.border }]}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${b.pct}%`, backgroundColor: theme.colors.primary },
                  ]}
                />
              </View>
              <ThemedText style={[styles.barLabelRight, { color: theme.colors.textSecondary }]}>
                {b.pct}%
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Review rows */}
      {reviews.map((review, idx) => (
        <View
          key={review.id}
          style={[
            styles.reviewRow,
            idx > 0 && { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.colors.border },
          ]}
        >
          {/* Avatar */}
          <View style={[styles.avatar, { backgroundColor: theme.colors.secondary }]}>
            <ThemedText
              style={[
                styles.avatarInitial,
                { fontFamily: theme.fontFamilies.display, color: theme.colors.textOnDark },
              ]}
            >
              {review.authorInitial}
            </ThemedText>
          </View>

          <View style={styles.reviewContent}>
            <View style={styles.reviewNameRow}>
              <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: theme.colors.text }}>
                {review.authorName}
              </ThemedText>
              <ThemedText style={[styles.reviewStars, { color: theme.colors.warning }]}>
                {'★'.repeat(review.rating)}
              </ThemedText>
              <ThemedText style={[styles.reviewDate, { color: theme.colors.textSecondary }]}>
                {review.timeAgo}
              </ThemedText>
            </View>
            <ThemedText variant="caption" color="textSecondary" style={styles.reviewText}>
              {review.text}
            </ThemedText>
          </View>
        </View>
      ))}

      {/* See all CTA */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onSeeAll}
        style={[styles.seeAllBtn, { backgroundColor: theme.colors.background }]}
      >
        <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 12 }}>
          See all {reviewCount.toLocaleString('en-IN')} reviews
        </ThemedText>
        <Icon icon={ArrowRight} size={14} color="text" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 18,
    borderRadius: 16,
    padding: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  ratingBlock: {
    alignItems: 'center',
    flexShrink: 0,
  },
  ratingNum: {
    fontSize: 32,
    fontWeight: '600',
    lineHeight: 36,
  },
  ratingStars: {
    fontSize: 11,
    marginTop: 4,
  },
  ratingCount: {
    marginTop: 3,
  },
  barsBlock: {
    flex: 1,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  barLabelLeft: {
    fontSize: 10,
    fontWeight: '600',
    width: 14,
    textAlign: 'center',
  },
  barLabelRight: {
    fontSize: 10,
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
  },
  barTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  reviewRow: {
    flexDirection: 'row',
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarInitial: {
    fontSize: 14,
    fontWeight: '600',
  },
  reviewContent: {
    flex: 1,
  },
  reviewNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  reviewStars: {
    fontSize: 9,
  },
  reviewDate: {
    fontSize: 9,
    marginLeft: 'auto',
  },
  reviewText: {
    fontSize: 11,
    lineHeight: 16,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    paddingVertical: 9,
    marginTop: 12,
    gap: 4,
  },
});

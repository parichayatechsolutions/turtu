import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';
import { Icon, Star, Check, ChevronRight } from '@/icons';

interface RateCustomerCardProps {
  firstName: string;
  rating: number;
  isRatingSubmitting: boolean;
  ratingCompleted: boolean;
  ratingSkipped: boolean;
  onRate?: (star: number) => void;
  onSubmit?: () => void;
  onSkip?: () => void;
  onPressRateScreen?: () => void;
}

export const RateCustomerCard: React.FC<RateCustomerCardProps> = ({
  firstName,
  rating,
  ratingCompleted,
  ratingSkipped,
  onPressRateScreen,
  onSubmit,
}) => {
  if (ratingSkipped) return null;

  if (ratingCompleted) {
    return (
      <View style={styles.completedCard}>
        <View style={styles.completedIconBox}>
          <Icon icon={Check} size="md" color="primary" />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="smallStrong" style={{ color: palette.midnight }}>
            Feedback Submitted
          </ThemedText>
          <ThemedText variant="caption" style={{ color: palette.slate, marginTop: 1 }}>
            You rated {firstName} {rating || 5}★
          </ThemedText>
        </View>
      </View>
    );
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.rateBannerCard,
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 },
      ]}
      onPress={onPressRateScreen || onSubmit}
    >
      <View style={styles.leftCol}>
        <View style={styles.avatarBox}>
          <ThemedText variant="h3" style={{ color: palette.amber }}>
            {firstName.charAt(0)}
          </ThemedText>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.tagBadge}>
            <Icon icon={Star} size="xs" color="warning" />
            <ThemedText variant="caption" style={styles.tagText}>
              RATE CUSTOMER
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong" style={styles.titleText}>
            How was {firstName}?
          </ThemedText>
          <ThemedText variant="caption" style={styles.subText}>
            Tap to rate customer experience & feedback
          </ThemedText>
        </View>
      </View>

      <View style={styles.actionBtn}>
        <Icon icon={ChevronRight} size="md" color="primaryOn" />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  rateBannerCard: {
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: palette.amber,
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatarBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: palette.midnight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    color: palette.gold,
    letterSpacing: 0.5,
  },
  titleText: {
    fontSize: 15,
    color: palette.midnight,
  },
  subText: {
    fontSize: 11.5,
    color: palette.slate,
    marginTop: 1,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  completedCard: {
    backgroundColor: palette.frost,
    borderWidth: 1,
    borderColor: palette.sage,
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  completedIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';

interface StarRatingProps {
  rating: number;
  onSelectStar: (star: number) => void;
}

const WORDS: Record<number, { word: string; colorToken: 'danger' | 'warning' | 'primary' }> = {
  1: { word: 'Poor', colorToken: 'danger' },
  2: { word: 'Not great', colorToken: 'warning' },
  3: { word: 'Okay', colorToken: 'warning' },
  4: { word: 'Good', colorToken: 'primary' },
  5: { word: 'Excellent', colorToken: 'primary' },
};

export function StarRating({ rating, onSelectStar }: StarRatingProps) {
  const theme = useTheme();

  const activeWordInfo = WORDS[rating];

  return (
    <View style={styles.container}>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= rating;
          return (
            <TouchableOpacity
              key={star}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
              onPress={() => onSelectStar(star)}
              style={styles.starBtn}
            >
              <Icon
                icon={Star}
                size="xl"
                color={isFilled ? 'accent' : 'icon'}
                fill={isFilled ? theme.colors.accent : 'transparent'}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.wordWrap}>
        {activeWordInfo ? (
          <ThemedText
            variant="bodyStrong"
            style={{
              color: theme.colors[activeWordInfo.colorToken],
              fontSize: 15,
              textAlign: 'center',
            }}
          >
            {activeWordInfo.word}
          </ThemedText>
        ) : (
          <ThemedText variant="caption" style={{ color: theme.colors.textMuted, textAlign: 'center' }}>
            Tap a star to rate
          </ThemedText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 14,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  starBtn: {
    padding: 4,
  },
  wordWrap: {
    height: 24,
    justifyContent: 'center',
    marginTop: 10,
  },
});

import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';
import { GroceryTrackingPhase } from '../types';
import { useToast } from '@/components/ui/toast';

interface RatingCardProps {
  phase: GroceryTrackingPhase;
}

const RATING_LABELS = ['', 'Sorry to hear that', 'Could be better', 'OK', 'Great!', 'Perfect 😍'];

export function GroceryRatingCard({ phase }: RatingCardProps) {
  const theme = useTheme();
  const toast = useToast();
  const [rating, setRating] = useState(0);

  if (phase !== 'delivered') return null;

  return (
    <LinearGradient colors={[theme.colors.warningBorder, theme.colors.warning]} style={[styles.card, { shadowColor: theme.colors.warning }]}>
      <ThemedText style={[styles.title, { color: theme.colors.text }]}>How was your order?</ThemedText>
      
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable 
            key={star} 
            onPress={() => {
              setRating(star);
              toast.show(`${RATING_LABELS[star]} · Rating saved`, 'success');
            }} 
            hitSlop={10} 
            style={({ pressed }) => [pressed && { transform: [{ scale: 0.9 }] }]}
          >
            <Icon 
              icon={Star} 
              size={32} 
              color={star <= rating ? theme.colors.text : theme.colors.textOverlayMuted} 
              fill={star <= rating ? theme.colors.text : 'transparent'} 
              strokeWidth={1.5}
            />
          </Pressable>
        ))}
      </View>

      <ThemedText style={[styles.sub, { color: theme.colors.text }]}>
        Tap a star to rate · We'll ask follow-ups
      </ThemedText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  stars: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 8,
  },
  sub: {
    fontSize: 11,
  }
});

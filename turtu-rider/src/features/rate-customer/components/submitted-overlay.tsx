import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, ArrowRight } from '@/icons';

interface SubmittedOverlayProps {
  rating: number;
  onDone: () => void;
}

export function SubmittedOverlay({ rating, onDone }: SubmittedOverlayProps) {
  const theme = useTheme();

  const isLowRating = rating <= 2;
  const subText = isLowRating
    ? "Thanks for flagging this — we'll use it to improve future deliveries."
    : 'Your rating helps us match riders and customers for smoother deliveries.';

  return (
    <View style={StyleSheet.absoluteFillObject} zIndex={100}>
      <LinearGradient
        colors={[theme.palette.forest, theme.palette.midnight]}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.starsRow}>
            {Array.from({ length: rating || 5 }).map((_, idx) => (
              <Icon key={idx} icon={Star} size="lg" color="accent" fill={theme.palette.amber} />
            ))}
          </View>

          <ThemedText variant="h1" style={styles.title}>
            Thanks for the feedback!
          </ThemedText>

          <ThemedText variant="body" style={styles.subtitle}>
            {subText}
          </ThemedText>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onDone}
            style={[styles.doneBtn, { backgroundColor: theme.palette.amber }]}
          >
            <ThemedText variant="bodyStrong" style={{ color: theme.palette.midnight, fontSize: 15 }}>
              Back to Duty Home
            </ThemedText>
            <Icon icon={ArrowRight} size="md" color="secondaryOn" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 34,
  },
  content: {
    alignItems: 'center',
    maxWidth: 300,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 18,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  doneBtn: {
    height: 50,
    paddingHorizontal: 24,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});

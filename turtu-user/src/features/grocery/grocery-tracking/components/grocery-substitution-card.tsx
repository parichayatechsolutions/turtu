import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, PackageOpen, Clock, ArrowRight, Check } from '@/icons';
import { TrackingSubstitute } from '../types';

interface SubstitutionCardProps {
  substitute: TrackingSubstitute;
  onAccept: () => void;
  onDecline: () => void;
}

export function GrocerySubstitutionCard({ substitute, onAccept, onDecline }: SubstitutionCardProps) {
  const theme = useTheme();
  const [timeLeft, setTimeLeft] = useState(900); // 15 mins = 900 secs

  useEffect(() => {
    if (timeLeft <= 0) {
      onDecline(); // auto decline
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onDecline]);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  const savings = Math.abs(substitute.priceDiff) / 100;
  const isRefund = substitute.priceDiff < 0;

  return (
    <LinearGradient colors={[theme.colors.warningSurface, theme.colors.warningBorder]} style={[styles.card, { borderColor: theme.colors.warning, shadowColor: theme.colors.warning }]}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.text }]}>
          <Icon icon={PackageOpen} size={20} color={theme.colors.surface} />
        </View>
        <View style={styles.titleWrap}>
          <ThemedText style={[styles.title, { color: theme.colors.text }]}>An item is out of stock</ThemedText>
          <ThemedText style={[styles.sub, { color: theme.colors.text }]}>
            We found a great alternative. Accept or decline within <ThemedText style={{ fontWeight: '700', color: theme.colors.text }}>{mm}:{ss}</ThemedText>
          </ThemedText>
        </View>
        <View style={[styles.timer, { backgroundColor: theme.colors.mapInkOverlay }]}>
          <Icon icon={Clock} size={11} color={theme.colors.text} />
          <ThemedText style={[styles.timerText, { color: theme.colors.text }]}>15 MIN</ThemedText>
        </View>
      </View>

      <View style={[styles.compare, { backgroundColor: theme.colors.surface }]}>
        <View style={[styles.compareSide, { backgroundColor: theme.colors.dangerSurface }]}>
          <View style={[styles.compareImg, { backgroundColor: theme.colors.warningSurface }]}>
            <ThemedText style={{ fontSize: 22 }}>🧈</ThemedText>
          </View>
          <View style={styles.compareText}>
            <ThemedText style={[styles.compareLabel, { color: theme.colors.danger }]}>UNAVAILABLE</ThemedText>
            <ThemedText style={[styles.compareName, { color: theme.colors.text }]} numberOfLines={1}>{substitute.originalItem}</ThemedText>
            <ThemedText style={[styles.comparePrice, { textDecorationLine: 'line-through', color: theme.colors.danger }]}>
              ₹{substitute.originalPrice / 100} · {substitute.originalWeight}
            </ThemedText>
          </View>
        </View>
        
        <Icon icon={ArrowRight} size={14} color={theme.colors.text} style={{ alignSelf: 'center', flexShrink: 0 }} />

        <View style={[styles.compareSide, { backgroundColor: theme.colors.successSurface }]}>
          <View style={[styles.compareImg, { backgroundColor: theme.colors.warningSurface }]}>
            <ThemedText style={{ fontSize: 22 }}>🧈</ThemedText>
          </View>
          <View style={styles.compareText}>
            <ThemedText style={[styles.compareLabel, { color: theme.colors.success }]}>SUGGESTED</ThemedText>
            <ThemedText style={[styles.compareName, { color: theme.colors.text }]} numberOfLines={1}>
              {substitute.suggestedItem} {isRefund && <ThemedText style={[styles.savingsTag, { backgroundColor: theme.colors.success }]}>–₹{savings}</ThemedText>}
            </ThemedText>
            <ThemedText style={[styles.comparePrice, { color: theme.colors.success }]}>
              ₹{substitute.suggestedPrice / 100} · {substitute.suggestedWeight}
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable onPress={onDecline} style={({pressed}) => [styles.btn, styles.btnDecline, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, pressed && { transform: [{ scale: 0.97 }] }]}>
          <ThemedText style={[styles.btnDeclineText, { color: theme.colors.text }]}>Decline</ThemedText>
        </Pressable>
        <Pressable onPress={onAccept} style={({pressed}) => [styles.btn, styles.btnAccept, { backgroundColor: theme.colors.primary, shadowColor: theme.colors.primary }, pressed && { transform: [{ scale: 0.97 }] }]}>
          <ThemedText style={[styles.btnAcceptText, { color: theme.colors.primaryOn }]}>Accept Substitute</ThemedText>
          <Icon icon={Check} size={14} color={theme.colors.primaryOn} />
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderWidth: 2,
    borderRadius: 16,
    padding: 14,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontFamily: 'Fraunces',
    fontSize: 17,
    fontWeight: '500',
    marginBottom: 2,
  },
  sub: {
    fontSize: 11,
    opacity: 0.75,
    lineHeight: 15,
  },
  timer: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timerText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  compare: {
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 6,
  },
  compareSide: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    borderRadius: 10,
  },
  compareImg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareText: {
    flex: 1,
  },
  compareLabel: {
    fontSize: 9,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 1,
  },
  compareName: {
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  comparePrice: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 1,
  },
  savingsTag: {
    fontSize: 9,
    fontWeight: '700',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3,
    overflow: 'hidden',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  btnDecline: {
    borderWidth: 1.5,
  },
  btnDeclineText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  btnAccept: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  btnAcceptText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  }
});

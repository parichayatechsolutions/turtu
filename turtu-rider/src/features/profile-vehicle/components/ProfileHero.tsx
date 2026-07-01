import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, ChevronLeft, Star } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';

type Props = {
  initials: string;
  name: string;
  rating: number;
  partnerLevel: 'gold' | 'silver' | 'bronze';
  onBack: () => void;
};

export const ProfileHero = ({ initials, name, rating, partnerLevel, onBack }: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.heroContainer, { paddingTop: Math.max(insets.top, 16) + 12 }]}>
      <View style={styles.glowOrb} pointerEvents="none" />
      
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Icon icon={ChevronLeft} size={20} color="white" />
      </TouchableOpacity>

      <View style={styles.profileIdRow}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarText}>{initials}</ThemedText>
        </View>
        <View>
          <ThemedText style={styles.nameText}>{name}</ThemedText>
          <View style={styles.metaRow}>
            <View style={[styles.pill, styles.goldPill]}>
              <ThemedText style={styles.goldPillText}>
                {partnerLevel.charAt(0).toUpperCase() + partnerLevel.slice(1)} partner
              </ThemedText>
            </View>
            <View style={[styles.pill, styles.ratingPill]}>
              <Icon icon={Star} size={11} color="white" fill="white" />
              <ThemedText style={styles.ratingText}>{rating.toFixed(1)}</ThemedText>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    backgroundColor: palette.deepForest,
    paddingHorizontal: 18,
    paddingBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  glowOrb: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 150,
    height: 150,
    backgroundColor: 'rgba(0,141,103,0.4)',
    borderRadius: 75,
    opacity: 0.8,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  profileIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 16,
    zIndex: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: palette.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 24,
    color: palette.midnight,
    includeFontPadding: false,
    textAlignVertical: 'center',
    lineHeight: 30,
  },
  nameText: {
    fontFamily: 'Fraunces_500Medium',
    fontSize: 21,
    color: 'white',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  pill: {
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  goldPill: {
    backgroundColor: 'rgba(255,192,31,0.2)',
  },
  goldPillText: {
    fontSize: 10.5,
    fontFamily: 'DMSans_700Bold',
    color: palette.amber,
  },
  ratingPill: {
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  ratingText: {
    fontSize: 10.5,
    fontFamily: 'DMSans_700Bold',
    color: 'white',
  },
});

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { useAppSelector } from '@/store/hooks';
import type { Restaurant } from '@/features/restaurants/types';

export function OfflineRestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const status = useAppSelector(state => state.offlineConnection.status);
  const isDataSaverEnabled = useAppSelector(state => state.offlineConnection.isDataSaverEnabled);
  const theme = useTheme();

  const isCached = status === 'lost' || status === 'queue' || status === 'reconnecting';
  const isTextFirst = status === 'weak' || isDataSaverEnabled;
  const isWeak = status === 'weak';

  const skelAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isWeak) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(skelAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
          Animated.timing(skelAnim, { toValue: 0, duration: 0, useNativeDriver: false }),
        ])
      ).start();
    } else {
      skelAnim.stopAnimation();
    }
  }, [isWeak, skelAnim]);

  const avatarText = restaurant.name.charAt(0).toUpperCase();

  const avatarColors = [
    theme.palette.forest,
    theme.palette.pine,
    theme.palette.midnight,
    theme.palette.steel,
    theme.palette.slate,
    theme.palette.deepForest
  ];
  const charCode = restaurant.name.charCodeAt(0) || 0;
  const avatarColor = avatarColors[charCode % avatarColors.length];

  const skelBg = skelAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [theme.palette.mist, theme.palette.paper, theme.palette.mist]
  });

  return (
    <View style={[
      styles.card, 
      { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight },
      isCached && [styles.cardCached, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]
    ]}>
      {isWeak && Math.random() > 0.8 ? (
        <>
          <Animated.View style={[styles.thumbSkel, { backgroundColor: skelBg }]} />
          <View style={{ flex: 1, paddingTop: 4 }}>
            <Animated.View style={[styles.skelLine, { height: 16, width: '80%', backgroundColor: skelBg }]} />
            <Animated.View style={[styles.skelLine, { width: '60%', backgroundColor: skelBg }]} />
            <Animated.View style={[styles.skelLine, { width: '30%', backgroundColor: skelBg }]} />
          </View>
        </>
      ) : (
        <>
          <View style={[
            styles.thumb, 
            isTextFirst && isDataSaverEnabled && styles.thumbBlur,
            { backgroundColor: avatarColor }
          ]}>
            <ThemedText style={styles.thumbText}>
              {avatarText}
            </ThemedText>
          </View>

          <View style={styles.info}>
            <ThemedText style={[styles.name, { color: theme.colors.text }]}>{restaurant.name}</ThemedText>
            <ThemedText style={[styles.meta, { color: theme.colors.textSecondary }]}>
              <ThemedText style={{fontWeight: '700', color: theme.colors.text}}>{restaurant.cuisine} · ₹{restaurant.costForTwo}</ThemedText> for two · {restaurant.time} min
            </ThemedText>
            
            <View style={styles.tagRow}>
              {restaurant.isVeg && (
                <View style={[styles.tag, { backgroundColor: theme.colors.successSurface }]}>
                  <ThemedText style={[styles.tagText, { color: theme.palette.pine }]}>PURE VEG OPT</ThemedText>
                </View>
              )}
              <View style={[styles.tag, { backgroundColor: theme.colors.warningSurface }]}>
                <ThemedText style={[styles.tagText, { color: theme.palette.gold }]}>{restaurant.rating} ★</ThemedText>
              </View>
              
              {isCached && (
                <View style={[styles.tag, { backgroundColor: theme.colors.dangerSurface }]}>
                  <ThemedText style={[styles.tagText, { color: theme.colors.danger }]}>CACHED · 2 MIN OLD</ThemedText>
                </View>
              )}
              
              {isDataSaverEnabled && (
                <View style={[styles.tag, { backgroundColor: theme.colors.warningSurface }]}>
                  <ThemedText style={[styles.tagText, { color: theme.palette.gold }]}>LITE · NO IMG</ThemedText>
                </View>
              )}
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1,
  },
  cardCached: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  thumb: {
    width: 70, height: 70,
    borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  thumbBlur: {
    opacity: 0.6,
  },
  thumbText: {
    fontFamily: 'Fraunces_600SemiBold', 
    fontSize: 28, 
    color: 'white',
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 34,
  },
  thumbSkel: {
    width: 70, height: 70, borderRadius: 12
  },
  skelLine: {
    height: 12, borderRadius: 4, marginBottom: 6
  },
  info: {
    flex: 1
  },
  name: {
    fontFamily: 'Fraunces_500Medium', fontSize: 15, letterSpacing: -0.1, marginBottom: 4
  },
  meta: {
    fontSize: 11, lineHeight: 15, marginBottom: 4
  },
  tagRow: {
    flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap'
  },
  tag: {
    paddingVertical: 1, paddingHorizontal: 6, borderRadius: 4
  },
  tagText: {
    fontSize: 9.5, fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase'
  }
});

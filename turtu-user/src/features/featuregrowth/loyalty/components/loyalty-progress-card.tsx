import { StyleSheet, View, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';
import { ThemedText } from '@/components/themed/themed-text';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, fontFamilies } from '@/theme';

interface LoyaltyProgressCardProps {
  theme: any;
  totalOrders: number;
  currentTier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export function LoyaltyProgressCard({ theme, totalOrders, currentTier }: LoyaltyProgressCardProps) {
  // Pulse animation for current active stop dot
  const pulseScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.15,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseScale]);

  // Determine dynamic line width fill percent
  let progressFillPercent = 0;
  if (totalOrders < 10) {
    progressFillPercent = (totalOrders / 10) * 33.3;
  } else if (totalOrders < 25) {
    progressFillPercent = 33.3 + ((totalOrders - 10) / 15) * 33.3;
  } else if (totalOrders < 75) {
    progressFillPercent = 66.7 + ((totalOrders - 25) / 50) * 33.3;
  } else {
    progressFillPercent = 100;
  }

  const stops = [
    { key: 'bronze', label: 'Bronze', req: '0+', emoji: '🥉' },
    { key: 'silver', label: 'Silver', req: '10+', emoji: '🥈' },
    { key: 'gold', label: 'Gold', req: '25+', emoji: '🥇' },
    { key: 'platinum', label: 'Platinum', req: '75+', emoji: '💎' },
  ];

  const getStopStatus = (stopKey: string) => {
    if (stopKey === currentTier) return 'current';
    const orderMap: Record<string, number> = { bronze: 0, silver: 10, gold: 25, platinum: 75 };
    const stopOrders = orderMap[stopKey];
    if (totalOrders >= stopOrders) {
      return stopKey === 'silver' ? 'silver-done' : 'done';
    }
    return 'locked';
  };

  const ordersToPlatinum = Math.max(0, 75 - totalOrders);

  return (
    <View style={styles.card}>
      <View style={styles.headlineRow}>
        <ThemedText style={styles.headline}>
          {currentTier === 'platinum' ? (
            <ThemedText style={{ color: palette.forest, fontWeight: '500' }}>
              Platinum status achieved! 🎉
            </ThemedText>
          ) : (
            <>
              <ThemedText style={{ fontStyle: 'italic', fontWeight: '700', color: palette.gold }}>
                {ordersToPlatinum} orders
              </ThemedText>{' '}
              to Platinum
            </>
          )}
        </ThemedText>
        {currentTier !== 'platinum' && (
          <ThemedText style={styles.etaText}>
            <ThemedText style={{ fontWeight: '700', color: palette.gold }}>
              ~3 MO
            </ThemedText>{' '}
            AT YOUR PACE
          </ThemedText>
        )}
      </View>

      <View style={styles.tierLadder}>
        {/* Track Line Background */}
        <View style={styles.tierTrack} />
        
        {/* Track Line Fill */}
        <View style={[styles.tierTrackFillContainer, { width: `${progressFillPercent}%` }]}>
          <LinearGradient
            colors={['#A86E3C', '#617482', palette.gold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ width: '100%', height: '100%' }}
          />
        </View>

        {/* Stops */}
        <View style={styles.tierStops}>
          {stops.map((stop) => {
            const status = getStopStatus(stop.key);
            const isCurrent = status === 'current';
            const isDone = status === 'done' || status === 'silver-done';

            return (
              <View key={stop.key} style={styles.tierStop}>
                {isCurrent ? (
                  <Animated.View
                    style={[
                      styles.tierStopDot,
                      styles.tierStopDotCurrent,
                      { transform: [{ scale: pulseScale }] },
                    ]}
                  >
                    <ThemedText style={styles.tierStopEmoji}>{stop.emoji}</ThemedText>
                  </Animated.View>
                ) : (
                  <View
                    style={[
                      styles.tierStopDot,
                      status === 'done' && styles.tierStopDotDone,
                      status === 'silver-done' && styles.tierStopDotSilverDone,
                    ]}
                  >
                    <ThemedText style={[styles.tierStopEmoji, (isDone || isCurrent) && { color: palette.white }]}>
                      {stop.emoji}
                    </ThemedText>
                  </View>
                )}
                
                <ThemedText
                  style={[
                    styles.tierStopLabel,
                    (isDone || isCurrent) && { color: palette.midnight },
                    isCurrent && { color: palette.gold },
                  ]}
                >
                  {stop.label}
                </ThemedText>
                
                <ThemedText style={styles.tierStopOrders}>
                  {stop.req}
                </ThemedText>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 20, // overlaps hero
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: palette.white,
    padding: 16,
    elevation: 3,
    shadowColor: 'rgba(0,29,47,0.1)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    zIndex: 10,
  },
  headlineRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headline: {
    fontFamily: fontFamilies.display,
    fontSize: 16,
    color: palette.midnight,
    letterSpacing: -0.01,
  },
  etaText: {
    fontFamily: fontFamilies.body,
    fontSize: 9.5,
    color: palette.slate,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  tierLadder: {
    position: 'relative',
    paddingHorizontal: 4,
    paddingBottom: 4,
  },
  tierTrack: {
    position: 'absolute',
    top: 11,
    left: 16,
    right: 16,
    height: 4,
    backgroundColor: palette.mist,
    borderRadius: 100,
  },
  tierTrackFillContainer: {
    position: 'absolute',
    top: 11,
    left: 16,
    height: 4,
    borderRadius: 100,
    overflow: 'hidden',
  },
  tierStops: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  tierStop: {
    alignItems: 'center',
    flex: 1,
  },
  tierStopDot: {
    width: 24,
    height: 24,
    backgroundColor: palette.white,
    borderWidth: 3,
    borderColor: palette.mist,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierStopDotDone: {
    backgroundColor: '#A86E3C',
    borderColor: '#A86E3C',
  },
  tierStopDotSilverDone: {
    backgroundColor: '#617482',
    borderColor: '#617482',
  },
  tierStopDotCurrent: {
    backgroundColor: palette.gold,
    borderColor: palette.gold,
    shadowColor: palette.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  tierStopEmoji: {
    fontSize: 11,
  },
  tierStopLabel: {
    fontFamily: fontFamilies.body,
    fontSize: 10,
    fontWeight: '700',
    color: palette.slate,
    marginTop: 5,
    letterSpacing: 0.04,
    textTransform: 'uppercase',
  },
  tierStopOrders: {
    fontFamily: fontFamilies.body, // Swapped JetBrains Mono for brand body font
    fontSize: 9,
    color: palette.slate,
    fontWeight: '600',
    marginTop: 1,
  },
});

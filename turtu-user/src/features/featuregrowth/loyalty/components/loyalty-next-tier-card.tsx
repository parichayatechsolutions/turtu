import { StyleSheet, View, Pressable } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, fontFamilies } from '@/theme';

interface LoyaltyNextTierCardProps {
  theme: any;
  totalOrders: number;
  currentTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  nextTierProgressPercent: number;
  ordersToNextTier: number;
  onPress: () => void;
}

export function LoyaltyNextTierCard({
  theme,
  totalOrders,
  currentTier,
  nextTierProgressPercent,
  ordersToNextTier,
  onPress,
}: LoyaltyNextTierCardProps) {
  const isPlatinum = currentTier === 'platinum';

  // Completed segment orders calculation
  const completedSegmentOrders = Math.max(0, totalOrders - 25);

  return (
    <View style={styles.container}>
      <Row style={styles.sectionTitleRow}>
        <ThemedText style={styles.sectionTitle}>
          COMING UP
        </ThemedText>
      </Row>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.pressableContainer,
          pressed && { transform: [{ scale: 0.98 }] },
        ]}
      >
        <LinearGradient
          colors={[palette.midnight, '#002B47']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          {/* Background blurred glows */}
          <View style={styles.glowTopLeft} />
          <View style={styles.glowBottomRight} />

          <Row align="center" gap="md" style={styles.ntcRow}>
            {/* Diamond Medal */}
            <View style={styles.medalCircleWrap}>
              <View style={styles.medalCircleInner}>
                <ThemedText style={styles.medalEmoji}>💎</ThemedText>
              </View>
            </View>

            {/* Info */}
            <Stack gap="xs" style={{ flex: 1, zIndex: 2 }}>
              <View style={styles.badge}>
                <ThemedText style={styles.badgeText}>
                  PLATINUM
                </ThemedText>
              </View>
              <ThemedText style={styles.title}>
                {isPlatinum ? (
                  'You are a Platinum Member!'
                ) : (
                  <ThemedText style={{ color: palette.white, fontSize: 16, fontWeight: '600' }}>
                    Unlock <ThemedText style={{ color: palette.amber, fontStyle: 'italic', fontWeight: '700' }}>2× coins</ThemedText> + concierge
                  </ThemedText>
                )}
              </ThemedText>
              <ThemedText style={styles.subTitle}>
                {isPlatinum ? 'All exclusive perks unlocked' : '5 exclusive perks await'}
              </ThemedText>
            </Stack>

            <View style={{ zIndex: 2 }}>
              <Icon icon={ChevronRight} size="sm" color={palette.mist} strokeWidth={2.5} />
            </View>
          </Row>

          {!isPlatinum && (
            <View style={styles.progressSection}>
              <View style={styles.progressBarBg}>
                <LinearGradient
                  colors={[palette.mist, palette.white]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBarFill, { width: `${nextTierProgressPercent}%` }]}
                />
              </View>
              <ThemedText style={styles.progressText}>
                {completedSegmentOrders} OF 50 ORDERS · {ordersToNextTier} TO GO
              </ThemedText>
            </View>
          )}
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitleRow: {
    marginHorizontal: 4,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: fontFamilies.body,
    fontSize: 10.5,
    color: palette.slate,
    letterSpacing: 0.08 * 10.5,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  pressableContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  card: {
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  glowTopLeft: {
    position: 'absolute',
    top: -20,
    left: -20,
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 50,
  },
  glowBottomRight: {
    position: 'absolute',
    bottom: -30,
    right: -30,
    width: 120,
    height: 120,
    backgroundColor: 'rgba(222,152,13,0.12)', // gold tint
    borderRadius: 60,
  },
  ntcRow: {
    width: '100%',
    zIndex: 2,
    position: 'relative',
  },
  medalCircleWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: palette.midnight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.1)',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  medalCircleInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  medalEmoji: {
    fontSize: 26,
  },
  badge: {
    backgroundColor: palette.white,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 6,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  badgeText: {
    fontFamily: fontFamilies.body,
    fontSize: 9,
    fontWeight: '800',
    color: palette.midnight,
    letterSpacing: 0.5,
  },
  title: {
    fontFamily: fontFamilies.display,
    color: palette.white,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  subTitle: {
    fontFamily: fontFamilies.body,
    fontSize: 11,
    color: palette.mist,
  },
  progressSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    zIndex: 2,
    position: 'relative',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 100,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 100,
  },
  progressText: {
    fontFamily: fontFamilies.body, // Swapped JetBrains Mono for brand body font
    fontSize: 9.5,
    color: palette.mist,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginTop: 5,
  },
});

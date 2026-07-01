import { StyleSheet, View, Pressable } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, fontFamilies } from '@/theme';

interface LoyaltyPlusBannerProps {
  theme: any;
  isPlusSubscriber: boolean;
  plusTrialUsed: boolean;
  onPress: () => void;
  onCtaPress: () => void;
}

export function LoyaltyPlusBanner({
  theme,
  isPlusSubscriber,
  plusTrialUsed,
  onPress,
  onCtaPress, // Keeping prop for backwards compatibility but we are clicking the whole card now
}: LoyaltyPlusBannerProps) {
  if (isPlusSubscriber) {
    return null; // For simplicity, we hide the banner if already subscribed, or render a manage subscription card instead.
  }

  return (
    <View style={styles.container}>
      <Row style={styles.sectionTitleRow}>
        <ThemedText style={styles.sectionTitle}>
          OR SKIP THE WAIT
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
          colors={['#6E5BC5', '#4A3B95']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          {/* Background blurred glows */}
          <View style={styles.glowTopRight} />
          <View style={styles.glowBottomLeft} />

          <Row align="center" gap="md" style={styles.plusRow}>
            <View style={styles.plusIcon}>
              <ThemedText style={styles.plusIconText}>+</ThemedText>
            </View>

            <Stack gap="none" style={styles.plusInfo}>
              <View style={styles.plusTag}>
                <ThemedText style={styles.plusTagText}>
                  SUBSCRIPTION
                </ThemedText>
              </View>
              <ThemedText style={styles.plusTitle}>
                LocalBites <ThemedText style={{ color: palette.amber, fontStyle: 'italic', fontWeight: '700' }}>Plus</ThemedText>
              </ThemedText>
              <ThemedText style={styles.plusSubtitle}>
                Get all <ThemedText style={{ fontWeight: '700', color: palette.white }}>Platinum perks</ThemedText> instantly · ₹99/month
              </ThemedText>
            </Stack>

            <View style={styles.tryFreeBtn}>
              <ThemedText style={styles.tryFreeText}>TRY FREE</ThemedText>
            </View>
          </Row>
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
    shadowColor: '#6E5BC5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
  },
  card: {
    padding: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  glowTopRight: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 140,
    height: 140,
    backgroundColor: 'rgba(255,192,31,0.22)',
    borderRadius: 70,
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -40,
    left: -20,
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 50,
  },
  plusRow: {
    zIndex: 2,
    position: 'relative',
  },
  plusIcon: {
    width: 50,
    height: 50,
    backgroundColor: palette.amber, // amber
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: palette.amber,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
  },
  plusIconText: {
    fontFamily: fontFamilies.display,
    color: palette.midnight,
    fontSize: 28,
    fontWeight: '700',
  },
  plusInfo: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
  },
  plusTag: {
    backgroundColor: palette.amber,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginBottom: 3,
  },
  plusTagText: {
    fontFamily: fontFamilies.body,
    fontSize: 9,
    fontWeight: '700',
    color: palette.midnight,
    letterSpacing: 0.06 * 9,
  },
  plusTitle: {
    fontFamily: fontFamilies.display,
    fontSize: 18,
    fontWeight: '600',
    color: palette.white,
    letterSpacing: -0.01,
    lineHeight: 22,
    marginBottom: 2,
  },
  plusSubtitle: {
    fontFamily: fontFamilies.body,
    fontSize: 10.5,
    color: palette.mist,
    lineHeight: 14,
  },
  tryFreeBtn: {
    backgroundColor: palette.amber, // var(--amber)
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    elevation: 3,
    shadowColor: palette.amber,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  tryFreeText: {
    fontFamily: fontFamilies.body,
    fontSize: 9.5,
    fontWeight: '800',
    color: palette.midnight,
    letterSpacing: 0.5,
  },
});

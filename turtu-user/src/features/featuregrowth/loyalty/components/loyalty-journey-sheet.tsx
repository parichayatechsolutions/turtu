import { Modal, StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { palette } from '@/theme';
import type { LoyaltyJourneyStep } from '../types';

interface LoyaltyJourneySheetProps {
  theme: any;
  visible: boolean;
  journeySteps: LoyaltyJourneyStep[];
  onClose: () => void;
}

export function LoyaltyJourneySheet({
  theme,
  visible,
  journeySteps,
  onClose,
}: LoyaltyJourneySheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          
          <ScrollView contentContainerStyle={styles.content}>
            <Row justify="space-between" align="flex-start" style={styles.header}>
              <Stack gap="none">
                <ThemedText variant="h2" style={styles.title}>
                  Your tier journey
                </ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.sub}>
                  3 tiers conquered · <ThemedText variant="bodySmallStrong" style={{ color: '#EAA91A' }}>16 months</ThemedText> in
                </ThemedText>
              </Stack>
              <Pressable onPress={onClose} style={styles.closeBtn}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </Row>

            <View style={styles.timelineContainer}>
              {/* Vertical line */}
              <View style={styles.verticalLineWrap}>
                <LinearGradient
                  colors={['#A87E5E', '#A0B1C0', palette.gold, palette.paper]}
                  locations={[0.1, 0.45, 0.75, 1]}
                  style={styles.verticalLineFill}
                />
              </View>

              {/* Bronze */}
              <View style={styles.stepBlock}>
                <View style={[styles.dotWrap, { backgroundColor: '#A87E5E' }]}>
                  <ThemedText style={styles.dotEmoji}>🥉</ThemedText>
                </View>
                <ThemedText variant="h3" style={styles.stepTitle}>Bronze · joined</ThemedText>
                <ThemedText variant="microStrong" style={styles.stepDate}>14 JAN 2024 · ORDER #1</ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.stepDesc}>First order · Meghana Foods Biryani · welcome bonus 100 coins</ThemedText>
              </View>

              {/* Silver */}
              <View style={styles.stepBlock}>
                <View style={[styles.dotWrap, { backgroundColor: '#A0B1C0' }]}>
                  <ThemedText style={styles.dotEmoji}>🥈</ThemedText>
                </View>
                <ThemedText variant="h3" style={styles.stepTitle}>Silver · 5 months later</ThemedText>
                <ThemedText variant="microStrong" style={styles.stepDate}>22 JUN 2024 · ORDER #10</ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.stepDesc}>Free delivery on ₹399+ unlocked · 1.25× coins boost · saved ₹148 across Silver months</ThemedText>
              </View>

              {/* Gold */}
              <View style={styles.stepBlock}>
                <View style={styles.goldGlowOuter} />
                <View style={[styles.dotWrap, { backgroundColor: '#F5B01B' }]}>
                  <ThemedText style={styles.dotEmoji}>🥇</ThemedText>
                </View>
                <ThemedText variant="h3" style={[styles.stepTitle, { color: '#F5B01B' }]}>Gold · current</ThemedText>
                <ThemedText variant="microStrong" style={styles.stepDate}>04 DEC 2024 · ORDER #25</ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.stepDesc}>Free delivery on ₹299+ · 1.5× coins · early access · dedicated chat agent · saved ₹342 lifetime</ThemedText>
              </View>

              {/* Platinum */}
              <View style={[styles.stepBlock, { paddingBottom: 0 }]}>
                <View style={[styles.dotWrap, styles.dotProjectedBorder]}>
                  <ThemedText style={[styles.dotEmoji, { opacity: 0.8 }]}>💎</ThemedText>
                </View>
                <ThemedText variant="h3" style={[styles.stepTitle, { color: '#9AAAB8' }]}>Platinum · ~3 months away</ThemedText>
                <ThemedText variant="microStrong" style={styles.stepDate}>PROJECTED · ORDER #75</ThemedText>
                <ThemedText variant="bodySmall" style={[styles.stepDesc, { color: '#9AAAB8' }]}>Order at your current pace (≈10/month) for ~3 months to unlock</ThemedText>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: palette.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '88%',
    elevation: 20,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: palette.mist,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    letterSpacing: -0.01,
  },
  sub: {
    marginTop: 4,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: palette.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineContainer: {
    position: 'relative',
    paddingLeft: 34,
  },
  verticalLineWrap: {
    position: 'absolute',
    left: 13,
    top: 14,
    bottom: 14,
    width: 2,
    borderRadius: 1,
    overflow: 'hidden',
  },
  verticalLineFill: {
    width: '100%',
    height: '100%',
  },
  stepBlock: {
    position: 'relative',
    paddingBottom: 24,
  },
  dotWrap: {
    position: 'absolute',
    left: -33,
    top: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2.5,
    borderColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  dotProjectedBorder: {
    backgroundColor: palette.white,
    borderWidth: 2,
    borderColor: palette.mist,
    borderStyle: 'dashed',
    elevation: 0,
    shadowOpacity: 0,
  },
  goldGlowOuter: {
    position: 'absolute',
    left: -37,
    top: -4,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FEF3C7', // Very light gold
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -1,
  },
  dotEmoji: {
    fontSize: 12,
  },
  stepTitle: {
    letterSpacing: -0.01,
  },
  stepDate: {
    color: '#7B8D9C',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  stepDesc: {
    marginTop: 6,
    lineHeight: 18,
  },
});

import { Modal, StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Check } from '@/icons';
import { palette } from '@/theme';

interface LoyaltyPlusSheetProps {
  theme: any;
  visible: boolean;
  plusTrialUsed: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LoyaltyPlusSheet({
  theme,
  visible,
  plusTrialUsed,
  onClose,
  onConfirm,
}: LoyaltyPlusSheetProps) {
  const features = [
    {
      icon: '⚡',
      title: '2× LocalCoins on every order',
      desc: 'From day 1 · regardless of tier',
    },
    {
      icon: '🚀',
      title: 'Unlimited free delivery',
      desc: 'All orders · all verticals · no minimum',
    },
    {
      icon: '💎',
      title: '5% off every order, every time',
      desc: 'Auto-applied at checkout · stacks with offers',
    },
    {
      icon: '🎂',
      title: '₹500 birthday voucher',
      desc: 'Auto-credited to wallet on your birthday',
    },
    {
      icon: '👑',
      title: 'White-glove support',
      desc: 'Dedicated 24/7 concierge phone line',
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            
            {/* Header */}
            <Row justify="space-between" align="flex-start" style={styles.topHeader}>
              <View>
                <ThemedText variant="h1">LocalBites Plus</ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.mainSubtitle}>
                  Skip the climb · all Platinum perks <ThemedText variant="bodySmallStrong" style={{ color: '#EAA91A' }}>now</ThemedText>
                </ThemedText>
              </View>
              <Pressable style={styles.closeBtn} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </Row>

            {/* Pricing Hero Box */}
            <View style={styles.pricingCard}>
              <Row align="baseline" justify="center" style={styles.priceRow}>
                <ThemedText style={styles.priceNum}>₹99</ThemedText>
                <ThemedText variant="h3" color="textSecondary" style={styles.pricePeriod}> / month</ThemedText>
              </Row>
              <ThemedText variant="bodySmallStrong" color="textSecondary" style={styles.pricingSubtitle}>
                Cancel anytime · No commitment
              </ThemedText>
              
              {!plusTrialUsed && (
                <View style={styles.trialPillWrap}>
                  <View style={styles.trialPill}>
                    <ThemedText variant="microLg" style={styles.trialPillText}>
                      ✨ FIRST 30 DAYS FREE
                    </ThemedText>
                  </View>
                </View>
              )}
            </View>

            {/* Features Box */}
            <View style={styles.featuresCard}>
              <Stack gap="none" style={styles.featureList}>
                {features.map((feat, index) => {
                  const isLast = index === features.length - 1;
                  return (
                    <View
                      key={index}
                      style={[
                        styles.featureRow,
                        !isLast && styles.featureRowBorder,
                      ]}
                    >
                      <Row align="center" gap="md" style={{ width: '100%' }}>
                        <View style={styles.iconBox}>
                          <ThemedText style={styles.iconEmoji}>{feat.icon}</ThemedText>
                        </View>
                        <Stack gap="none" style={{ flex: 1 }}>
                          <ThemedText variant="smallStrong" style={styles.featureTitle}>
                            {feat.title}
                          </ThemedText>
                          <ThemedText variant="bodySmall" color="textSecondary">
                            {feat.desc}
                          </ThemedText>
                        </Stack>
                      </Row>
                    </View>
                  );
                })}
              </Stack>
            </View>

            {/* Footer Disclaimer */}
            <ThemedText variant="bodySmall" color="textSecondary" style={styles.disclaimer}>
              Average <ThemedText variant="bodySmallStrong" color="text">₹342 saved/year</ThemedText> for users who order 4+ times monthly. Cancel anytime in <ThemedText variant="bodySmallStrong" color="text">Account → Subscriptions</ThemedText>.
            </ThemedText>

            {/* Actions */}
            <Row gap="sm" style={styles.actions}>
              <Pressable style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
                <ThemedText variant="labelStrong">MAYBE LATER</ThemedText>
              </Pressable>
              
              <Pressable style={[styles.btn, styles.confirmBtn]} onPress={onConfirm}>
                <Row align="center" gap="xs">
                  <Icon icon={Check} size="xs" color="textOnDark" />
                  <ThemedText variant="labelStrong" color="textOnDark">
                    {plusTrialUsed ? 'JOIN PLUS' : 'START FREE TRIAL'}
                  </ThemedText>
                </Row>
              </Pressable>
            </Row>

          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 29, 47, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: palette.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '92%',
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  topHeader: {
    marginBottom: 20,
    marginTop: 10,
  },
  mainSubtitle: {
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
  pricingCard: {
    backgroundColor: '#F5F6F8', // Light grey box
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  priceRow: {
    marginBottom: 6,
  },
  priceNum: {
    // using h1 as base but overriding size for massive look
    fontSize: 36,
    fontWeight: '600',
    letterSpacing: -1,
  },
  pricePeriod: {
    marginBottom: 2,
  },
  pricingSubtitle: {
    marginBottom: 12,
  },
  trialPillWrap: {
    alignItems: 'center',
  },
  trialPill: {
    backgroundColor: '#E6F4EA', // Light green
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  trialPillText: {
    fontWeight: '700',
    color: '#16A34A', // Dark green text
    letterSpacing: 0.5,
  },
  featuresCard: {
    backgroundColor: '#F5F6F8', // Light grey box
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  featureList: {
    width: '100%',
  },
  featureRow: {
    width: '100%',
    paddingVertical: 12,
  },
  featureRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#E1E4EC', // Very light grey border
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#5C55A5', // Purple matching the theme in the image
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  iconEmoji: {
    fontSize: 20,
  },
  featureTitle: {
    marginBottom: 2,
  },
  disclaimer: {
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  actions: {
    width: '100%',
  },
  btn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  confirmBtn: {
    flex: 1.6,
    backgroundColor: '#5C55A5', // Match the plus purple
    elevation: 3,
    shadowColor: 'rgba(92,85,165,0.30)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },
});

import { Modal, StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, ShoppingCart } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { palette } from '@/theme';

interface LoyaltyNextTierSheetProps {
  theme: any;
  visible: boolean;
  totalOrders: number;
  ordersToNextTier: number;
  onClose: () => void;
  onOrderPress: () => void;
}

export function LoyaltyNextTierSheet({
  theme,
  visible,
  totalOrders,
  ordersToNextTier,
  onClose,
  onOrderPress,
}: LoyaltyNextTierSheetProps) {
  const isPlatinumUnlocked = totalOrders >= 75;

  const platinumPerks = [
    {
      icon: '⚡',
      title: '2× LocalCoins boost',
      desc: '10 coins per ₹100 spent · double Bronze rate',
    },
    {
      icon: '🚀',
      title: 'Unlimited free delivery',
      desc: 'No minimum order · all verticals (food/grocery/parcel/stores)',
    },
    {
      icon: '👑',
      title: 'White-glove support',
      desc: '24/7 phone line · personalised concierge agent',
    },
    {
      icon: '🎁',
      title: 'Exclusive partner offers',
      desc: 'Tanishq 10% off · partner restaurant table reservations · early menu access',
    },
    {
      icon: '🎂',
      title: 'Birthday treat ×3',
      desc: '₹500 voucher in birthday month · upgraded from ₹150 Gold',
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
            {/* Top Header */}
            <Row justify="space-between" align="flex-start" style={styles.topHeader}>
              <View>
                <ThemedText variant="h1">Platinum awaits</ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.mainSubtitle}>
                  <ThemedText variant="bodySmallStrong" style={{ color: '#EAA91A' }}>{ordersToNextTier} more orders</ThemedText> to unlock
                </ThemedText>
              </View>
              <Pressable style={styles.closeBtn} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </Row>

            {/* Grey Card with Diamond */}
            <LinearGradient
              colors={['#F5F6F8', '#EAECEF']}
              style={styles.heroCard}
            >
              <View style={styles.iconCenter}>
                <LinearGradient
                  colors={[palette.white, palette.paper, palette.mist]}
                  start={{ x: 0.2, y: 0.2 }}
                  end={{ x: 0.8, y: 0.8 }}
                  style={styles.iconWrap}
                >
                  <ThemedText style={styles.emoji}>💎</ThemedText>
                </LinearGradient>
              </View>
              
              <ThemedText variant="h2" style={styles.cardTitle}>Platinum tier</ThemedText>
              
              <ThemedText variant="labelStrong" color="textSecondary">
                UNLOCKS AT 75 ORDERS · {ordersToNextTier} TO GO
              </ThemedText>
            </LinearGradient>

            {/* Perks list */}
            <Stack gap="none" style={styles.perksList}>
              {platinumPerks.map((perk, index) => {
                const isLast = index === platinumPerks.length - 1;
                return (
                  <View
                    key={index}
                    style={[
                      styles.perkRow,
                      !isLast && styles.perkRowBorder,
                    ]}
                  >
                    <Row align="center" gap="md" style={{ width: '100%' }}>
                      <View style={styles.perkIconWrap}>
                        <ThemedText style={styles.perkIconEmoji}>{perk.icon}</ThemedText>
                      </View>
                      
                      <View style={styles.perkInfo}>
                        <ThemedText variant="bodyStrong" style={styles.perkTitle}>
                          {perk.title}
                        </ThemedText>
                        <ThemedText variant="bodySmall" color="textSecondary">
                          {perk.desc.split(/(10 coins per ₹100|No minimum order|24\/7 phone line|Tanishq 10% off|₹500 voucher)/g).map((part, pIdx) => {
                            const isBold = part.startsWith('10 coins') || part.startsWith('No minimum') || part.startsWith('24/7') || part.startsWith('Tanishq') || part.startsWith('₹500');
                            return (
                              <ThemedText 
                                key={pIdx} 
                                variant={isBold ? 'bodySmallStrong' : 'bodySmall'} 
                                color={isBold ? 'text' : 'textSecondary'}
                              >
                                {part}
                              </ThemedText>
                            );
                          })}
                        </ThemedText>
                      </View>
                    </Row>
                  </View>
                );
              })}
            </Stack>

            {/* Actions */}
            <Row gap="sm" style={styles.actions}>
              <Pressable style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
                <ThemedText variant="labelStrong">GOT IT</ThemedText>
              </Pressable>
              
              {!isPlatinumUnlocked && (
                <Pressable style={[styles.btn, styles.confirmBtn]} onPress={onOrderPress}>
                  <Row align="center" gap="xs">
                     <Icon icon={ShoppingCart} size="xs" color="textOnDark" />
                    <ThemedText variant="labelStrong" color="textOnDark">ORDER MORE</ThemedText>
                  </Row>
                </Pressable>
              )}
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
  heroCard: {
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCenter: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },
  emoji: {
    fontSize: 36,
    lineHeight: 46,
  },
  cardTitle: {
    marginBottom: 6,
  },
  perksList: {
    marginBottom: 24,
  },
  perkRow: {
    paddingVertical: 14,
  },
  perkRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
  },
  perkIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    backgroundColor: '#9AAAB8',
  },
  perkIconEmoji: {
    fontSize: 20,
    opacity: 0.9,
  },
  perkInfo: {
    flex: 1,
  },
  perkTitle: {
    marginBottom: 2,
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
    flex: 1.4,
    backgroundColor: palette.midnight,
    elevation: 3,
    shadowColor: 'rgba(0,29,47,0.20)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },
});

import { Modal, StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, ArrowUp, Clock, TrendingDown, Star } from '@/icons';
import { palette, fontFamilies } from '@/theme';

interface LoyaltyRulesSheetProps {
  theme: any;
  visible: boolean;
  onClose: () => void;
}

export function LoyaltyRulesSheet({ theme, visible, onClose }: LoyaltyRulesSheetProps) {
  const rules = [
    {
      icon: ArrowUp,
      iconBg: palette.frost, // var(--frost)
      iconColor: palette.pine, // var(--pine)
      title: 'Tier-up · by orders',
      desc: 'Hit the order count to climb · Bronze 0+ → Silver 10+ → Gold 25+ → Platinum 75+. Cancelled orders don\'t count. Min order ₹99.',
    },
    {
      icon: Clock,
      iconBg: '#FFF8E1', // Warning light
      iconColor: palette.gold, // var(--gold)
      title: 'Maintain · 90-day window',
      desc: 'Place at least 2 orders every 90 days to keep your current tier. We\'ll send you a 14-day reminder if you\'re at risk.',
    },
    {
      icon: TrendingDown,
      iconBg: '#FEF2F2', // Danger light
      iconColor: '#EF4444', // Danger
      title: 'Tier-down · 1-step only',
      desc: 'Inactivity drops you one tier at a time. Gold falls to Silver, never directly to Bronze. Your order history is preserved — re-climb is faster.',
    },
    {
      icon: Star,
      iconBg: 'rgba(110,91,197,0.18)',
      iconColor: '#6E5BC5',
      title: 'Plus · skip the climb',
      desc: 'Subscribe to Plus (₹99/month) to unlock all Platinum perks instantly. Plus subscription doesn\'t replace earned tier — you keep both.',
    },
  ];

  const renderDesc = (desc: string) => {
    const parts = desc.split(/(Bronze 0\+ → Silver 10\+ → Gold 25\+ → Platinum 75\+|2 orders every 90 days|14-day reminder|one tier at a time|Plus \(₹99\/month\))/g);
    return parts.map((part, pIdx) => {
      const isHighlight = /^(Bronze 0\+ → Silver 10\+ → Gold 25\+ → Platinum 75\+|2 orders every 90 days|14-day reminder|one tier at a time|Plus \(₹99\/month\))$/.test(part);
      return (
        <ThemedText 
          key={pIdx} 
          variant={isHighlight ? 'bodySmallStrong' : 'bodySmall'} 
          color={isHighlight ? 'text' : 'textSecondary'}
          style={{ lineHeight: 16 }}
        >
          {part}
        </ThemedText>
      );
    });
  };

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
            <Row justify="space-between" align="center" style={styles.header}>
              <Stack gap="none">
                <ThemedText variant="h2" style={styles.title}>
                  How tier rules work
                </ThemedText>
                <ThemedText variant="bodySmall" color="textSecondary" style={styles.subtitle}>
                  Earn it · keep it · grow it
                </ThemedText>
              </Stack>
              <Pressable style={styles.closeBtn} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </Row>

            <View style={styles.rulesList}>
              {rules.map((rule, index) => (
                <View key={index} style={styles.ruleRow}>
                  <View style={[styles.iconBox, { backgroundColor: rule.iconBg }]}>
                    <Icon icon={rule.icon} size="sm" color={rule.iconColor as any} />
                  </View>
                  <View style={styles.ruleTextContent}>
                    <ThemedText variant="smallStrong" style={styles.ruleTitle}>
                      {rule.title}
                    </ThemedText>
                    <ThemedText variant="bodySmall" color="textSecondary" style={{ lineHeight: 16 }}>
                      {renderDesc(rule.desc)}
                    </ThemedText>
                  </View>
                </View>
              ))}
            </View>

            <Pressable style={styles.button} onPress={onClose}>
              <ThemedText variant="labelStrong" color="textOnDark">GOT IT</ThemedText>
            </Pressable>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    letterSpacing: -0.01,
  },
  subtitle: {
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5', // paper
    alignItems: 'center',
    justifyContent: 'center',
  },
  rulesList: {
    marginBottom: 24,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  ruleTextContent: {
    flex: 1,
  },
  ruleTitle: {
    marginBottom: 3,
  },
  button: {
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.midnight,
    elevation: 3,
    shadowColor: 'rgba(0,29,47,0.20)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },
});

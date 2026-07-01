import { Modal, StyleSheet, View, Pressable } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Zap } from '@/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { palette, fontFamilies, typography } from '@/theme';

interface LoyaltyLockedPerkModalProps {
  theme: any;
  visible: boolean;
  perkName: string;
  totalOrders: number;
  ordersToNextTier: number;
  onClose: () => void;
  onPlusPress: () => void;
}

export function LoyaltyLockedPerkModal({
  theme,
  visible,
  perkName,
  totalOrders,
  ordersToNextTier,
  onClose,
  onPlusPress,
}: LoyaltyLockedPerkModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.modalWrapper}>
          <View style={styles.iconCenter}>
            {/* Radial gradient approximation */}
            <LinearGradient
              colors={[palette.white, palette.paper, palette.mist]}
              start={{ x: 0.2, y: 0.2 }}
              end={{ x: 0.8, y: 0.8 }}
              style={styles.iconWrap}
            >
              <ThemedText style={styles.emoji}>💎</ThemedText>
            </LinearGradient>
          </View>
          
          <View style={styles.modal}>
            <View style={styles.content}>
              <ThemedText style={styles.title}>
                {perkName}
              </ThemedText>
              
              <ThemedText style={styles.subtext}>
                A <ThemedText style={{ ...typography.bodySmallStrong, color: palette.midnight }}>Platinum perk</ThemedText> · unlocks at <ThemedText style={{ ...typography.bodySmallStrong, color: palette.gold }}>75 orders</ThemedText> (you're at {totalOrders}). Order <ThemedText style={{ ...typography.bodySmallStrong, color: palette.midnight }}>{ordersToNextTier} more</ThemedText> times to claim it · or skip the wait with LocalBites Plus.
              </ThemedText>

              <Row gap="sm" style={styles.actions}>
                <Pressable style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
                  <ThemedText style={styles.cancelBtnText}>GOT IT</ThemedText>
                </Pressable>
                <Pressable style={[styles.btn, styles.purpleBtn]} onPress={onPlusPress}>
                  <Row align="center" gap="xs">
                    <Icon icon={Zap} size="xs" color="#FFF" />
                    <ThemedText style={styles.purpleBtnText}>TRY PLUS</ThemedText>
                  </Row>
                </Pressable>
              </Row>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 29, 47, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalWrapper: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    position: 'relative',
    marginTop: 38,
  },
  modal: {
    backgroundColor: palette.white,
    borderRadius: 20,
    width: '100%',
    elevation: 10,
    shadowColor: 'rgba(0,29,47,0.30)',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 1,
    shadowRadius: 50,
  },
  content: {
    padding: 24,
    paddingTop: 46,
  },
  iconCenter: {
    position: 'absolute',
    top: -38,
    zIndex: 10,
    elevation: 11,
  },
  iconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: 'rgba(0,0,0,0.15)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
  },
  emoji: {
    fontSize: 40,
    lineHeight: 50,
  },
  title: {
    fontFamily: fontFamilies.display,
    fontSize: 20,
    fontWeight: '600',
    color: palette.midnight,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.01,
  },
  subtext: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    color: palette.slate,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  actions: {
    width: '100%',
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    backgroundColor: palette.paper,
  },
  cancelBtnText: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    fontWeight: '700',
    color: palette.midnight,
    textTransform: 'uppercase',
    letterSpacing: 0.04 * 12,
  },
  purpleBtn: {
    backgroundColor: '#6E5BC5',
    elevation: 3,
    shadowColor: 'rgba(110,91,197,0.30)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
  },
  purpleBtnText: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    fontWeight: '700',
    color: palette.white,
    textTransform: 'uppercase',
    letterSpacing: 0.04 * 12,
  },
});

import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Star, Check } from '@/icons';
import { type Voucher } from '@/features/featuregrowth/Types';
import { DarkCoinMini } from '@/features/featuregrowth/rewardscoins/Components/CoinMini';

interface RedeemConfirmModalProps {
  visible: boolean;
  voucher: Voucher | null;
  coinBalance: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function RedeemConfirmModal({
  visible,
  voucher,
  coinBalance,
  onCancel,
  onConfirm,
}: RedeemConfirmModalProps) {
  const theme = useTheme();

  if (!voucher) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <TouchableWithoutFeedback onPress={onCancel}>
        <View style={styles.modalOverlay} />
      </TouchableWithoutFeedback>
      <View style={styles.modalCenterContainer}>
        <View style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalIconCenter}>
            <LinearGradient
              colors={[theme.palette.amber, theme.palette.gold]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.modalIconWrap}
            >
              <Star size={26} color={theme.palette.midnight} />
            </LinearGradient>
          </View>

          <View style={{ width: '100%' }}>
            <ThemedText variant="h2" color="text" style={styles.modalTitle}>
              Redeem {voucher.name}?
            </ThemedText>
            <ThemedText variant="bodySmall" color="textSecondary" style={styles.modalSub}>
              This will deduct{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                {voucher.cost} coins
              </ThemedText>{' '}
              from your balance. The voucher will be ready to use right away.
            </ThemedText>
          </View>

          <View style={[styles.modalCostCard, { backgroundColor: theme.colors.surfaceMuted }]}>
            <View style={styles.modalCostCell}>
              <ThemedText variant="microStrong" color="textSecondary">
                CURRENT
              </ThemedText>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 }}>
                <ThemedText variant="bodySmallStrong" color="text">
                  {coinBalance}
                </ThemedText>
                <DarkCoinMini size={14} />
              </View>
            </View>
            <View style={[styles.modalCostDivider, { backgroundColor: theme.colors.border }]} />
            <View style={styles.modalCostCell}>
              <ThemedText variant="microStrong" color="textSecondary">
                SPEND
              </ThemedText>
              <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.danger, marginTop: 4 }}>
                -{voucher.cost}
              </ThemedText>
            </View>
            <View style={[styles.modalCostDivider, { backgroundColor: theme.colors.border }]} />
            <View style={styles.modalCostCell}>
              <ThemedText variant="microStrong" color="textSecondary">
                AFTER
              </ThemedText>
              <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.success, marginTop: 4 }}>
                {coinBalance - voucher.cost}
              </ThemedText>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              onPress={onCancel}
              style={[styles.btn, styles.btnCancel, { backgroundColor: '#F5F5F5' }]}
            >
              <ThemedText variant="labelStrong" color="text">
                CANCEL
              </ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onConfirm}
              style={[
                styles.btn,
                styles.btnConfirm,
                {
                  backgroundColor: theme.palette.midnight,
                  flexDirection: 'row',
                  alignItems: 'center',
                },
              ]}
            >
              <Check size={14} color={theme.palette.white} style={{ marginRight: 6 }} />
              <ThemedText variant="labelStrong" style={{ color: theme.palette.white }}>
                REDEEM NOW
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 29, 47, 0.65)',
  },
  modalCenterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: 20,
    width: '100%',
    maxWidth: 320,
    padding: 22,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 50,
    elevation: 10,
  },
  modalIconCenter: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: 6,
  },
  modalSub: {
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 16,
  },
  modalCostCard: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalCostCell: {
    flex: 1,
    alignItems: 'center',
  },
  modalCostDivider: {
    width: 1,
    height: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCancel: {},
  btnConfirm: {},
});

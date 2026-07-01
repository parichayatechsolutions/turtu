import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { AlertTriangle, ShoppingCart } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { type Voucher } from '@/features/featuregrowth/Types';

interface InsufficientCoinsModalProps {
  visible: boolean;
  voucher: Voucher | null;
  coinBalance: number;
  onClose: () => void;
}

export function InsufficientCoinsModal({
  visible,
  voucher,
  coinBalance,
  onClose,
}: InsufficientCoinsModalProps) {
  const theme = useTheme();
  const toast = useToast();
  const router = useRouter();

  if (!voucher) return null;

  const handleOrderNow = () => {
    onClose();
    (router as any).replace('/');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay} />
      </TouchableWithoutFeedback>
      <View style={styles.modalCenterContainer}>
        <View style={[styles.modalCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalIconCenter}>
            <View style={[styles.modalIconWrap, { backgroundColor: '#FFF8E1' }]}>
              <AlertTriangle size={26} color={theme.palette.gold} />
            </View>
          </View>

          <View style={{ width: '100%' }}>
            <ThemedText variant="h2" color="text" style={styles.modalTitle}>
              Need{' '}
              <ThemedText variant="h2" style={{ color: theme.palette.gold }}>
                {(voucher.cost - coinBalance).toLocaleString()} more coins
              </ThemedText>
            </ThemedText>
            <ThemedText variant="bodySmall" color="textSecondary" style={styles.modalSub}>
              You have{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                {coinBalance.toLocaleString()} coins
              </ThemedText>{' '}
              and this voucher costs{' '}
              <ThemedText variant="bodySmallStrong" color="text">
                {voucher.cost.toLocaleString()} coins
              </ThemedText>
              . Place 1 more order of ₹2,500 to unlock it.
            </ThemedText>
          </View>

          <View style={[styles.modalCostCard, { backgroundColor: theme.colors.surfaceMuted }]}>
            <View style={styles.modalCostCell}>
              <ThemedText variant="microStrong" color="textSecondary">
                YOU HAVE
              </ThemedText>
              <ThemedText variant="bodySmallStrong" color="text" style={{ marginTop: 4 }}>
                {coinBalance}₵
              </ThemedText>
            </View>
            <View style={[styles.modalCostDivider, { backgroundColor: theme.colors.border }]} />
            <View style={styles.modalCostCell}>
              <ThemedText variant="microStrong" color="textSecondary">
                NEEDED
              </ThemedText>
              <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.danger, marginTop: 4 }}>
                {voucher.cost}₵
              </ThemedText>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.btn, styles.btnCancel, { backgroundColor: '#F5F5F5' }]}
            >
              <ThemedText variant="labelStrong" color="text">
                GOT IT
              </ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleOrderNow}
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
              <ShoppingCart size={14} color={theme.palette.white} style={{ marginRight: 6 }} />
              <ThemedText variant="labelStrong" style={{ color: theme.palette.white }}>
                ORDER NOW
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

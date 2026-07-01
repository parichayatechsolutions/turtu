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
import { Clock } from '@/icons';
import { type Voucher } from '@/features/featuregrowth/Types';
import { GoldCoinMini } from './CoinMini';

interface ExpiringCoinsSheetProps {
  visible: boolean;
  onClose: () => void;
  onRedeemVoucher: (v: Voucher) => void;
}

export function ExpiringCoinsSheet({
  visible,
  onClose,
  onRedeemVoucher,
}: ExpiringCoinsSheetProps) {
  const theme = useTheme();

  const handleRedeemNow = () => {
    onClose();
    const truffles: Voucher = {
      id: 'v1',
      name: '₹20 off · any order',
      merchant: 'Truffles',
      cost: 200,
      value: 20,
      discountText: '10% off',
      tag: 'HOT',
      category: 'vouchers',
    };
    onRedeemVoucher(truffles);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.sheetOverlay} />
      </TouchableWithoutFeedback>
      <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
        <View style={[styles.sheetHandle, { backgroundColor: theme.colors.border }]} />
        <View style={styles.sheetContent}>
          <View style={styles.sheetHeader}>
            <View>
              <ThemedText variant="h3" color="text">
                Expiring coins
              </ThemedText>
              <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
                Use them before{' '}
                <ThemedText variant="microStrong" color="text">
                  30 May 2026
                </ThemedText>
              </ThemedText>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
            >
              <ThemedText variant="microStrong" color="textSecondary">
                ✕
              </ThemedText>
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={['#FFF8E1', '#FFE9A8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.expireSummary, { borderColor: theme.palette.gold, borderWidth: 1 }]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <ThemedText variant="h2" style={{ color: theme.palette.midnight, fontWeight: '700' }}>
                200
              </ThemedText>
              <GoldCoinMini size={22} />
            </View>
            <ThemedText variant="microStrong" style={{ color: theme.palette.midnight, marginTop: 2 }}>
              = ₹20 worth · expire in 30 days
            </ThemedText>
            <TouchableOpacity
              onPress={handleRedeemNow}
              style={[styles.expireCta, { backgroundColor: theme.palette.midnight }]}
            >
              <ThemedText variant="microStrong" style={{ color: theme.palette.amber }}>
                REDEEM NOW
              </ThemedText>
            </TouchableOpacity>
          </LinearGradient>

          <ThemedText variant="caption" color="textSecondary" style={{ lineHeight: 16 }}>
            Coins expire{' '}
            <ThemedText variant="captionStrong" color="text">
              12 months
            </ThemedText>{' '}
            after they're earned. We'll send you a{' '}
            <ThemedText variant="captionStrong" color="text">
              7-day reminder
            </ThemedText>{' '}
            before expiry. Redeemed vouchers don't expire — they keep their full validity period.
          </ThemedText>

          <View
            style={[
              styles.activityCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                marginTop: theme.spacing.md,
              },
            ]}
          >
            <View style={[styles.activityRow, { borderBottomColor: theme.colors.border }]}>
              <View style={[styles.activityIconCircle, { backgroundColor: theme.colors.warningSurface }]}>
                <Clock size={12} color={theme.colors.warning} />
              </View>
              <View style={styles.activityInfo}>
                <ThemedText variant="bodySmallStrong" color="text">
                  120 coins · earned 30 May 2025
                </ThemedText>
                <ThemedText variant="micro" style={{ color: theme.colors.danger, marginTop: 2 }}>
                  EXPIRES 30 MAY 2026 · IN 30 DAYS
                </ThemedText>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.danger }}>
                  -120
                </ThemedText>
                <GoldCoinMini size={13} />
              </View>
            </View>

            <View style={[styles.activityRow, { borderBottomWidth: 0 }]}>
              <View style={[styles.activityIconCircle, { backgroundColor: theme.colors.warningSurface }]}>
                <Clock size={12} color={theme.colors.warning} />
              </View>
              <View style={styles.activityInfo}>
                <ThemedText variant="bodySmallStrong" color="text">
                  80 coins · earned 30 May 2025
                </ThemedText>
                <ThemedText variant="micro" style={{ color: theme.colors.danger, marginTop: 2 }}>
                  EXPIRES 30 MAY 2026 · IN 30 DAYS
                </ThemedText>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.danger }}>
                  -80
                </ThemedText>
                <GoldCoinMini size={13} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheetOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 29, 47, 0.55)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '88%',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 12,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    marginVertical: 12,
    alignSelf: 'center',
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  expireSummary: {
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  expireCta: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 8,
  },
  activityCard: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  activityIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
});

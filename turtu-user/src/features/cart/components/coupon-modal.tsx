import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme';
import type { AppliedCoupon } from '@/features/cart/types';

export type AvailableCoupon = {
  code: string;
  discountInPaise: number;
  label: string;
  minimumOrderInPaise: number;
  isExclusive: boolean;
  discountPercent?: number; // Optional percentage discount
};

type Props = {
  visible: boolean;
  onClose: () => void;
  coupons: AvailableCoupon[];
  appliedCoupons: AppliedCoupon[];
  onApply: (coupon: AvailableCoupon) => void;
};

export function CouponModal({ visible, onClose, coupons, appliedCoupons, onApply }: Props) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable onPress={() => { /* consume tap */ }}>
          <View style={[styles.content, { backgroundColor: theme.colors.background }]}>
            <Row
              align="center"
              justify="space-between"
              style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}
            >
              <ThemedText variant="h2" color="text">Available Coupons</ThemedText>
              <Pressable onPress={onClose} hitSlop={8}>
                <ThemedText variant="bodyStrong" style={{ color: theme.colors.primary }}>Close</ThemedText>
              </Pressable>
            </Row>

            <ScrollView style={{ maxHeight: 400, padding: 16 }}>
              {coupons.map((coupon) => {
                const isApplied = appliedCoupons.some((c) => c.code === coupon.code);
                return (
                  <View key={coupon.code} style={[styles.couponItem, { borderColor: theme.colors.border }]}>
                    <View style={{ flex: 1, paddingRight: 16 }}>
                      <ThemedText variant="bodyStrong">{coupon.code}</ThemedText>
                      <ThemedText variant="caption" color="textMuted">{coupon.label}</ThemedText>
                      <ThemedText variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                        Min order: ₹{coupon.minimumOrderInPaise / 100}
                      </ThemedText>
                    </View>
                    <Button
                      title={isApplied ? 'Applied' : 'Apply'}
                      variant={isApplied ? 'secondary' : 'primary'}
                      size="sm"
                      disabled={isApplied}
                      onPress={() => onApply(coupon)}
                    />
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
  },
  couponItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});

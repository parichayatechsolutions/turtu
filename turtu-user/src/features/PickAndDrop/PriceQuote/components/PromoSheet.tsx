import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Icon, X, Tag } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';

type PromoSheetProps = {
  visible: boolean;
  onClose: () => void;
  onApply: (code: string) => void;
};

export function PromoSheet({ visible, onClose, onApply }: PromoSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]} activeOpacity={1} onPress={onClose}>
        <TouchableWithoutFeedback>
          <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

            <View style={styles.header}>
              <ThemedText variant="h2">Available Coupons</ThemedText>
              <TouchableOpacity style={[styles.closeBtn, { backgroundColor: theme.colors.surface }]} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </TouchableOpacity>
            </View>

            <View style={[styles.couponCard, shadows.card, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.couponHeader}>
                <View style={[styles.iconWrap, { backgroundColor: theme.colors.successSurface }]}>
                  <Icon icon={Tag} size={20} color="primary" />
                </View>
                <View style={styles.couponInfo}>
                  <ThemedText variant="h3">FIRSTPARCEL</ThemedText>
                  <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 2 }}>
                    Flat ₹40 off on your first pickup & drop booking.
                  </ThemedText>
                </View>
              </View>
              <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
              <View style={styles.couponFooter}>
                <ThemedText variant="labelStrong" style={{ color: theme.colors.primary }}>Save ₹40</ThemedText>
                <TouchableOpacity 
                  style={[styles.applyBtn, { backgroundColor: theme.colors.primary }]}
                  onPress={() => {
                    onApply('FIRSTPARCEL');
                    onClose();
                  }}
                  activeOpacity={0.8}
                >
                  <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, paddingRight: 2 }}>APPLY</ThemedText>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    maxHeight: '80%',
  },
  handle: {
    width: pickAndDropSize.iconXl,
    height: spacing.xs,
    borderRadius: radii.xxs,
    alignSelf: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  closeBtn: {
    width: spacing['3xl'],
    height: spacing['3xl'],
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  couponHeader: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  couponInfo: {
    flex: 1,
  },
  divider: {
    height: 1,
    borderStyle: 'dashed',
    marginHorizontal: spacing.md,
  },
  couponFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  applyBtn: {
    paddingHorizontal: spacing.lg,
    height: 36,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});

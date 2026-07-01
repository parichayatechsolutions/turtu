import React from 'react';
import { StyleSheet, View, TouchableOpacity, Modal } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, AlertCircle, ArrowRight, IndianRupee } from '@/icons';

type PriceChangedDialogProps = {
  visible: boolean;
  oldPrice: number;
  newPrice: number;
  onCancel: () => void;
  onConfirm: () => void;
};

export function PriceChangedDialog({ visible, oldPrice, newPrice, onCancel, onConfirm }: PriceChangedDialogProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
        <View style={[styles.dialog, shadows.lg, { backgroundColor: theme.colors.surface }]}>
          
          <View style={[styles.iconWrap, { backgroundColor: theme.colors.warningSurface }]}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.text }]}>
              <Icon icon={AlertCircle} size={28} color="warning" strokeWidth={2.4} />
            </View>
          </View>

          <View style={styles.body}>
            <ThemedText variant="h2" style={{ textAlign: 'center', marginBottom: spacing.sm }}>
              Price has changed
            </ThemedText>
            <ThemedText variant="body" style={{ textAlign: 'center', color: theme.colors.textSecondary }}>
              Demand has increased in your area. Confirm the new price to continue booking.
            </ThemedText>
          </View>

          <View style={[styles.pricesBox, { backgroundColor: theme.colors.background }]}>
            <View style={styles.priceCol}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, marginBottom: spacing.xs }}>WAS</ThemedText>
              <View style={styles.priceRow}>
                <Icon icon={IndianRupee} size={18} color="textSecondary" />
                <ThemedText variant="h2" style={{ color: theme.colors.textSecondary, textDecorationLine: 'line-through' }}>{oldPrice}</ThemedText>
              </View>
            </View>
            <View style={styles.arrowWrap}>
              <Icon icon={ArrowRight} size={20} color="warning" />
            </View>
            <View style={styles.priceCol}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, marginBottom: spacing.xs }}>NOW</ThemedText>
              <View style={styles.priceRow}>
                <Icon icon={IndianRupee} size={18} color="warning" />
                <ThemedText variant="h2" style={{ color: theme.colors.warning }}>{newPrice}</ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity 
              style={[styles.btnCancel, { backgroundColor: theme.colors.background }]} 
              onPress={onCancel}
              activeOpacity={0.7}
            >
              <ThemedText variant="bodyStrong">Cancel</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.btnConfirm, { backgroundColor: theme.colors.text }, shadows.card]} 
              onPress={onConfirm}
              activeOpacity={0.8}
            >
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>Confirm new price</ThemedText>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  dialog: {
    width: '100%',
    maxWidth: 320,
    borderRadius: radii.hero,
    overflow: 'hidden',
    alignItems: 'stretch',
  },
  iconWrap: {
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  iconCircle: {
    width: pickAndDropSize.heroIcon,
    height: pickAndDropSize.heroIcon,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  pricesBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
  },
  priceCol: {
    alignItems: 'center',
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowWrap: {
    paddingHorizontal: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  btnCancel: {
    flex: 1,
    height: pickAndDropSize.buttonHeight,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnConfirm: {
    flex: 1,
    height: pickAndDropSize.buttonHeight,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

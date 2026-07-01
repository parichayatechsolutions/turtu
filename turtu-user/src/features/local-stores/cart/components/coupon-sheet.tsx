/**
 * CouponSheet
 *
 * Bottom sheet with coupon entry + list of available coupons.
 * PRD 9.6.2 – coupons distributed across stores (multi-store aware).
 */
import { useState } from 'react';
import {
  View,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X, Tag } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import type { Coupon, AppliedCoupon } from '@/features/local-stores/types/cart-types';

type CouponSheetProps = {
  visible: boolean;
  availableCoupons: Coupon[];
  appliedCoupon: AppliedCoupon | null;
  onClose: () => void;
  onApply: (coupon: Coupon) => void;
};

export function CouponSheet({
  visible,
  availableCoupons,
  appliedCoupon,
  onClose,
  onApply,
}: CouponSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [inputCode, setInputCode] = useState('');

  function handleManualApply() {
    const code = inputCode.trim().toUpperCase();
    if (!code) return;
    const found = availableCoupons.find((c) => c.code === code);
    if (found) {
      onApply(found);
      setInputCode('');
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Scrim */}
      <Pressable style={[styles.scrim, { backgroundColor: theme.colors.backdrop }]} onPress={onClose} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.kavWrapper}
        pointerEvents="box-none"
      >
        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.colors.surface, paddingBottom: Math.max(insets.bottom, 20) },
          ]}
        >
          {/* Drag handle */}
          <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

          {/* Sheet content */}
          <View style={styles.sheetContent}>
            {/* Header */}
            <View style={styles.header}>
              <ThemedText style={[styles.sheetTitle, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
                Apply coupon
              </ThemedText>
              <Pressable
                onPress={onClose}
                style={[styles.closeBtn, { backgroundColor: theme.colors.background }]}
                hitSlop={8}
                accessibilityLabel="Close coupon sheet"
              >
                <Icon icon={X} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} />
              </Pressable>
            </View>

            {/* Manual input */}
            <View style={styles.inputRow}>
              <TextInput
                value={inputCode}
                onChangeText={(t) => setInputCode(t.toUpperCase())}
                placeholder="Enter code"
                placeholderTextColor={theme.colors.textSecondary}
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.colors.background,
                    borderColor: inputCode ? theme.colors.primary : theme.colors.border,
                    color: theme.colors.text,
                    fontFamily: 'JetBrains Mono, monospace',
                  },
                ]}
                autoCapitalize="characters"
                returnKeyType="done"
                onSubmitEditing={handleManualApply}
              />
              <Pressable
                onPress={handleManualApply}
                style={[styles.applyBtn, { backgroundColor: theme.colors.secondary }]}
              >
                <ThemedText style={[styles.applyBtnText, { color: theme.colors.textOnDark }]}>
                  Apply
                </ThemedText>
              </Pressable>
            </View>

            {/* Available coupons */}
            <ThemedText style={[styles.listTitle, { color: theme.colors.textSecondary }]}>
              AVAILABLE FOR YOUR CART
            </ThemedText>

            <ScrollView showsVerticalScrollIndicator={false}>
              {availableCoupons.map((coupon) => {
                const isApplied = appliedCoupon?.code === coupon.code;
                return (
                  <Pressable
                    key={coupon.code}
                    onPress={() => onApply(coupon)}
                    style={({ pressed }) => [
                      styles.couponItem,
                      {
                        borderColor: isApplied ? theme.colors.primary : theme.colors.border,
                        backgroundColor: isApplied
                          ? theme.colors.successSurface
                          : pressed
                          ? theme.colors.background
                          : theme.colors.surface,
                      },
                    ]}
                    accessibilityLabel={`Apply coupon ${coupon.code}`}
                  >
                    <View style={[styles.couponCode, { backgroundColor: theme.colors.secondary }]}>
                      <ThemedText style={[styles.couponCodeText, { color: theme.palette.amber }]}>
                        {coupon.code}
                      </ThemedText>
                    </View>
                    <View style={styles.couponInfo}>
                      <ThemedText variant="smallStrong" color="text" style={{ marginBottom: 2 }}>
                        {coupon.title}
                      </ThemedText>
                      <ThemedText variant="caption" color="textSecondary" style={{ lineHeight: 15 }}>
                        {coupon.description}
                      </ThemedText>
                    </View>
                    {isApplied && (
                      <View style={[styles.appliedBadge, { backgroundColor: theme.colors.primary }]}>
                        <ThemedText style={styles.appliedBadgeText}>✓</ThemedText>
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    ...StyleSheet.absoluteFillObject,
  },
  kavWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    maxHeight: '75%',
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
    elevation: 12,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
  sheetContent: {
    padding: spacing.xl,
    paddingTop: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  sheetTitle: {
    fontSize: 19,
    fontWeight: '500',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  input: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: radii.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  applyBtn: {
    paddingHorizontal: spacing.lg + 2,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  listTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: spacing.sm + 2,
  },
  couponItem: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderRadius: radii.card,
    marginBottom: spacing.sm,
    alignItems: 'flex-start',
  },
  couponCode: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 5,
    borderRadius: radii.sm,
    flexShrink: 0,
    alignSelf: 'flex-start',
  },
  couponCodeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  couponInfo: {
    flex: 1,
    minWidth: 0,
  },
  appliedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  appliedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.white,
  },
});

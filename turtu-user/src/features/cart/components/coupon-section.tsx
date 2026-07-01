/**
 * CouponSection
 *
 * Handles two states:
 *  1. Empty — shows a tappable row to browse/apply coupons
 *  2. Applied — shows each coupon with a REMOVE button and green savings text
 *
 * Auto-invalidation of ineligible coupons happens in the screen via
 * `invalidateIneligibleCoupons()` after any quantity change, so this
 * component stays purely presentational.
 */
import { View, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Tag, ChevronRight, Check } from '@/icons';
import { useTheme } from '@/theme';
import type { AppliedCoupon } from '@/features/cart/types';

type Props = {
  appliedCoupons: AppliedCoupon[];
  onViewAll: () => void;
  onRemoveCoupon: (code: string) => void;
};

export function CouponSection({ appliedCoupons, onViewAll, onRemoveCoupon }: Props) {
  const theme = useTheme();
  const hasCoupons = appliedCoupons.length > 0;

  return (
    <View>
      {hasCoupons ? (
        <View style={{ gap: 8 }}>
          {appliedCoupons.map((coupon) => (
            <View
              key={coupon.code}
              style={[
                styles.appliedRow,
                {
                  backgroundColor: theme.colors.successSurface,
                  borderColor: theme.colors.successBorder,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              <Icon icon={Check} size="sm" color={theme.colors.primary} strokeWidth={2.5} />

              <View style={styles.appliedText}>
                <ThemedText variant="bodyStrong" style={{ color: theme.colors.primaryHover }}>
                  {coupon.code} applied
                </ThemedText>
                <ThemedText variant="caption" style={{ color: theme.colors.primaryHover, marginTop: 1 }}>
                  {coupon.label}
                </ThemedText>
              </View>

              <Pressable
                onPress={() => onRemoveCoupon(coupon.code)}
                hitSlop={8}
                style={({ pressed }) => [styles.removeBtn, { opacity: pressed ? 0.6 : 1 }]}
                accessibilityLabel={`Remove coupon ${coupon.code}`}
              >
                <ThemedText
                  variant="caption"
                  style={{ color: theme.colors.primaryHover, fontWeight: '700' }}
                >
                  REMOVE
                </ThemedText>
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}

      <Pressable
        onPress={onViewAll}
        style={({ pressed }) => [styles.emptyRow, { opacity: pressed ? 0.7 : 1 }]}
        accessibilityLabel="Browse and apply coupons"
      >
        <View
          style={[
            styles.couponIconWrap,
            { borderRadius: theme.radii.md, backgroundColor: theme.colors.accent + '44' },
          ]}
        >
          <Icon icon={Tag} size="sm" color={theme.colors.text} strokeWidth={2} />
        </View>

        <View style={styles.couponText}>
          <ThemedText variant="bodyStrong" color="text">
            {hasCoupons ? 'Add another coupon' : 'Apply a coupon'}
          </ThemedText>
          <ThemedText variant="caption" color="textMuted" style={{ marginTop: 1 }}>
            {hasCoupons
              ? 'Stack restaurant offers'
              : '2 offers available · Save up to ₹150'}
          </ThemedText>
        </View>

        <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  appliedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderWidth: 1,
    // Dashed border not natively supported in RN — using solid sage border
  },
  appliedText: {
    flex: 1,
  },
  removeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    flexShrink: 0,
  },
  emptyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
    marginTop: 4,
  },
  couponIconWrap: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  couponText: {
    flex: 1,
  },
});

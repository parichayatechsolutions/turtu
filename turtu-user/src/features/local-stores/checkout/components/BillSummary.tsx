import { View, Pressable, StyleSheet, Image } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, useSharedValue, useDerivedValue } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronDown } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { StoreGroup, AppliedCoupon } from '@/features/local-stores/types/cart-types';

type BillSummaryProps = {
  storeGroups: StoreGroup[];
  appliedCoupon: AppliedCoupon | null;
  totalTip: number;
  subtotal: number;
  deliveryTotal: number;
  discount: number;
  gst: number;
  grandTotal: number;
  expanded: boolean;
  onToggleExpand: () => void;
};

const fmt = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

export function BillSummary({
  storeGroups,
  appliedCoupon,
  totalTip,
  subtotal,
  deliveryTotal,
  discount,
  gst,
  grandTotal,
  expanded,
  onToggleExpand,
}: BillSummaryProps) {
  const theme = useTheme();
  
  const arrowRotation = useDerivedValue(() => {
    return withTiming(expanded ? 180 : 0, { duration: 180 });
  });
  
  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${arrowRotation.value}deg` }],
  }));

  const contentHeight = useDerivedValue(() => {
    return withTiming(expanded ? 1 : 0, { duration: 280 });
  });

  const contentStyle = useAnimatedStyle(() => ({
    maxHeight: contentHeight.value * 600,
    opacity: expanded ? withTiming(1, { duration: 240 }) : withTiming(0, { duration: 240 }),
    marginTop: expanded ? withTiming(12, { duration: 280 }) : withTiming(0, { duration: 280 }),
  }));

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
      <Pressable style={styles.headerRow} onPress={onToggleExpand}>
        <View>
          <ThemedText style={[styles.headerText, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            Order summary
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary" style={styles.summaryQuick}>
            <ThemedText variant="microStrong" color="text">{storeGroups.length}</ThemedText> stores · <ThemedText variant="microStrong" color="text">{storeGroups.reduce((acc, g) => acc + g.items.reduce((s, i) => s + i.qty, 0), 0)}</ThemedText> items {appliedCoupon && `· ${appliedCoupon.code} applied`}
          </ThemedText>
        </View>
        <Animated.View style={arrowStyle}>
          <Icon icon={ChevronDown} size={18} color={theme.colors.textSecondary} strokeWidth={2.4} />
        </Animated.View>
      </Pressable>

      <Animated.View style={[styles.billRows, contentStyle]}>
        <ThemedText style={styles.sectionLabel}>PER-STORE SUBTOTALS</ThemedText>
        {storeGroups.map(g => {
          const st = g.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0);
          return (
            <View key={g.storeId} style={styles.billRow}>
              <View style={styles.rowLabelGroup}>
                <View style={[styles.storeIcon, { backgroundColor: theme.colors.surfaceMuted }]}>
                  {g.logoImage ? (
                    <Image source={g.logoImage} style={styles.logoImg} />
                  ) : (
                    <ThemedText style={{ fontSize: 16 }}>{g.emoji}</ThemedText>
                  )}
                </View>
                <ThemedText style={styles.rowLabel}>{g.name}</ThemedText>
              </View>
              <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(st)}</ThemedText>
            </View>
          );
        })}

        <ThemedText style={[styles.sectionLabel, { marginTop: 12 }]}>DELIVERY</ThemedText>
        {storeGroups.map(g => (
          <View key={g.storeId} style={styles.billRow}>
            <ThemedText style={styles.rowLabel}>{g.name.split(' ')[0]} delivery</ThemedText>
            {g.deliveryFeeInPaise === 0 ? (
              <ThemedText style={[styles.rowVal, { color: theme.palette.forest, fontWeight: '700' }]}>FREE</ThemedText>
            ) : (
              <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(g.deliveryFeeInPaise)}</ThemedText>
            )}
          </View>
        ))}

        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

        <View style={styles.billRow}>
          <ThemedText style={styles.rowLabel}>Subtotal</ThemedText>
          <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(subtotal)}</ThemedText>
        </View>
        <View style={styles.billRow}>
          <ThemedText style={styles.rowLabel}>Delivery total</ThemedText>
          <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(deliveryTotal)}</ThemedText>
        </View>
        {discount > 0 && (
          <View style={styles.billRow}>
            <ThemedText style={styles.rowLabel}>{appliedCoupon?.code}</ThemedText>
            <ThemedText style={[styles.rowVal, { color: theme.palette.forest, fontWeight: '700' }]}>– {fmt(discount)}</ThemedText>
          </View>
        )}
        {totalTip > 0 && (
          <View style={styles.billRow}>
            <ThemedText style={styles.rowLabel}>Tip · {storeGroups.length} partners × {fmt(totalTip / storeGroups.length)}</ThemedText>
            <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(totalTip)}</ThemedText>
          </View>
        )}
        <View style={styles.billRow}>
          <ThemedText style={styles.rowLabel}>GST · 18% on items, 5% on delivery</ThemedText>
          <ThemedText style={[styles.rowVal, { color: theme.colors.text }]}>{fmt(gst)}</ThemedText>
        </View>

        <View style={[styles.grandRow, { borderTopColor: theme.colors.border }]}>
          <View>
            <ThemedText style={[styles.grandLabel, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
              Grand total
            </ThemedText>
            {discount > 0 && (
              <View style={[styles.savingsTag, { backgroundColor: theme.palette.frost }]}>
                <ThemedText style={{ color: theme.palette.pine, fontSize: 9.5, fontWeight: '700' }}>
                  YOU SAVED {fmt(discount)}
                </ThemedText>
              </View>
            )}
          </View>
          <ThemedText style={[styles.grandVal, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            {fmt(grandTotal)}
          </ThemedText>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.cardLg,
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  summaryQuick: {
    marginTop: 2,
  },
  billRows: {
    overflow: 'hidden',
  },
  sectionLabel: {
    fontSize: 9,
    letterSpacing: 0.8,
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#888',
    marginVertical: 4,
  },
  billRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  rowLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  storeIcon: {
    width: 24,
    height: 24,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  rowLabel: {
    fontSize: 12,
    color: '#888',
  },
  rowVal: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 6,
  },
  grandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 6,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
  },
  grandLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  grandVal: {
    fontSize: 22,
    fontWeight: '600',
  },
  savingsTag: {
    borderRadius: radii.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
});

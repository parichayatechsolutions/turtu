import { View, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, Minus, XCircle, Search, Clock } from '@/icons';
import { useTheme, type Theme, spacing, radii } from '@/theme';
import type { GroceryCartItem } from '@/features/grocery/grocery-cart/types/cart';

type Props = {
  item: GroceryCartItem;
  isLast?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
  onFindSimilar?: () => void;
};

export function GroceryCartItemRow({
  item,
  isLast = false,
  onIncrement,
  onDecrement,
  onRemove,
  onFindSimilar }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const isUnavailable = !item.isAvailable;
  const itemTotalRupees = (item.priceInPaise * item.quantity) / 100;

  return (
    <View>
      <View style={[styles.container, isUnavailable && { opacity: 0.7 }]}>
        {/* Product Thumbnail */}
        <View
          style={[
            styles.imageWrap,
            {
              backgroundColor: theme.colors.warningBorder,
              borderRadius: theme.radii.md },
          ]}
        >
          <Image source={item.imageUrl} style={styles.image} contentFit="contain" />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
            <View style={[styles.vegDotBox, { borderColor: item.isVeg !== false ? theme.colors.primary : theme.colors.danger, marginTop: spacing.xs }]}>
              <View style={[styles.vegDot, { backgroundColor: item.isVeg !== false ? theme.colors.primary : theme.colors.danger }]} />
            </View>
            <ThemedText
              variant="bodyStrong"
              color={isUnavailable ? 'textMuted' : 'text'}
              numberOfLines={2}
              style={[{ flex: 1 }, isUnavailable ? styles.strikethrough : undefined]}
            >
              {item.name}
            </ThemedText>
          </View>

          {item.substitutedFrom && (
            <View style={[styles.subTag, { backgroundColor: theme.colors.successSurface }]}>
              <ThemedText style={[styles.subTagText, { color: theme.colors.primary }]}>SUBSTITUTED</ThemedText>
            </View>
          )}

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs }}>
            <View style={[styles.weightChip, { backgroundColor: theme.colors.surfaceMuted }]}>
              {item.categoryId && ['veg', 'fruit', 'vegetables', 'c1', 'c2'].includes(item.categoryId.toLowerCase()) && (
                <Icon icon={Clock} size="sm" color={theme.colors.textSecondary} style={{ width: 12, height: 12, marginRight: spacing.xs }} />
              )}
              <ThemedText style={[styles.weightChipText, { color: theme.colors.text }]}>
                {item.weightLabel}
              </ThemedText>
            </View>
            <ThemedText variant="caption" style={{ color: theme.colors.steel }}>
              {item.brand || item.name.split(' ')[0]}
            </ThemedText>
          </View>

          <View style={styles.bottomRow}>
            {/* Stepper */}
            {isUnavailable ? (
              <View />
            ) : (
              <View style={[styles.stepper, { borderColor: theme.colors.border }]}>
                <Pressable
                  onPress={onDecrement}
                  hitSlop={6}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    pressed && { backgroundColor: theme.colors.successSurface },
                  ]}
                  accessibilityLabel={`Decrease quantity of ${item.name}`}
                >
                  <Icon icon={Minus} size="sm" color={theme.colors.primary} strokeWidth={2.5} />
                </Pressable>

                <ThemedText
                  variant="bodyStrong"
                  style={{ color: theme.colors.primary, minWidth: 22, textAlign: 'center' }}
                >
                  {item.quantity}
                </ThemedText>

                <Pressable
                  onPress={onIncrement}
                  hitSlop={6}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    pressed && { backgroundColor: theme.colors.successSurface },
                  ]}
                  accessibilityLabel={`Increase quantity of ${item.name}`}
                >
                  <Icon icon={Plus} size="sm" color={theme.colors.primary} strokeWidth={2.5} />
                </Pressable>
              </View>
            )}

            {/* Price */}
            <View style={{ alignItems: 'flex-end' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <ThemedText
                  variant="bodyStrong"
                  color={isUnavailable ? 'textMuted' : 'text'}
                  style={isUnavailable ? styles.strikethrough : undefined}
                >
                  ₹{itemTotalRupees.toLocaleString('en-IN')}
                </ThemedText>
              </View>
              {item.originalPriceInPaise && !isUnavailable && (
                <ThemedText
                  variant="caption"
                  style={{ color: theme.colors.textMuted, textDecorationLine: 'line-through' }}
                >
                  ₹{((item.originalPriceInPaise * item.quantity) / 100).toLocaleString('en-IN')}
                </ThemedText>
              )}
            </View>
          </View>

          {/* Unavailable warning */}
          {isUnavailable && (
            <View style={[styles.unavailableWarning, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
              <View style={styles.warningHeader}>
                <Icon icon={XCircle} size="sm" color={theme.colors.danger} />
                <ThemedText style={[styles.warningTitle, { color: theme.colors.danger }]}>
                  Currently unavailable
                </ThemedText>
              </View>
              <ThemedText style={[styles.warningText, { color: theme.colors.danger }]}>
                This item is out of stock. Find a similar one or remove from cart.
              </ThemedText>
              <View style={styles.warningActions}>
                {onFindSimilar && (
                  <Pressable
                    onPress={onFindSimilar}
                    style={({ pressed }) => [styles.findSubBtn, { backgroundColor: theme.colors.danger, opacity: pressed ? 0.8 : 1 }]}
                    accessibilityLabel={`Find similar to ${item.name}`}
                  >
                    <ThemedText style={[styles.findSubText, { color: theme.colors.textOnDark }]}>Find Substitute</ThemedText>
                  </Pressable>
                )}
                <Pressable
                  onPress={onRemove}
                  style={({ pressed }) => [styles.removeWarnBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.dangerBorder, opacity: pressed ? 0.8 : 1 }]}
                >
                  <ThemedText style={[styles.removeWarnText, { color: theme.colors.danger }]}>Remove</ThemedText>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </View>

      {!isLast && (
        <View style={styles.dashedWrapper}>
          <View style={[styles.dashedLine, { borderColor: theme.colors.border }]} />
        </View>
      )}
    </View>
  );
}

function getStyles(theme: Theme) {
  return StyleSheet.create({
    container: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md, alignItems: 'flex-start' },
  imageWrap: { width: 60, height: 60, alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' },
  image: { width: 50, height: 50 },
  content: { flex: 1, minWidth: 0 },
  strikethrough: { textDecorationLine: 'line-through' },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm, gap: spacing.md },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: radii.md, overflow: 'hidden', height: 30, flexShrink: 0 },
  stepperBtn: { width: 28, height: '100%', alignItems: 'center', justifyContent: 'center' },
  unavailableWarning: { borderRadius: radii.md, borderWidth: 1, padding: spacing.md, marginTop: spacing.md },
  warningHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.xs },
  warningTitle: { fontWeight: '700', fontSize: 14 },
  warningText: { fontSize: 13, fontWeight: '600', lineHeight: 18, marginBottom: spacing.md },
  warningActions: { flexDirection: 'row', gap: spacing.sm },
  findSubBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.sm, alignItems: 'center' },
  findSubText: { fontWeight: '700', fontSize: 12, textAlign: 'center' },
  removeWarnBtn: { borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.sm, alignItems: 'center' },
  removeWarnText: { fontWeight: '700', fontSize: 12, textAlign: 'center' },
  subTag: { alignSelf: 'flex-start', paddingHorizontal: 6, paddingVertical: 2, borderRadius: radii.xs, marginTop: spacing.xs, marginBottom: 2 },
  subTagText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  vegDotBox: { width: 12, height: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', borderRadius: radii.xxs },
  vegDot: { width: 6, height: 6, borderRadius: 3 },
  weightChip: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 6, paddingVertical: 2, borderRadius: radii.xs },
  weightChipText: { fontSize: 10, fontWeight: '700' },
  dashedWrapper: { height: 1.5, overflow: 'hidden' },
  dashedLine: { height: 3, borderWidth: 1.5, borderStyle: 'dashed' } });
}
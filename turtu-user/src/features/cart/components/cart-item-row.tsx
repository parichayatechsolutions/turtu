/**
 * CartItemRow
 *
 * Renders a single cart item with:
 *  - Veg / non-veg indicator dot
 *  - Name + customisation summary
 *  - +/− quantity stepper (hidden when item is unavailable)
 *  - Inline "Item Unavailable" warning with a REMOVE button
 *  - Line-through + dimmed styling when unavailable
 */
import { View, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, Minus, XCircle } from '@/icons';
import { useTheme } from '@/theme';
import type { CartItem } from '@/features/cart/types';

type Props = {
  item: CartItem;
  isLast?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

export function CartItemRow({ item, isLast = false, onIncrement, onDecrement, onRemove }: Props) {
  const theme = useTheme();
  const isUnavailable = !item.isAvailable;
  const itemPriceRupees = (item.priceInPaise * item.quantity) / 100;

  return (
    <View>
      <View
        style={[
          styles.container,
          isUnavailable && styles.unavailableContainer,
        ]}
      >
      <View
        style={[
          styles.vegDot,
          {
            borderColor: isUnavailable
              ? theme.colors.border
              : item.dietType === 'veg'
              ? theme.colors.primary
              : theme.colors.danger,
          },
        ]}
      >
        {item.dietType === 'veg' ? (
          <View
            style={[
              styles.vegInner,
              { backgroundColor: isUnavailable ? theme.colors.border : theme.colors.primary },
            ]}
          />
        ) : (
          // Non-veg triangle — matches the HTML reference exactly
          <View
            style={[
              styles.nonvegTriangle,
              {
                borderBottomColor: isUnavailable
                  ? theme.colors.border
                  : theme.colors.danger,
              },
            ]}
          />
        )}
      </View>

      <View style={styles.content}>
        <ThemedText
          variant="bodyStrong"
          color={isUnavailable ? 'textMuted' : 'text'}
          numberOfLines={2}
          style={isUnavailable ? styles.strikethrough : undefined}
        >
          {item.name}
        </ThemedText>

        {item.customisation ? (
          <ThemedText
            variant="caption"
            color="textMuted"
            style={{ marginTop: 2, lineHeight: 18 }}
          >
            {item.customisation}
          </ThemedText>
        ) : null}

        <View style={styles.bottomRow}>
          {isUnavailable ? (
            // Empty placeholder to keep price aligned right
            <View />
          ) : (
            <View
              style={[
                styles.stepper,
                { borderColor: theme.colors.primary },
              ]}
            >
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

          <ThemedText
            variant="bodyStrong"
            color={isUnavailable ? 'textMuted' : 'text'}
            style={isUnavailable ? styles.strikethrough : undefined}
          >
            ₹{itemPriceRupees.toLocaleString('en-IN')}
          </ThemedText>
        </View>

        {/* Unavailable warning bar */}
        {isUnavailable ? (
          <View
            style={[
              styles.unavailableWarning,
              {
                backgroundColor: theme.colors.dangerSurface,
                borderColor: theme.colors.dangerBorder,
                borderRadius: theme.radii.md,
              },
            ]}
          >
            <Icon icon={XCircle} size="sm" color={theme.colors.danger} />
            <ThemedText
              variant="caption"
              color="danger"
              style={{ flex: 1, lineHeight: 18 }}
            >
              <ThemedText variant="caption" color="danger" style={{ fontWeight: '700' }}>
                Unavailable
              </ThemedText>{' '}
              — Restaurant ran out of stock for this item
            </ThemedText>
            <Pressable
              onPress={onRemove}
              hitSlop={4}
              style={({ pressed }) => [
                styles.removeBtn,
                { backgroundColor: theme.colors.danger, opacity: pressed ? 0.8 : 1 },
              ]}
              accessibilityLabel={`Remove ${item.name} from cart`}
            >
              <ThemedText variant="caption" style={{ color: '#fff', fontWeight: '700' }}>
                REMOVE
              </ThemedText>
            </Pressable>
          </View>
        ) : null}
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

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 12,
  },
  dashedWrapper: {
    height: 1.5,
    overflow: 'hidden',
  },
  dashedLine: {
    height: 3,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  unavailableContainer: {
    opacity: 0.75,
  },
  // Veg indicator — 14×14 box with coloured border
  vegDot: {
    width: 14,
    height: 14,
    borderRadius: 4,
    borderWidth: 1.5,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    flexShrink: 0,
  },
  vegInner: {
    width: 7,
    height: 7,
    borderRadius: 99,
  },
  nonvegTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginBottom: 1,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 12,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 8,
    overflow: 'hidden',
    height: 30,
    flexShrink: 0,
  },
  stepperBtn: {
    width: 28,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unavailableWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    marginTop: 8,
    borderWidth: 1,
  },
  removeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    flexShrink: 0,
  },
});

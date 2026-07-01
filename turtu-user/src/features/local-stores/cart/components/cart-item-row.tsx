/**
 * CartItemRow
 *
 * Renders a single item row inside a store group:
 *  [thumb + veg dot]   Name · Modifiers   [qty stepper]  [₹price]
 *
 * PRD 9.6.2 – inline ± stepper; qty→0 triggers animated removal.
 */
import { View, Pressable, StyleSheet, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, Minus } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import type { CartItem } from '@/features/local-stores/types/cart-types';

type CartItemRowProps = {
  item: CartItem;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  isLast?: boolean;
};

/** Product thumb background colours – match design spec gradient starts. */
const THUMB_BG: Record<CartItem['thumbVariant'], string> = {
  cake:     '#FCE4D6',
  pastry:   '#FFE9A8',
  cookies:  '#FFE9A8',
  bread:    '#F5E6D3',
  coffee:   '#F5E6D3',
  donut:    '#FCE4D6',
  book:     '#C2B5F4',
  fallback: '#F5F5F5',
};

/** Fallback initials when there is no emoji (e.g. book). */
function ThumbContent({ item }: { item: CartItem }) {
  if (item.image) {
    return (
      <Image 
        source={item.image} 
        style={{ width: 44, height: 44, borderRadius: radii.lg }} 
        resizeMode="cover" 
      />
    );
  }
  if (item.thumbVariant === 'fallback') {
    return (
      <ThemedText style={{ fontFamily: 'Fraunces_500Medium', fontSize: 18, fontWeight: '600', color: palette.midnight }}>
        {item.name.charAt(0)}
      </ThemedText>
    );
  }
  return <ThemedText style={{ fontSize: 22 }}>{item.thumbEmoji ?? '🛒'}</ThemedText>;
}

export function CartItemRow({ item, onIncrement, onDecrement, isLast }: CartItemRowProps) {
  const theme = useTheme();
  const opacity = useSharedValue(1);
  const translateX = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  function handleDecrement() {
    if (item.qty <= 1) {
      // animate out first, then call decrement (screen will remove the row)
      opacity.value = withTiming(0, { duration: 220 });
      translateX.value = withTiming(-20, { duration: 220 }, () => {
        runOnJS(onDecrement)(item.id);
      });
    } else {
      onDecrement(item.id);
    }
  }

  const linePriceInPaise = item.unitPriceInPaise * item.qty;
  const priceStr = `₹${(linePriceInPaise / 100).toLocaleString('en-IN')}`;

  return (
    <Animated.View style={[styles.row, isLast && { borderBottomWidth: 0 }, animStyle]}>
      {/* Thumb */}
      <View style={[styles.thumb, { backgroundColor: THUMB_BG[item.thumbVariant] }]}>
        <ThumbContent item={item} />
        {item.isVeg && (
          <View style={[styles.vegDot, { borderColor: theme.colors.primary, backgroundColor: theme.colors.surface }]}>
            <View style={[styles.vegInner, { backgroundColor: theme.colors.primary }]} />
          </View>
        )}
      </View>

      {/* Name + mods */}
      <View style={styles.infoBlock}>
        <ThemedText variant="bodySmallStrong" color="text" numberOfLines={2} style={styles.name}>
          {item.name}
        </ThemedText>
        {item.modifiers ? (
          <ThemedText variant="micro" color="textSecondary" style={styles.mods} numberOfLines={2}>
            {item.modifiers}
          </ThemedText>
        ) : null}

        {/* Bottom row: stepper + price */}
        <View style={styles.bottomRow}>
          {/* Qty stepper */}
          <View style={[styles.stepper, { borderColor: theme.colors.primary }]}>
            <Pressable
              onPress={handleDecrement}
              style={({ pressed }) => [styles.stepBtn, pressed && { backgroundColor: theme.colors.successSurface }]}
              hitSlop={4}
              accessibilityLabel={`Decrease quantity of ${item.name}`}
            >
              <Icon icon={Minus} size={12} color={theme.colors.primary} strokeWidth={2.5} />
            </Pressable>
            <ThemedText style={[styles.qtyNum, { color: theme.colors.primary }]}>
              {item.qty}
            </ThemedText>
            <Pressable
              onPress={() => onIncrement(item.id)}
              style={({ pressed }) => [styles.stepBtn, pressed && { backgroundColor: theme.colors.successSurface }]}
              hitSlop={4}
              accessibilityLabel={`Increase quantity of ${item.name}`}
            >
              <Icon icon={Plus} size={12} color={theme.colors.primary} strokeWidth={2.5} />
            </Pressable>
          </View>

          {/* Line price */}
          <ThemedText style={[styles.price, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
            {priceStr}
          </ThemedText>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: StyleSheet.hairlineWidth * 2,
    borderBottomColor: '#E1E4EC',
    borderStyle: 'dashed',
  },
  thumb: {
    width: 44,
    height: 44,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    position: 'relative',
  },
  vegDot: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 12,
    height: 12,
    borderRadius: 2,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  vegInner: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  infoBlock: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    marginBottom: 2,
    lineHeight: 17,
  },
  mods: {
    marginBottom: spacing.xs,
    lineHeight: 13,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.pill,
    padding: 2,
  },
  stepBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyNum: {
    minWidth: 18,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 0,
  },
});

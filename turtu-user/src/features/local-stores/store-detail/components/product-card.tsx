import { TouchableOpacity, StyleSheet, View, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus, Minus, Star } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreProduct, ProductCategory } from '@/features/local-stores/types';

// Background gradient presets per category (matches HTML mockup)
// Removed global CATEGORY_BG, moved into component

type ProductCardProps = {
  product: StoreProduct;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  onProductPress?: (product: StoreProduct) => void;
};

export function ProductCard({ product, qty, onAdd, onRemove, onProductPress }: ProductCardProps) {
  const theme = useTheme();

  const FALLBACK_EMOJIS: Record<ProductCategory | 'default', string> = {
    cake: '🎂',
    pastry: '🥐',
    cookies: '🍪',
    bread: '🍞',
    coffee: '☕',
    donut: '🍩',
    books: '📚',
    default: '🍽',
  };

  const CATEGORY_BG: Record<ProductCategory | 'default', string> = {
    cake: theme.colors.bgCake,
    pastry: theme.colors.bgPastry,
    cookies: theme.colors.bgCookies,
    bread: theme.colors.bgBread,
    coffee: theme.colors.bgCoffee,
    donut: theme.colors.bgDonut,
    books: theme.colors.surfaceMuted,
    default: theme.colors.surfaceMuted,
  };

  const bgGradient = CATEGORY_BG[product.category] || CATEGORY_BG.default;
  const isInCart = qty > 0;
  const isOos = product.isOutOfStock;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onProductPress?.(product)}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          ...theme.shadows.card,
          elevation: 0,
          borderWidth: 1,
          borderColor: theme.colors.border,
          opacity: isOos ? 0.7 : 1,
        },
      ]}
    >
      {/* Product image / emoji area */}
      <View
        style={[
          styles.productImg,
          !product.image ? { backgroundColor: bgGradient } : null,
          !product.hasImage ? styles.productImgFallback : null,
          isOos && { overflow: 'hidden' },
        ]}
      >
        {product.image ? (
          <Image source={product.image} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        ) : product.hasImage ? (
          <ThemedText style={styles.productEmoji}>{product.emoji ?? '🛍️'}</ThemedText>
        ) : (
          <>
            <View style={[styles.fallbackLogo, { backgroundColor: theme.colors.surface }]}>
              <ThemedText
                style={[styles.fallbackInitial, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}
              >
                M
              </ThemedText>
            </View>
            <ThemedText style={[styles.fallbackLabel, { color: theme.colors.textSecondary }]}>
              MAGNOLIA
            </ThemedText>
          </>
        )}

        {/* Out-of-stock overlay */}
        {isOos && (
          <View style={[styles.oosOverlay, { backgroundColor: theme.palette.whiteOverlay85 }]}>
            <ThemedText style={[styles.oosText, { color: theme.colors.danger }]}>
              OUT OF STOCK
            </ThemedText>
          </View>
        )}

        {/* Veg mark */}
        <View
          style={[
            styles.vegMark,
            { borderColor: product.isVeg ? theme.colors.primary : theme.colors.danger },
          ]}
        >
          <View
            style={[
              styles.vegDot,
              { backgroundColor: product.isVeg ? theme.colors.primary : theme.colors.danger },
            ]}
          />
        </View>

        {/* Bestseller ribbon */}
        {product.isBestseller && (
          <View
            style={[styles.ribbon, { backgroundColor: theme.colors.secondary }]}
          >
            <ThemedText style={[styles.ribbonText, { color: theme.colors.accent }]}>
              ★ BESTSELLER
            </ThemedText>
          </View>
        )}
      </View>

      {/* Product body */}
      <View style={styles.productBody}>
        <ThemedText
          variant="bodyStrong"
          style={[styles.productName, { color: theme.colors.text }]}
          numberOfLines={2}
        >
          {product.name}
        </ThemedText>

        {product.rating !== null && (
          <View style={styles.productRatingRow}>
            <Icon icon={Star} size={10} color="warning" fill={theme.colors.warning} />
            <ThemedText
              variant="captionStrong"
              style={{ color: theme.colors.text, fontSize: 10 }}
            >
              {product.rating.toFixed(1)}
            </ThemedText>
            <ThemedText
              variant="caption"
              style={{ color: theme.colors.textSecondary, fontSize: 10 }}
            >
              ({product.reviewCount})
            </ThemedText>
          </View>
        )}

        <View style={styles.priceRow}>
          <ThemedText
            style={[
              styles.price,
              { fontFamily: theme.fontFamilies.display, color: theme.colors.text },
            ]}
          >
            ₹{product.priceInPaise / 100}
          </ThemedText>

          {isOos ? (
            <View
              style={[
                styles.addBtn,
                styles.addBtnDisabled,
                { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
              ]}
            >
              <ThemedText
                variant="label"
                style={{ color: theme.colors.textSecondary, fontSize: 10 }}
              >
                SOLD OUT
              </ThemedText>
            </View>
          ) : isInCart ? (
            <View style={[styles.addBtn, styles.addBtnAdded, { backgroundColor: theme.colors.primary }]}>
              <TouchableOpacity onPress={onRemove} hitSlop={8}>
                <Icon icon={Minus} size={12} color="textOnDark" />
              </TouchableOpacity>
              <ThemedText
                variant="captionStrong"
                style={{ color: theme.colors.textOnDark, fontSize: 12, minWidth: 14, textAlign: 'center' }}
              >
                {qty}
              </ThemedText>
              <TouchableOpacity onPress={onAdd} hitSlop={8}>
                <Icon icon={Plus} size={12} color="textOnDark" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onAdd}
              style={[
                styles.addBtn,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.primary,
                },
              ]}
            >
              <ThemedText
                variant="labelStrong"
                style={{ color: theme.colors.primary, fontSize: 10, letterSpacing: 0.5, marginLeft: 2 }}
              >
                ADD
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47.5%',
    borderRadius: 14,
    overflow: 'hidden',
  },
  productImg: {
    width: '100%',
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  productImgFallback: {
    // border removed
  },
  productEmoji: {
    fontSize: 50,
  },
  fallbackLogo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 8,
    elevation: 2,
  },
  fallbackInitial: {
    fontSize: 22,
    fontWeight: '600',
  },
  fallbackLabel: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.06,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  oosOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oosText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.06,
    textTransform: 'uppercase',
  },
  vegMark: {
    position: 'absolute',
    top: 6,
    left: 6,
    width: 14,
    height: 14,
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  vegDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  ribbon: {
    position: 'absolute',
    top: 6,
    right: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 2,
  },
  ribbonText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.06,
  },
  productBody: {
    padding: 10,
  },
  productName: {
    fontSize: 12.5,
    lineHeight: 16,
    marginBottom: 6,
    minHeight: 32,
  },
  productRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  addBtn: {
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addBtnAdded: {
    gap: 6,
    paddingHorizontal: 8,
    borderWidth: 0,
  },
  addBtnDisabled: {
    borderWidth: 1.5,
  },
});

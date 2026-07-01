import { View, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Stack, Row } from '@/components/layout';
import { GroceryItem } from '@/features/grocery/types/index';
import { Icon, Plus, Minus, Star } from '@/icons';

interface GroceryProductCardProps {
  item: GroceryItem;
  quantityInCart: number;
  variant?: 'carousel' | 'grid' | 'list';
  onAdd: (item: GroceryItem) => void;
  onRemove: (item: GroceryItem) => void;
  onPress?: (item: GroceryItem) => void;
}


export function GroceryProductCard({ item, quantityInCart, variant = 'carousel', onAdd, onRemove, onPress }: GroceryProductCardProps) {
  const theme = useTheme();

  const discountBadge = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : null;

  const getCategoryGradient = (categoryId?: string): [string, string] => {
    switch (categoryId) {
      case 'c3': // Dairy
        return [theme.colors.warningSurface, theme.colors.warningBorder];
      case 'c2': // Veg
        return [theme.colors.successSurface, theme.colors.successBorder];
      case 'c6': // Pantry
        return [theme.colors.surfaceMuted, theme.colors.border];
      case 'c8': // Beverage
        return [theme.colors.infoSurface, theme.colors.infoBorder];
      case 'c4': // Bakery
        return [theme.colors.warningSurface, theme.colors.warningBorder];
      case 'c1': // Fruits
        return [theme.colors.warningSurface, theme.colors.accent];
      case 'c7': // Snacks
        return [theme.colors.dangerSurface, theme.colors.dangerBorder];
      default:
        return [theme.colors.surfaceMuted, theme.colors.border];
    }
  };

  const gradientColors = getCategoryGradient(item.categoryId);

  const isList = variant === 'list';
  const isGrid = variant === 'grid';

  const containerStyle = isList ? {
    width: '100%' as const,
    flexDirection: 'row' as const,
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    marginBottom: theme.spacing.md,
    overflow: 'hidden' as const,
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    opacity: item.oos ? 0.55 : 1,
  } : {
    width: (isGrid ? '48%' : 130) as any,
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    marginRight: isGrid ? 0 : theme.spacing.md,
    marginBottom: isGrid ? theme.spacing.md : 0,
    overflow: 'hidden' as const,
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    opacity: item.oos ? 0.55 : 1,
  };

  const imageContainerStyle = isList ? {
    width: 88,
    height: 88,
    margin: 10,
    borderRadius: 10,
    overflow: 'hidden' as const,
    position: 'relative' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  } : {
    width: '100%' as any,
    height: 100,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    position: 'relative' as const,
  };

  return (
    <Pressable onPress={() => onPress?.(item)} style={containerStyle}>
      {/* Product Image Section */}
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={imageContainerStyle}
      >
        <Image source={item.imageUrl} style={{ width: isList ? 60 : 80, height: isList ? 60 : 80 }} contentFit="contain" />

        {discountBadge && (
          <View style={{ position: 'absolute', top: 6, left: 6, backgroundColor: theme.colors.danger, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
            <ThemedText variant="label" style={{ color: theme.colors.textOnDark, fontSize: 9, fontWeight: '700', letterSpacing: 0.4 }}>{discountBadge}% OFF</ThemedText>
          </View>
        )}
        
        {!isList && item.lowStock && !item.oos && (
          <View style={{ position: 'absolute', top: 6, right: 6, backgroundColor: theme.colors.warning, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3, shadowColor: theme.colors.text, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 2 }}>
            <ThemedText variant="label" style={{ color: theme.colors.surface, fontSize: 8, fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase' }}>Only {item.lowStock} left</ThemedText>
          </View>
        )}

        {!isList && item.fresh && !item.oos && (
          <Row align="center" style={{ position: 'absolute', bottom: 6, left: 6, backgroundColor: theme.colors.successSurface, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3, borderColor: theme.colors.successBorder, borderWidth: 1 }}>
            <Icon icon={Plus} size="sm" color="success" style={{ width: 8, height: 8, marginRight: 2 }} />
            <ThemedText variant="label" style={{ color: theme.colors.success, fontSize: 8, fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase' }}>Fresh</ThemedText>
          </Row>
        )}
        
        {item.oos && (
          <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.85)', alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ backgroundColor: theme.colors.surface, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 100, borderColor: theme.colors.dangerBorder, borderWidth: 1 }}>
              <ThemedText variant="label" style={{ color: theme.colors.danger, fontSize: 9, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' }}>{isList ? 'OOS' : 'Out of stock'}</ThemedText>
            </View>
          </View>
        )}


      </LinearGradient>

      {/* Product Body */}
      <View style={isList ? { flex: 1, padding: 10, paddingLeft: 0, justifyContent: 'space-between' } : { padding: 8, paddingHorizontal: 10, paddingBottom: 10, flex: 1, justifyContent: 'space-between' }}>
        <View>
          <Row align="flex-start" style={{ marginBottom: 4 }}>
            <View style={{ width: 12, height: 12, borderRadius: 3, borderWidth: 1.2, borderColor: item.isVeg === false ? theme.colors.danger : theme.colors.primary, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', marginTop: 2, marginRight: 5, flexShrink: 0 }}>
              {item.isVeg !== false && <View style={{ width: 5, height: 5, backgroundColor: theme.colors.primary, borderRadius: 5 }} />}
              {item.isVeg === false && <View style={{ width: 0, height: 0, backgroundColor: 'transparent', borderLeftWidth: 3, borderRightWidth: 3, borderBottomWidth: 6, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: theme.colors.danger, marginBottom: 1 }} />}
            </View>
            <ThemedText variant="bodyStrong" style={{ fontSize: isList ? 13 : 12, lineHeight: 16, flex: 1 }} numberOfLines={2}>
              {item.name}
            </ThemedText>
          </Row>
          
          <Row align="center">
            <ThemedText variant="caption" style={{ fontSize: isList ? 11 : 10, color: theme.colors.textSecondary, marginBottom: isList ? 4 : 6, lineHeight: 16 }}>
              {item.weight}
            </ThemedText>
            {isList && item.rating && (
              <>
                <ThemedText variant="caption" style={{ fontSize: 11, color: theme.colors.textSecondary, marginBottom: 4 }}> · </ThemedText>
                <Row align="center" style={{ marginBottom: 4, transform: [{ translateY: -1 }] }}>
                  <Icon icon={Star} color="success" size={10} fill={theme.colors.success} style={{ marginRight: 2 }} />
                  <ThemedText variant="caption" style={{ fontSize: 11, color: theme.colors.textSecondary }}>
                    {item.rating} ({((item.ratingCount || 0) / 1000).toFixed(1)}k)
                  </ThemedText>
                </Row>
              </>
            )}
            {isList && item.lowStock && !item.oos && (
              <ThemedText variant="caption" style={{ fontSize: 11, color: theme.colors.warning, marginBottom: 4 }}> · Only {item.lowStock} left</ThemedText>
            )}
          </Row>
          
          {!isList && item.rating && (
            <Row align="center" gap="xs" style={{ marginBottom: 8 }}>
              <Row align="center" style={{ backgroundColor: theme.colors.successSurface, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4 }}>
                <Icon icon={Star} color="success" size={10} fill={theme.colors.success} style={{ marginRight: 3 }} />
                <ThemedText variant="label" style={{ color: theme.colors.success, fontSize: 10, fontWeight: '700' }}>{item.rating}</ThemedText>
              </Row>
              <ThemedText variant="caption" style={{ fontSize: 10, color: theme.colors.textSecondary }}>({((item.ratingCount || 0) / 1000).toFixed(1)}k)</ThemedText>
            </Row>
          )}
        </View>

        <Row align="center" justify="space-between" style={{ marginTop: 'auto' }}>
          <View style={{ flexShrink: 1, paddingRight: 4 }}>
            <ThemedText variant="bodyStrong" style={{ fontSize: isList ? 14 : 12, lineHeight: 16 }} numberOfLines={1} adjustsFontSizeToFit>
              ₹{item.price}
              {isList && item.originalPrice && (
                <ThemedText variant="caption" style={{ fontSize: 11, color: theme.colors.textSecondary, textDecorationLine: 'line-through' }}>
                  {' '}₹{item.originalPrice}
                </ThemedText>
              )}
            </ThemedText>
            {!isList && item.originalPrice && (
              <ThemedText variant="caption" style={{ fontSize: 10, color: theme.colors.textSecondary, textDecorationLine: 'line-through' }}>
                ₹{item.originalPrice}
              </ThemedText>
            )}
          </View>
          
          {/* Add / Qty for all variants, or Notify for OOS */}
          {item.oos ? (
            <Pressable style={{ height: 28, width: 64, backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border, borderWidth: 1.5, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
              <ThemedText variant="label" style={{ color: theme.colors.textSecondary, fontSize: 10, fontWeight: '700', textTransform: 'uppercase' }}>Notify</ThemedText>
            </Pressable>
          ) : (
            quantityInCart === 0 ? (
              <Pressable onPress={() => onAdd(item)} style={{ height: 28, width: 64, backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderWidth: 1.5, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText variant="label" style={{ color: theme.colors.primary, fontSize: 11, fontWeight: '700', textTransform: 'uppercase' }}>ADD</ThemedText>
              </Pressable>
            ) : (
              <Row align="center" style={{ height: 28, width: 64, backgroundColor: theme.colors.surface, borderColor: theme.colors.primary, borderWidth: 1, borderRadius: 8 }}>
                <Pressable onPress={() => onRemove(item)} style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon icon={Minus} size="sm" color="primary" style={{ width: 12, height: 12 }} />
                </Pressable>
                <ThemedText variant="bodyStrong" style={{ color: theme.colors.primary, fontSize: 11, textAlign: 'center' }}>
                  {quantityInCart}
                </ThemedText>
                <Pressable onPress={() => onAdd(item)} style={{ flex: 1, height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon icon={Plus} size="sm" color="primary" style={{ width: 12, height: 12 }} />
                </Pressable>
              </Row>
            )
          )}
        </Row>
      </View>
    </Pressable>
  );
}

interface GroceryProductCarouselProps {
  title: React.ReactNode;
  items: GroceryItem[];
  cartItems: Record<string, number>;
  onAdd: (item: GroceryItem) => void;
  onRemove: (item: GroceryItem) => void;
  onPressItem?: (item: GroceryItem) => void;
}

export function GroceryProductCarousel({ title, items, cartItems, onAdd, onRemove, onPressItem }: GroceryProductCarouselProps) {
  const theme = useTheme();

  return (
    <Stack gap="md">
      <Row justify="space-between" align="center" style={{ paddingHorizontal: theme.spacing.lg }}>
        <ThemedText variant="h2">{title}</ThemedText>
      </Row>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.md }}>
        {items.map(item => (
          <GroceryProductCard
            key={item.id}
            item={item}
            quantityInCart={cartItems[item.id] || 0}
            onAdd={onAdd}
            onRemove={onRemove}
            onPress={onPressItem}
          />
        ))}
      </ScrollView>
    </Stack>
  );
}

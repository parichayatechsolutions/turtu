import React from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, ShieldCheck, Thermometer, Info, Snowflake } from '@/icons';
import { GroceryItem, ProductVariant, ProductDetail } from '@/features/grocery/types';
import { useToast } from '@/components/ui/toast';

interface GroceryProductHeaderProps {
  product: GroceryItem;
  currentVariant: ProductVariant;
  variants: ProductVariant[];
  activeVariant: string;
  onSelectVariant: (id: string) => void;
  isOos: boolean;
}

export function GroceryProductHeader({
  product,
  currentVariant,
  variants,
  activeVariant,
  onSelectVariant,
  isOos
}: GroceryProductHeaderProps) {
  const theme = useTheme();
  const toast = useToast();

  return (
    <>
      {/* 3. HEADER CARD */}
      <View style={[styles.headerCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
        <Row align="center" gap="xs" style={{ marginBottom: 6 }}>
          <ThemedText variant="label" style={{ color: theme.colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            By <ThemedText variant="labelStrong" style={{ color: theme.colors.text }}>{product.brand || 'LocalBites'}</ThemedText>
          </ThemedText>
          <ThemedText variant="label" style={{ color: theme.colors.border }}>·</ThemedText>
          <ThemedText variant="label" style={{ color: theme.colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>{product.subcat || 'Grocery'}</ThemedText>
        </Row>

        <Row align="flex-start" gap="sm" style={{ marginBottom: 8 }}>
          <View style={[styles.vegDotContainer, { borderColor: product.isVeg === false ? theme.colors.danger : theme.colors.primary }]}>
            {product.isVeg !== false && <View style={[styles.vegDot, { backgroundColor: theme.colors.primary }]} />}
            {product.isVeg === false && <View style={[styles.nonVegTriangle, { borderBottomColor: theme.colors.danger }]} />}
          </View>
          <ThemedText variant="h1" style={{ flex: 1, fontFamily: theme.typography.display.fontFamily, fontSize: 22, lineHeight: 26, letterSpacing: -0.2 }}>
            {product.name}
          </ThemedText>
        </Row>

        <ThemedText variant="body" style={{ color: theme.colors.textSecondary, marginBottom: 10, fontSize: 13 }}>
          {currentVariant.weight} · Pasteurized
        </ThemedText>

        <Row align="center" gap="sm" style={[styles.ratingRow, { borderBottomColor: theme.colors.border }]}>
          <Row align="center" gap="xs" style={[styles.ratingBadge, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Star} color="success" size={10} fill={theme.colors.success} />
            <ThemedText variant="labelStrong" style={{ color: theme.colors.success, fontSize: 13 }}>{product.rating || '4.6'}</ThemedText>
          </Row>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{((product.ratingCount || 12400)/1000).toFixed(1)}k</ThemedText> reviews
          </ThemedText>
          <ThemedText variant="caption" style={{ marginLeft: 'auto', color: theme.colors.textSecondary }}>★ Bestseller</ThemedText>
        </Row>

        <Row align="center" gap="sm" style={{ marginTop: 10, flexWrap: 'wrap' }}>
          <ThemedText variant="h1" style={{ fontFamily: theme.typography.display.fontFamily, fontSize: 26, lineHeight: 28 }}>
            ₹{currentVariant.price}
          </ThemedText>
          {currentVariant.oldPrice && (
            <ThemedText variant="body" style={{ textDecorationLine: 'line-through', color: theme.colors.textSecondary }}>
              ₹{currentVariant.oldPrice}
            </ThemedText>
          )}
          {currentVariant.discount ? (
            <View style={[styles.discountBadge, { backgroundColor: theme.colors.successSurface }]}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.success, fontSize: 11 }}>{currentVariant.discount}% OFF</ThemedText>
            </View>
          ) : null}
          <ThemedText variant="caption" style={{ marginLeft: 'auto', color: theme.colors.textSecondary, fontSize: 10 }}>
            Incl. all taxes
          </ThemedText>
        </Row>
      </View>

      {/* 4. VARIANTS */}
      <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
        <ThemedText variant="label" style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Choose pack size</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingTop: 8 }}>
          {variants.map(variant => {
            const isSelected = activeVariant === variant.id;
            const vOos = variant.stock === 0;
            return (
              <Pressable 
                key={variant.id} 
                onPress={() => onSelectVariant(variant.id)}
                style={[
                  styles.variantCard,
                  { borderColor: isSelected ? theme.colors.primary : theme.colors.border },
                  isSelected && { backgroundColor: theme.colors.successSurface },
                  vOos && { opacity: 0.3, backgroundColor: theme.colors.surfaceMuted }
                ]}
              >
                {variant.best && (
                  <View style={[styles.bestTag, { backgroundColor: theme.colors.warning }]}>
                    <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, fontSize: 8 }}>Best</ThemedText>
                  </View>
                )}
                <ThemedText variant="bodyStrong" style={{ fontSize: 12, marginBottom: 2, color: isSelected ? theme.colors.primaryHover : theme.colors.text }}>{variant.weight}</ThemedText>
                <ThemedText variant="captionStrong" style={{ color: theme.colors.textSecondary }}>₹{variant.price}</ThemedText>
                {variant.stock > 0 && variant.stock <= 5 && (
                  <ThemedText variant="label" style={{ fontSize: 9, color: theme.colors.warning, marginTop: 2, textTransform: 'uppercase' }}>Only {variant.stock} left</ThemedText>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 5. INFO CHIPS */}
      <Row style={{ flexWrap: 'wrap', gap: 6, paddingHorizontal: 12, marginTop: 12 }}>
        <Pressable onPress={() => toast.show('Maintained at 4°C', 'info')}>
          <Row align="center" gap="xs" style={[styles.infoChip, { backgroundColor: theme.colors.infoSurface, borderColor: theme.colors.infoBorder }]}>
            <Icon icon={Snowflake} size="sm" color="info" style={{ width: 12, height: 12 }} />
            <ThemedText variant="label" style={{ color: theme.colors.info, fontSize: 11, textTransform: 'none' }}>Cold-chain delivery</ThemedText>
          </Row>
        </Pressable>
        {product.fresh && activeVariant !== '1kg' && (
          <Pressable onPress={() => toast.show('Best before 3 days', 'success')}>
            <Row align="center" gap="xs" style={[styles.infoChip, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
              <Icon icon={ShieldCheck} size="sm" color="success" style={{ width: 12, height: 12 }} />
              <ThemedText variant="label" style={{ color: theme.colors.success, fontSize: 11, textTransform: 'none' }}>Fresh today</ThemedText>
            </Row>
          </Pressable>
        )}
        <Pressable onPress={() => toast.show('FSSAI Lic. No. 12345678901234', 'warning')}>
          <Row align="center" gap="xs" style={[styles.infoChip, { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warningBorder }]}>
            <Icon icon={ShieldCheck} size="sm" color="warning" style={{ width: 12, height: 12 }} />
            <ThemedText variant="label" style={{ color: theme.colors.warning, fontSize: 11, textTransform: 'none' }}>FSSAI Verified</ThemedText>
          </Row>
        </Pressable>
      </Row>

      {/* 6. URGENCY / OOS */}
      {isOos ? (
        <Row align="flex-start" gap="sm" style={[styles.oosBanner, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
          <View style={[styles.urgencyIcon, { backgroundColor: theme.colors.danger }]}>
            <Icon icon={Info} size="sm" color="surface" />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.danger, fontSize: 13, marginBottom: 2 }}>Currently unavailable</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.danger, fontSize: 11 }}>Get notified the moment we restock or browse similar items below.</ThemedText>
          </View>
        </Row>
      ) : currentVariant.stock <= 5 ? (
        <LinearGradient colors={[theme.colors.warningSurface, theme.colors.warningBorder]} start={{x:0, y:0}} end={{x:1, y:0}} style={styles.urgencyStrip}>
          <Row align="center" gap="sm">
            <View style={[styles.urgencyIcon, { backgroundColor: 'rgba(0,0,0,0.15)' }]}>
              <Icon icon={Thermometer} size="sm" color="text" />
            </View>
            <ThemedText variant="caption" style={{ flex: 1, color: theme.colors.text, fontSize: 12 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text, fontSize: 12 }}>Only {currentVariant.stock} left</ThemedText> · Order soon, this item is moving fast in your area
            </ThemedText>
          </Row>
        </LinearGradient>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    marginHorizontal: 12,
    marginTop: -20,
    borderRadius: 20,
    padding: 16,
    paddingBottom: 14,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 4,
    zIndex: 5,
  },
  vegDotContainer: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  vegDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  nonVegTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  ratingRow: {
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  ratingBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  sectionCard: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 10,
  },
  variantCard: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 96,
  },
  bestTag: {
    position: 'absolute',
    top: -7,
    right: -2,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3,
  },
  infoChip: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  urgencyStrip: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  urgencyIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  oosBanner: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
  },
});

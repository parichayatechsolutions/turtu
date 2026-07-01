import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon, ArrowRight, Star } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useRouter } from 'expo-router';
import type { ProductDetail, Variant } from '@/features/local-stores/types';

type Props = {
  product: ProductDetail;
  selectedVariant: Variant;
  isEggless: boolean;
};

export function ProductInfoCard({ product, selectedVariant, isEggless }: Props) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();

  const currentPrice = selectedVariant.priceInPaise + (isEggless ? product.egglessSurchargeInPaise : 0);

  let computedOldPrice = product.oldPriceInPaise;
  if (product.discountTag && product.discountTag.includes('%')) {
    const match = product.discountTag.match(/(\d+)%/);
    if (match) {
      const discountPercent = parseInt(match[1], 10);
      computedOldPrice = Math.round(currentPrice / (1 - discountPercent / 100));
    }
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
      <TouchableOpacity 
        activeOpacity={0.8} 
        style={[styles.storeLink, { backgroundColor: theme.colors.background }]}
        onPress={() => {
          router.push(`/store-listing/store/${product.storeId}` as any);
        }}
      >
        <View style={[styles.storeLinkEmoji, { backgroundColor: theme.colors.bgCake }]}>
          <ThemedText style={{ fontSize: 12 }}>{product.storeEmoji}</ThemedText>
        </View>
        <ThemedText variant="caption" style={styles.storeLinkName}>{product.storeName}</ThemedText>
        <Icon icon={ArrowRight} size={14} color="textMuted" />
      </TouchableOpacity>

      <Row align="flex-start" gap="sm" style={styles.nameRow}>
        <View style={[styles.vegMark, { borderColor: product.isVeg ? theme.colors.success : theme.colors.danger }]}>
          <View style={[styles.vegMarkInner, { backgroundColor: product.isVeg ? theme.colors.success : theme.colors.danger }]} />
        </View>
        <ThemedText variant="h1" style={styles.productName}>{product.name}</ThemedText>
      </Row>

      <Row align="center" gap="sm" style={styles.ratingRow}>
        <View style={[styles.ratingPill, { backgroundColor: theme.colors.primary }]}>
          <Icon icon={Star} size={12} color="transparent" fill="white" />
          <ThemedText variant="label" style={{ fontWeight: '700', color: 'white', marginLeft: 2 }}>
            {product.rating}
          </ThemedText>
        </View>
        <ThemedText variant="small" color="textSecondary">
          <ThemedText variant="small" style={{ fontWeight: '700' }}>{product.ratingCount} ratings</ThemedText> for this product
        </ThemedText>
      </Row>

      <View style={[styles.priceRow, { borderTopColor: theme.colors.border }]}>
        <Row align="baseline" gap="sm">
          <ThemedText variant="display" style={styles.priceCurrent}>
            ₹{(currentPrice / 100).toFixed(0)}
          </ThemedText>
          {computedOldPrice > 0 && (
            <ThemedText variant="body" color="textSecondary" style={styles.priceOld}>
              ₹{(computedOldPrice / 100).toFixed(0)}
            </ThemedText>
          )}
          {product.discountTag && (
            <View style={[styles.discountTag, { backgroundColor: theme.colors.successSurface }]}>
              <ThemedText variant="label" style={[styles.discountText, { color: theme.colors.primaryHover }]}>{product.discountTag}</ThemedText>
            </View>
          )}
        </Row>
        <ThemedText variant="caption" color="textSecondary" style={styles.priceUnit}>
          {selectedVariant.weight} · {selectedVariant.serves}{isEggless ? ' · eggless' : ''}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    borderRadius: 18,
    padding: 16,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  storeLink: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingLeft: 6,
    paddingRight: 10,
    borderRadius: 100,
    marginBottom: 8,
  },
  storeLinkEmoji: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeLinkName: {
    fontWeight: '700',
  },
  nameRow: {
    marginBottom: 6,
  },
  vegMark: {
    width: 16,
    height: 16,
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  vegMarkInner: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  productName: {
    flex: 1,
    lineHeight: 28,
  },
  ratingRow: {
    marginBottom: 12,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  priceCurrent: {
    fontSize: 30,
    fontWeight: '600',
    lineHeight: 34,
  },
  priceOld: {
    textDecorationLine: 'line-through',
  },
  discountTag: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  discountText: {
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  priceUnit: {
    fontWeight: '600',
  },
});

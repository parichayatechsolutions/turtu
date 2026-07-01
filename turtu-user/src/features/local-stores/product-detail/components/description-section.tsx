import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Card, Row } from '@/components/layout';
import { Icon, AlertTriangle } from '@/icons';
import type { ProductDetail, Variant } from '@/features/local-stores/types';

type Props = {
  product: ProductDetail;
  selectedVariant: Variant;
  isEggless: boolean;
};

export function DescriptionSection({ product, selectedVariant, isEggless }: Props) {
  const theme = useTheme();

  return (
    <Card style={[styles.card, { shadowColor: theme.colors.text }]}>
      <ThemedText variant="h3" style={[styles.header, { fontFamily: theme.fontFamilies.display }]}>
        About this <ThemedText variant="h3" color="primary" style={{ fontFamily: theme.fontFamilies.displayItalic }}>cake</ThemedText>
      </ThemedText>

      <ThemedText style={[styles.descText, { color: theme.colors.textSecondary }]}>
        <ThemedText style={{ fontWeight: '700', color: theme.colors.text, fontSize: 12.5 }}>Magnolia's signature Red Velvet Cake</ThemedText>
        {' — soft, moist sponge with a vibrant cocoa hue, layered with rich cream cheese frosting. Made fresh on the day of delivery using '}
        <ThemedText style={{ fontWeight: '700', color: theme.colors.text, fontSize: 12.5 }}>premium imported chocolate and locally-sourced dairy</ThemedText>.
      </ThemedText>

      <View style={styles.metaGrid}>
        <View style={[styles.metaCell, { backgroundColor: theme.colors.surfaceMuted }]}>
          <ThemedText variant="label" style={styles.metaLabel}>SHELF LIFE</ThemedText>
          <ThemedText style={styles.metaValue}>{product.shelfLife}</ThemedText>
        </View>
        <View style={[styles.metaCell, { backgroundColor: theme.colors.surfaceMuted }]}>
          <ThemedText variant="label" style={styles.metaLabel}>TYPE</ThemedText>
          <ThemedText style={styles.metaValue}>{product.productType}</ThemedText>
        </View>
        <View style={[styles.metaCell, { backgroundColor: theme.colors.surfaceMuted }]}>
          <ThemedText variant="label" style={styles.metaLabel}>WEIGHT</ThemedText>
          <ThemedText style={styles.metaValue}>{selectedVariant.weight}</ThemedText>
        </View>
        <View style={[styles.metaCell, { backgroundColor: theme.colors.surfaceMuted }]}>
          <ThemedText variant="label" style={styles.metaLabel}>SERVES</ThemedText>
          <ThemedText style={styles.metaValue}>{selectedVariant.serves}</ThemedText>
        </View>
      </View>

      <Row 
        align="flex-start" 
        gap="sm" 
        style={[
          styles.allergenRow, 
          { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warningBorder }
        ]}
      >
        <Icon icon={AlertTriangle} size="sm" color="warning" style={{ marginTop: 2 }} />
        <ThemedText style={styles.allergenText}>
          <ThemedText style={{ fontWeight: '700' }}>Contains:</ThemedText> {isEggless ? product.allergenWarningEggless : product.allergenWarning}. Made in a kitchen handling all major allergens.
        </ThemedText>
      </Row>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    fontWeight: '700',
    marginBottom: 10,
  },
  descText: {
    fontSize: 13.5,
    lineHeight: 22,
    marginBottom: 14,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaCell: {
    flexBasis: '48%',
    flexGrow: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  metaLabel: {
    fontSize: 10,
    letterSpacing: 0.6,
    marginBottom: 2,
    fontWeight: '600',
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  allergenRow: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 10,
  },
  allergenText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
});

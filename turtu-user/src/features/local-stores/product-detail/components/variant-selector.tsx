import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Card, Row, Stack } from '@/components/layout';
import type { Variant } from '@/features/local-stores/types';

type Props = {
  variants: Variant[];
  selectedVariantId: string;
  onSelect: (id: string) => void;
};

export function VariantSelector({ variants, selectedVariantId, onSelect }: Props) {
  const theme = useTheme();

  return (
    <Card style={[styles.card, { shadowColor: theme.colors.text }]}>
      <Row align="center" style={styles.header}>
        <ThemedText variant="h3" style={{ fontFamily: theme.fontFamilies.display }}>
          Choose <ThemedText variant="h3" color="primary" style={{ fontFamily: theme.fontFamilies.displayItalic }}>size</ThemedText>
        </ThemedText>
        <View style={[styles.requiredPill, { backgroundColor: theme.colors.dangerSurface }]}>
          <ThemedText variant="label" style={[styles.requiredText, { color: theme.colors.danger }]}>REQUIRED</ThemedText>
        </View>
      </Row>

      <Stack gap="sm">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <TouchableOpacity 
              key={variant.id} 
              activeOpacity={0.8}
              onPress={() => onSelect(variant.id)}
              style={[
                styles.variantRow,
                { borderColor: isSelected ? theme.colors.primary : theme.colors.border },
                isSelected && { backgroundColor: theme.colors.successSurface }
              ]}
            >
              <View style={[
                styles.radioOuter, 
                { borderColor: isSelected ? theme.colors.primary : theme.colors.border },
                isSelected && { backgroundColor: theme.colors.primary }
              ]}>
                {isSelected && <View style={styles.radioInner} />}
              </View>

              <View style={styles.textContainer}>
                <Row align="center" gap="sm">
                  <ThemedText 
                    style={[styles.title, isSelected && { color: theme.colors.primaryHover }]}
                  >
                    {variant.name}
                  </ThemedText>
                  {variant.tag && (
                    <View style={[styles.tag, { backgroundColor: theme.colors.accent }]}>
                      <ThemedText variant="label" style={[styles.tagText, { color: theme.colors.textOnAccent }]}>{variant.tag}</ThemedText>
                    </View>
                  )}
                </Row>
                <ThemedText 
                  variant="caption" 
                  color="textSecondary"
                  style={[isSelected && { color: theme.colors.primaryHover }, { marginTop: 4 }]}
                >
                  {variant.desc}
                </ThemedText>
              </View>

              <ThemedText 
                variant="h3" 
                style={[styles.price, isSelected && { color: theme.colors.primaryHover }]}
              >
                ₹{(variant.priceInPaise / 100).toFixed(0)}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </Stack>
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
    marginBottom: 10,
  },
  requiredPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
  },
  requiredText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  variantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1.5,
    borderRadius: 12,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderRadius: 11,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
  },
  tag: {
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 3,
  },
  tagText: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  price: {
    fontWeight: '600',
    fontSize: 17,
  },
});

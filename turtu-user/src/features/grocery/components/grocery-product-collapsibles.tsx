import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronDown, Info, Heart, Package, MapPin, Thermometer, Clock, ShieldCheck } from '@/icons';
import { GroceryItem, ProductDetail } from '@/features/grocery/types';

interface GroceryProductCollapsiblesProps {
  product: GroceryItem;
  productDetails: ProductDetail;
  openSections: string[];
  toggleSection: (section: string) => void;
}

const ICON_MAP: Record<string, any> = {
  MapPin, Thermometer, Clock, ShieldCheck, Info
};

export function GroceryProductCollapsibles({ product, productDetails, openSections, toggleSection }: GroceryProductCollapsiblesProps) {
  const theme = useTheme();

  return (
    <>
      {/* 6.5. HIGHLIGHTS */}
      <View style={[styles.sectionCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
        <ThemedText variant="label" style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Highlights</ThemedText>
        <View style={styles.highlightsGrid}>
          {productDetails.highlights?.map((highlight, idx) => {
            const IconComponent = ICON_MAP[highlight.icon] || Info;
            return (
              <Row key={idx} align="center" gap="sm" style={styles.highlightItem}>
                <View style={[styles.highlightIconBox, { backgroundColor: theme.colors.background }]}>
                  <Icon icon={IconComponent} size="sm" color="textSecondary" />
                </View>
                <View style={{ flex: 1 }}>
                  <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10, marginBottom: 1 }}>{highlight.label}</ThemedText>
                  <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 12 }}>{highlight.value}</ThemedText>
                </View>
              </Row>
            );
          })}
        </View>
      </View>

      {/* 7. COLLAPSIBLE SECTIONS */}
      <View style={[styles.collapsible, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, marginTop: 12 }]}>
        <Pressable onPress={() => toggleSection('about')} style={styles.collapsibleHeader}>
          <View style={[styles.collapsibleIcon, { backgroundColor: theme.colors.background }]}>
            <Icon icon={Info} size="sm" color="textSecondary" />
          </View>
          <ThemedText variant="bodyStrong" style={{ flex: 1, fontSize: 14 }}>About this product</ThemedText>
          <View style={{ transform: [{ rotate: openSections.includes('about') ? '180deg' : '0deg' }] }}>
            <Icon icon={ChevronDown} size="sm" color="textSecondary" />
          </View>
        </Pressable>
        {openSections.includes('about') && (
          <View style={[styles.collapsibleBody, { borderTopColor: theme.colors.border }]}>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, fontSize: 12, marginBottom: 8 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>{product.name}</ThemedText> {productDetails.description?.replace(`${product.name} `, '')}
            </ThemedText>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>Country of origin:</ThemedText> {productDetails.countryOfOrigin} · <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>Manufacturer:</ThemedText> {productDetails.manufacturer}
            </ThemedText>
          </View>
        )}
      </View>

      <View style={[styles.collapsible, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, marginTop: 12 }]}>
        <Pressable onPress={() => toggleSection('nutrition')} style={styles.collapsibleHeader}>
          <View style={[styles.collapsibleIcon, { backgroundColor: theme.colors.background }]}>
            <Icon icon={Heart} size="sm" color="textSecondary" />
          </View>
          <ThemedText variant="bodyStrong" style={{ flex: 1, fontSize: 14 }}>Nutritional information</ThemedText>
          <View style={{ transform: [{ rotate: openSections.includes('nutrition') ? '180deg' : '0deg' }] }}>
            <Icon icon={ChevronDown} size="sm" color="textSecondary" />
          </View>
        </Pressable>
        {openSections.includes('nutrition') && (
          <View style={[styles.collapsibleBody, { borderTopColor: theme.colors.border }]}>
            <View style={[styles.nutriTable, { backgroundColor: theme.colors.background }]}>
              <Row justify="space-between" align="center" style={[styles.nutriRow, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
                <ThemedText variant="label" style={{ fontSize: 10, color: theme.colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>Per 100 g</ThemedText>
                <ThemedText variant="label" style={{ fontSize: 10, color: theme.colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>Amount</ThemedText>
              </Row>
              {productDetails.nutrition?.map((item, idx) => (
                <Row key={idx} justify="space-between" align="center" style={[styles.nutriRow, { borderBottomColor: theme.colors.border, borderBottomWidth: idx === productDetails.nutrition.length - 1 ? 0 : 1 }]}>
                  <ThemedText variant="body" style={{ fontSize: 12 }}>{item.label}</ThemedText>
                  <ThemedText variant="bodyStrong" style={{ fontSize: 12 }}>{item.value}</ThemedText>
                </Row>
              ))}
            </View>
          </View>
        )}
      </View>

      <View style={[styles.collapsible, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, marginTop: 12 }]}>
        <Pressable onPress={() => toggleSection('storage')} style={styles.collapsibleHeader}>
          <View style={[styles.collapsibleIcon, { backgroundColor: theme.colors.background }]}>
            <Icon icon={Package} size="sm" color="textSecondary" />
          </View>
          <ThemedText variant="bodyStrong" style={{ flex: 1, fontSize: 14 }}>Storage & usage</ThemedText>
          <View style={{ transform: [{ rotate: openSections.includes('storage') ? '180deg' : '0deg' }] }}>
            <Icon icon={ChevronDown} size="sm" color="textSecondary" />
          </View>
        </Pressable>
        {openSections.includes('storage') && (
          <View style={[styles.collapsibleBody, { borderTopColor: theme.colors.border }]}>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, fontSize: 12, marginBottom: 8 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>Storage:</ThemedText> {productDetails.storageInfo}
            </ThemedText>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, fontSize: 12, marginBottom: 8 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>After opening:</ThemedText> {productDetails.afterOpening}
            </ThemedText>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>Usage ideas:</ThemedText> {productDetails.usageIdeas}
            </ThemedText>
          </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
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
  highlightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  highlightItem: {
    width: '50%',
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  highlightIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapsible: {
    marginHorizontal: 12,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  collapsibleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingHorizontal: 16,
    gap: 10,
  },
  collapsibleIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapsibleBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 12,
    marginHorizontal: 16,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  nutriTable: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  nutriRow: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
});

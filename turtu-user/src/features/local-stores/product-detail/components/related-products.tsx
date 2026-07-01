import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Star } from '@/icons';
import { useToast } from '@/components/ui/toast';
import type { RelatedProduct } from '@/features/local-stores/types';

type Props = {
  products: RelatedProduct[];
  onPressProduct?: (productId: string) => void;
};

export function RelatedProducts({ products, onPressProduct }: Props) {
  const theme = useTheme();
  const toast = useToast();

  return (
    <View style={styles.container}>
      <ThemedText variant="h3" style={[styles.title, { fontFamily: theme.fontFamilies.display }]}>
        You may <ThemedText variant="h3" color="primary" style={{ fontFamily: theme.fontFamilies.displayItalic }}>also like</ThemedText>
      </ThemedText>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {products.map((item) => {
          let bgColor = theme.colors.bgDonut;
          if (item.bgType === 'pastry') bgColor = theme.colors.successSurface;
          if (item.bgType === 'cookies') bgColor = theme.colors.bgCookies;

          return (
            <TouchableOpacity 
              key={item.id} 
              activeOpacity={0.8} 
              style={[styles.card, { shadowColor: theme.colors.text }]}
              onPress={() => {
                if (onPressProduct) {
                  onPressProduct(item.id);
                } else {
                  toast.show(`→ ${item.name} (Product Detail)`, 'success');
                }
              }}
            >
              <View style={[styles.imageArea, { backgroundColor: bgColor }]}>
                {item.hasImage && item.image ? (
                  <Image source={item.image} style={styles.productImage} resizeMode="cover" />
                ) : (
                  <ThemedText style={{ fontSize: 36 }}>{item.emoji}</ThemedText>
                )}
              </View>
              <View style={styles.body}>
                <ThemedText style={styles.name} numberOfLines={2}>
                  {item.name}
                </ThemedText>
                <Row align="center" justify="space-between" style={styles.priceRow}>
                  <ThemedText style={[styles.price, { fontFamily: theme.fontFamilies.display }]}>
                    ₹{(item.priceInPaise / 100).toFixed(0)}
                  </ThemedText>
                  <Row align="center" gap="xs">
                    <Icon icon={Star} size={10} color="warning" fill={theme.colors.warning} />
                    <ThemedText variant="label" color="textSecondary" style={{ fontWeight: '600' }}>
                      {item.rating}
                    </ThemedText>
                  </Row>
                </Row>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontWeight: '500',
    marginHorizontal: 16,
    marginBottom: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 10,
  },
  card: {
    width: 140,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  imageArea: {
    width: '100%',
    height: 90,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  name: {
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 14,
    marginBottom: 4,
    minHeight: 28,
  },
  priceRow: {
    marginTop: 4,
  },
  price: {
    fontWeight: '600',
    fontSize: 14,
  },
});

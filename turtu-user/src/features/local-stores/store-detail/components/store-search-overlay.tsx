import { useState, useMemo } from 'react';
import { Modal, TouchableOpacity, StyleSheet, View, TextInput, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search, Star } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreProduct } from '@/features/local-stores/types';

type StoreSearchOverlayProps = {
  visible: boolean;
  storeName: string;
  popularTerms: string[];
  products: StoreProduct[];
  onClose: () => void;
  onSelectProduct: (product: StoreProduct) => void;
};

export function StoreSearchOverlay({
  visible,
  storeName,
  popularTerms,
  products,
  onClose,
  onSelectProduct,
}: StoreSearchOverlayProps) {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Background gradient presets per category for images
  const categoryColors: Record<string, string> = {
    cake:    theme.colors.bgCake,
    pastry:  theme.colors.bgPastry,
    cookies: theme.colors.bgCookies,
    bread:   theme.colors.bgBread,
    coffee:  theme.colors.bgCoffee,
    donut:   theme.colors.bgDonut,
    default: theme.colors.bgCake, // using the warm beige from mockup as default fallback
  };

  const getBg = (cat: string) => categoryColors[cat] || categoryColors.default;

  // Filter products based on search query. If no query, show a default list (e.g., bestsellers or first 3)
  const displayProducts = useMemo(() => {
    if (!query.trim()) {
      return products.slice(0, 3);
    }
    const lowerQ = query.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(lowerQ) || p.category.toLowerCase().includes(lowerQ));
  }, [query, products]);

  // When overlay closes, reset query
  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="fade" onRequestClose={handleClose} statusBarTranslucent>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.surface }]}>
        {/* Header Search Bar */}
        <Row align="center" gap="sm" style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <View style={[
            styles.searchWrap, 
            isFocused || query 
              ? { backgroundColor: theme.colors.surface, borderColor: theme.colors.primary }
              : { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }
          ]}>
            <Icon icon={Search} size={18} color={isFocused || query ? 'primary' : 'textSecondary'} />
            <TextInput
              autoFocus
              value={query}
              onChangeText={setQuery}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={`Search ${storeName.split(' ')[0]}'s catalogue...`}
              placeholderTextColor={theme.colors.textMuted}
              style={[styles.input, { color: theme.colors.text }]}
            />
          </View>
          <TouchableOpacity onPress={handleClose} style={styles.cancelBtn}>
            <ThemedText style={{ fontSize: 14, fontWeight: '700', color: theme.colors.textSecondary }}>Cancel</ThemedText>
          </TouchableOpacity>
        </Row>

        <ScrollView style={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          
          {/* Popular Terms Section (only show when not searching) */}
          {!query.trim() && popularTerms.length > 0 && (
            <View style={styles.section}>
              <ThemedText style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
                POPULAR IN {storeName.split(' ')[0].toUpperCase()}
              </ThemedText>
              
              <View style={styles.pillsWrap}>
                {popularTerms.map((term, i) => (
                  <TouchableOpacity 
                    key={i} 
                    style={[styles.pill, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
                    onPress={() => setQuery(term)}
                  >
                    <ThemedText style={[styles.pillText, { color: theme.colors.text }]}>
                      {term}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Catalogue Results Section */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
              {query.trim() ? 'SEARCH RESULTS' : 'FROM CATALOGUE'}
            </ThemedText>

            <View style={styles.resultsList}>
              {displayProducts.length === 0 ? (
                <ThemedText style={{ color: theme.colors.textSecondary, marginTop: 12 }}>
                  No items found for "{query}"
                </ThemedText>
              ) : (
                displayProducts.map((product) => (
                  <TouchableOpacity 
                    key={product.id} 
                    style={styles.productRow}
                    onPress={() => onSelectProduct(product)}
                  >
                    <View style={[
                      styles.productImgBox, 
                      product.hasImage && !product.image ? { backgroundColor: getBg(product.category) } : null,
                      !product.hasImage ? { backgroundColor: theme.colors.surfaceMuted } : null
                    ]}>
                      {product.image ? (
                        <Image source={product.image} style={{ width: '100%', height: '100%', borderRadius: 10 }} resizeMode="cover" />
                      ) : product.hasImage ? (
                        <ThemedText style={styles.productEmoji}>{product.emoji}</ThemedText>
                      ) : (
                        <ThemedText style={[styles.productFallback, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
                          {product.name.charAt(0)}
                        </ThemedText>
                      )}
                    </View>

                    {/* Details */}
                    <View style={styles.productDetails}>
                      <ThemedText variant="bodyStrong" style={[styles.productName, { color: theme.colors.text }]}>
                        {product.name}
                      </ThemedText>
                      
                      <View style={styles.productMeta}>
                        <ThemedText style={[styles.metaText, { color: theme.colors.textSecondary }]}>
                          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </ThemedText>
                        {product.rating && (
                          <>
                            <ThemedText style={[styles.metaText, { color: theme.colors.textSecondary }]}> · </ThemedText>
                            <Icon icon={Star} size={9} color="textMuted" />
                            <ThemedText style={[styles.metaText, { color: theme.colors.textSecondary, marginLeft: 2 }]}>
                              {product.rating.toFixed(1)}
                            </ThemedText>
                          </>
                        )}
                      </View>
                    </View>

                    {/* Price */}
                    <ThemedText style={[styles.productPrice, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
                      ₹{product.priceInPaise / 100}
                    </ThemedText>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </View>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  searchWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    fontFamily: 'DMSans-Medium',
  },
  cancelBtn: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
    borderWidth: 1.5,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  resultsList: {
    gap: 20,
    marginTop: 4,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  productImgBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productEmoji: {
    fontSize: 22,
  },
  productFallback: {
    fontSize: 18,
    fontWeight: '600',
  },
  productDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 14,
    marginBottom: 2,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 11,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
});

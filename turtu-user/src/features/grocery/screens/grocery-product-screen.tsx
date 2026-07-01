import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Plus } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { mockProducts, mockProductDetails } from '@/features/grocery/data/mock-data';

import { GroceryProductGallery } from '@/features/grocery/components/grocery-product-gallery';
import { GroceryProductTopNav } from '@/features/grocery/components/grocery-product-top-nav';
import { GroceryProductHeader } from '@/features/grocery/components/grocery-product-header';
import { GroceryProductCollapsibles } from '@/features/grocery/components/grocery-product-collapsibles';
import { GroceryProductReviews } from '@/features/grocery/components/grocery-product-reviews';
import { GroceryProductActionBar } from '@/features/grocery/components/grocery-product-action-bar';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addGroceryItem, decrementGroceryItem, invalidateGroceryCoupons } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';
import { selectGroceryCartMap } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { favouritesApi } from '@/features/account/Favourites/Services/FavouritesApi';

function parseWeightToGrams(weight: string): number {
  const lower = weight.toLowerCase();
  const num = parseFloat(lower);
  if (isNaN(num)) return 0;
  if (lower.includes('kg')) return Math.round(num * 1000);
  if (lower.includes(' l') || lower.includes('litre') || lower.includes('liter')) return Math.round(num * 1000);
  if (lower.includes('ml')) return Math.round(num);
  return Math.round(num);
}

export function GroceryProductScreen() {
  const theme = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const toast = useToast();

  const id = typeof params.id === 'string' ? params.id : 'p1';
  const product = mockProducts.find(p => p.id === id) || mockProducts[0];
  const productDetails = mockProductDetails[id] || mockProductDetails['p1'];

  const dispatch = useAppDispatch();
  const cartMap = useAppSelector(selectGroceryCartMap);

  const { data: favData } = favouritesApi.useListFavouritesQuery();
  const [addFav] = favouritesApi.useAddFavouriteMutation();
  const [removeFav] = favouritesApi.useRemoveFavouriteMutation();
  
  const isFav = favData?.dishes?.some((d) => d.id === product.id) || false;

  const [activeVariant, setActiveVariant] = useState(productDetails.variants[0]?.id || '500g');
  const [openSections, setOpenSections] = useState<string[]>(['about']);

  const toggleSection = (section: string) => {
    setOpenSections(prev => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.includes(section) ? arr.filter(s => s !== section) : [...arr, section];
    });
  };

  const getCategoryGradient = (categoryId?: string): [string, string] => {
    switch (categoryId) {
      case 'c3': return [theme.colors.warningSurface, theme.colors.warningBorder];
      case 'c2': return ['#FFE0B2', '#FFCC80'];
      case 'c1': return [theme.colors.successSurface, theme.colors.successBorder];
      default:   return [theme.colors.background, theme.colors.border];
    }
  };

  const cartItemId = `${product.id}-${activeVariant}`;
  const cartQuantity = cartMap[cartItemId] || 0;

  const handleAdd = () => {
    const currentVariant = productDetails.variants.find(v => v.id === activeVariant) || productDetails.variants[0];
    if (cartQuantity >= 10) {
      toast.show('Maximum 10 per item', 'error');
      return;
    }
    if (cartQuantity >= currentVariant.stock) {
      toast.show(`Only ${currentVariant.stock} left — order soon!`, 'warning');
      return;
    }
    
    dispatch(addGroceryItem({
      id: cartItemId,
      name: `${product.name} (${currentVariant.weight})`,
      priceInPaise: currentVariant.price * 100,
      originalPriceInPaise: currentVariant.oldPrice ? currentVariant.oldPrice * 100 : undefined,
      weightLabel: currentVariant.weight,
      weightGrams: parseWeightToGrams(currentVariant.weight),
      imageUrl: product.imageUrl,
      categoryId: product.categoryId,
    }));
    dispatch(invalidateGroceryCoupons());

    if (cartQuantity === 0) toast.show(`${product.name} added`, 'success');
  };

  const handleRemove = () => {
    dispatch(decrementGroceryItem(cartItemId));
    dispatch(invalidateGroceryCoupons());
  };

  const handleToggleFav = () => {
    if (isFav) {
      removeFav({ id: product.id, type: 'dishes' });
      toast.show('Removed from favorites', 'success');
    } else {
      addFav({
        type: 'dishes',
        item: {
          id: product.id,
          name: product.name,
          merchantName: 'Instamart',
          merchantId: 'instamart',
          vertical: 'store',
          priceInPaise: product.price * 100,
          isVeg: product.isVeg !== false,
          emoji: '🛒',
          imageUrl: product.imageUrl,
          savedAt: new Date().toISOString(),
        }
      });
      toast.show('Added to favorites', 'success');
    }
  };

  const currentVariant = productDetails.variants.find(v => v.id === activeVariant) || productDetails.variants[0];
  const isOos = currentVariant.stock === 0 || !!product.oos;

  const similarProducts = mockProducts.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 5);
  const galleryImages = productDetails.images?.length ? productDetails.images : [product.imageUrl, product.imageUrl, product.imageUrl].filter(Boolean);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      
      {/* 1. FIXED TOP ACTIONS */}
      <GroceryProductTopNav cartQuantity={cartQuantity} isFav={isFav} onFav={handleToggleFav} />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 160 }}>
        
        {/* 2. GALLERY (Scrolls with page) */}
        <GroceryProductGallery 
          images={galleryImages} 
          isOos={isOos} 
          cartQuantity={cartQuantity} 
        />

        {/* 3, 4, 5, 6. HEADER, VARIANTS, INFO CHIPS, URGENCY */}
        <GroceryProductHeader 
          product={product} 
          currentVariant={currentVariant} 
          variants={productDetails.variants} 
          activeVariant={activeVariant} 
          onSelectVariant={setActiveVariant} 
          isOos={isOos} 
        />

        {/* 6.5 & 7. HIGHLIGHTS & COLLAPSIBLES */}
        <GroceryProductCollapsibles 
          product={product} 
          productDetails={productDetails} 
          openSections={openSections} 
          toggleSection={toggleSection} 
        />

        {/* 7.5. REVIEWS */}
        <GroceryProductReviews productDetails={productDetails} />

        {/* 8. SIMILAR PRODUCTS */}
        <View style={{ marginTop: 24, paddingBottom: 24 }}>
          <Row justify="space-between" align="center" style={{ paddingHorizontal: 12, marginBottom: 12 }}>
            <ThemedText variant="bodyStrong" style={{ fontSize: 13 }}>You might also like</ThemedText>
            <Pressable onPress={() => router.push('/grocery/listing')}>
              <ThemedText variant="label" style={{ color: theme.colors.primary, fontSize: 11 }}>View all →</ThemedText>
            </Pressable>
          </Row>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}>
            {similarProducts.map(sim => (
              <Pressable key={sim.id} style={styles.similarCard} onPress={() => router.push({ pathname: '/grocery/product/[id]', params: { id: sim.id } })}>
                <View style={styles.similarImgBox}>
                  <LinearGradient
                    colors={getCategoryGradient(sim.categoryId)}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[StyleSheet.absoluteFill, { borderRadius: 12 }]}
                  />
                  {sim.imageUrl ? (
                    <Image source={sim.imageUrl} style={{ width: '80%', height: '80%', zIndex: 1 }} contentFit="contain" />
                  ) : (
                    <ThemedText style={{ fontSize: 32, zIndex: 1 }}>🛒</ThemedText>
                  )}
                  <Pressable style={[styles.similarAddBtn, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text, zIndex: 2 }]} onPress={() => toast.show(`${sim.name} added`, 'success')}>
                    <Icon icon={Plus} size="sm" color="primary" style={{ width: 14, height: 14 }} />
                  </Pressable>
                </View>
                <ThemedText variant="bodyStrong" style={{ fontSize: 11, marginTop: 8 }} numberOfLines={1}>{sim.name}</ThemedText>
                <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10, marginTop: 2 }}>{sim.weight}</ThemedText>
                <ThemedText variant="captionStrong" style={{ fontSize: 11, marginTop: 2 }}>₹{sim.price}</ThemedText>
              </Pressable>
            ))}
          </ScrollView>
        </View>

      </ScrollView>

      {/* 9. BOTTOM ACTION BAR */}
      <GroceryProductActionBar 
        currentVariant={currentVariant} 
        cartQuantity={cartQuantity} 
        isOos={isOos} 
        handleAdd={handleAdd} 
        handleRemove={handleRemove} 
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  similarCard: {
    width: 100,
  },
  similarImgBox: {
    width: 100,
    height: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  similarAddBtn: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});

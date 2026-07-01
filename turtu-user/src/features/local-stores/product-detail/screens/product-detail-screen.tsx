import React, { useState, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, ActivityIndicator, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Stack } from '@/components/layout';
import { useTheme } from '@/theme';
import { Icon, ChevronLeft, Share2, Heart } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addItemToLocalCart, clearLocalCart } from '@/features/local-stores/store/local-store-cart-slice';
import { useGetStoreDetailQuery, useGetProductDetailQuery } from '@/features/local-stores/services/local-stores-api';

import { ProductHero } from '@/features/local-stores/product-detail/components/product-hero';
import { ProductInfoCard } from '@/features/local-stores/product-detail/components/product-info-card';
import { VariantSelector } from '@/features/local-stores/product-detail/components/variant-selector';
import { CustomisationSection } from '@/features/local-stores/product-detail/components/customisation-section';
import { DescriptionSection } from '@/features/local-stores/product-detail/components/description-section';
import { ProductReviews } from '@/features/local-stores/product-detail/components/product-reviews';
import { RelatedProducts } from '@/features/local-stores/product-detail/components/related-products';
import { StickyBottomBar } from '@/features/local-stores/product-detail/components/sticky-bottom-bar';
import { CakeMessageModal } from '@/features/local-stores/product-detail/components/cake-message-modal';
import { ConflictModal } from '@/features/local-stores/product-detail/components/conflict-modal';

type Props = {
  storeId: string;
  productId: string;
};

export function ProductDetailScreen({ storeId, productId }: Props) {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const { data: product, isLoading: isProductLoading, isError: isProductError } = useGetProductDetailQuery({ storeId, productId });
  const { data: store, isLoading: isStoreLoading, isError: isStoreError } = useGetStoreDetailQuery({ storeId });
  const toast = useToast();

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [isEggless, setIsEggless] = useState(false);
  const [cakeMessage, setCakeMessage] = useState('');
  const [qty, setQty] = useState(1);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  const [isMessageModalVisible, setIsMessageModalVisible] = useState(false);
  const [conflictItemData, setConflictItemData] = useState<{ storeGroup: any, item: any } | null>(null);

  const dispatch = useAppDispatch();
  const storeGroups = useAppSelector(state => state.localStoreCart.storeGroups);

  const scrollY = useRef(new Animated.Value(0)).current;
  const headerHeight = insets.top + 60;

  if (isProductLoading || isStoreLoading) {
    return (
      <View style={[styles.flex, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (isProductError || isStoreError || !product || !store) {
    return (
      <View style={[styles.flex, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ThemedText>Could not load product details.</ThemedText>
      </View>
    );
  }

  const variantId = selectedVariantId || product.variants[0].id;
  const selectedVariant = product.variants.find(v => v.id === variantId) || product.variants[0];

  const performAdd = (storeGroup: any, item: any) => {
    dispatch(addItemToLocalCart({ storeGroup, item }));
    toast.show(
      `Added to cart · ${item.qty}× ${product.name} (${selectedVariant.name})${isEggless ? ' · eggless' : ''}`, 
      'success'
    );
    router.back();
  };

  const handleAddToCart = () => {
    const customisationParts = [selectedVariant.name];
    if (isEggless) customisationParts.push('eggless');
    if (cakeMessage) customisationParts.push(`"${cakeMessage}"`);
    
    const storeGroup = {
      storeId: store.id,
      name: store.name,
      emoji: store.emoji,
      logoImage: store.image,
      neighbourhood: store.quickInfo.neighbourhood,
      distanceKm: store.quickInfo.distanceKm,
      rating: store.rating,
      etaMinutes: store.quickInfo.deliveryMinutes,
      deliveryFeeInPaise: store.quickInfo.hasFreeDelivery ? 0 : 2500,
      minOrderInPaise: store.quickInfo.minOrderInPaise,
    };

    const productInStore = store.products.find((p) => p.id === product.id);
    const category = productInStore?.category || 'fallback';
    const thumbVariant = (category === 'default' ? 'fallback' : category) as any;

    const item = {
      id: `${product.id}-${selectedVariant.id}${isEggless ? '-eggless' : ''}`,
      productId: product.id,
      storeId: store.id,
      name: product.name,
      unitPriceInPaise: selectedVariant.priceInPaise + (isEggless ? product.egglessSurchargeInPaise : 0),
      qty: qty,
      thumbVariant,
      thumbEmoji: product.emoji,
      image: product.image,
      isVeg: isEggless ? true : product.isVeg,
      modifiers: customisationParts.join(' · '),
    };

    const hasOtherStores = storeGroups.length > 0 && !storeGroups.find(g => g.storeId === store.id);
    
    if (hasOtherStores) {
      setConflictItemData({ storeGroup, item });
    } else {
      performAdd(storeGroup, item);
    }
  };

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.surface }]}>
      <Screen padding="none" edges={['bottom']} themed={false}>
        {/* Animated Header */}
        <View
          style={[
            styles.animatedHeader,
            { paddingTop: insets.top + theme.spacing.md }
          ]}
        >
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: theme.colors.surface,
                borderBottomWidth: 1,
                borderBottomColor: theme.colors.border,
                opacity: scrollY.interpolate({
                  inputRange: [0, headerHeight],
                  outputRange: [0, 1],
                  extrapolate: 'clamp',
                }),
              }
            ]}
          />
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.surfaceMuted,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Icon icon={ChevronLeft} size="sm" color="text" />
          </TouchableOpacity>

          <View style={styles.headerSpacer} />

          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.surfaceMuted,
                borderColor: theme.colors.border,
              },
            ]}
            onPress={() => toast.show('→ Share product')}
          >
            <Icon icon={Share2} size="sm" color="text" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              const newVal = !isBookmarked;
              setIsBookmarked(newVal);
              toast.show(
                newVal ? 'Added to favourites' : 'Removed from favourites',
                newVal ? 'success' : 'info'
              );
            }}
            activeOpacity={0.7}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.surfaceMuted,
                borderColor: theme.colors.border,
                marginLeft: 12,
              },
            ]}
          >
            <Icon icon={Heart} size="sm" color={isBookmarked ? 'danger' : 'text'} fill={isBookmarked ? theme.colors.danger : 'transparent'} />
          </TouchableOpacity>
        </View>

        <Animated.ScrollView 
          style={styles.flex} 
          contentContainerStyle={{ paddingBottom: 110 }}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
          scrollEventThrottle={16}
        >
          <ProductHero 
            product={product} 
            selectedVariantId={variantId} 
          />
          
          <View style={{ marginTop: -20, zIndex: 4 }}>
            <ProductInfoCard 
              product={product} 
              selectedVariant={selectedVariant}
              isEggless={isEggless}
            />
          </View>

          <Stack gap="md" style={{ marginTop: theme.spacing.md }}>
            <VariantSelector 
              variants={product.variants}
              selectedVariantId={variantId}
              onSelect={setSelectedVariantId}
            />

            <CustomisationSection 
              product={product}
              isEggless={isEggless}
              onToggleEggless={(val: boolean) => {
                setIsEggless(val);
                if (val) {
                  toast.show('Eggless · +₹50 added', 'success');
                } else {
                  toast.show('Eggless removed');
                }
              }}
              cakeMessage={cakeMessage}
              onOpenMessageModal={() => setIsMessageModalVisible(true)}
            />

            <DescriptionSection 
              product={product}
              selectedVariant={selectedVariant}
              isEggless={isEggless}
            />

            <ProductReviews product={product} />

            <RelatedProducts 
              products={product.relatedProducts} 
              onPressProduct={(relatedId) => router.push(`/store-listing/store/${storeId}/product/${relatedId}` as any)}
            />
          </Stack>
        </Animated.ScrollView>

        <StickyBottomBar 
          qty={qty}
          setQty={setQty}
          selectedVariant={selectedVariant}
          isEggless={isEggless}
          egglessSurchargeInPaise={product.egglessSurchargeInPaise}
          onAddToCart={handleAddToCart}
        />

        {isMessageModalVisible && (
          <CakeMessageModal 
            initialMessage={cakeMessage}
            onClose={() => setIsMessageModalVisible(false)}
            onSave={(msg: string) => {
              setCakeMessage(msg);
              setIsMessageModalVisible(false);
              if (msg.trim()) {
                toast.show(`"${msg.trim()}" will be written on top`, 'success');
              }
            }}
          />
        )}

        <ConflictModal
          visible={!!conflictItemData}
          onClose={() => setConflictItemData(null)}
          onKeepNew={() => {
            if (conflictItemData) {
              dispatch(clearLocalCart());
              performAdd(conflictItemData.storeGroup, conflictItemData.item);
              setConflictItemData(null);
              setTimeout(() => {
                toast.show(`Cart cleared · Only ${store?.name.split(' ')[0]} added`, 'success');
              }, 400);
            }
          }}
          onAddBoth={() => {
            if (conflictItemData) {
              performAdd(conflictItemData.storeGroup, conflictItemData.item);
              setConflictItemData(null);
              setTimeout(() => {
                toast.show('Both stores added · Independent delivery per store', 'success');
              }, 400); // Small delay to show after the "Added to cart" toast
            }
          }}
          existingGroups={storeGroups}
          newStoreName={store?.name || ''}
          newStoreLogo={store?.image}
          newItemName={conflictItemData?.item.name || ''}
          newItemPrice={conflictItemData?.item.unitPriceInPaise || 0}
        />
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    zIndex: 50,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  headerSpacer: {
    flex: 1,
  },
});

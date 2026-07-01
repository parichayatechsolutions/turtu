import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  View,
  ScrollView,
  Image,
} from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreProduct, StoreDetail } from '@/features/local-stores/types';
import { ProductCard } from './product-card';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addItemToLocalCart, decrementLocalItem, clearLocalCart } from '@/features/local-stores/store/local-store-cart-slice';
import { selectAllLocalCartItems } from '@/features/local-stores/store/cart-selectors';
import { ConflictModal } from '@/features/local-stores/product-detail/components/conflict-modal';
import { useToast } from '@/components/ui/toast';

type ProductCatalogueProps = {
  products: StoreProduct[];
  productCategories: string[];
  activeCategory: string;
  storeDetail: StoreDetail;
  onProductPress?: (product: StoreProduct) => void;
};

export function ProductCatalogue({
  products,
  productCategories,
  activeCategory,
  storeDetail,
  onProductPress,
}: ProductCatalogueProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [conflictItemData, setConflictItemData] = React.useState<{ storeGroup: any, item: any } | null>(null);

  const storeGroups = useAppSelector(state => state.localStoreCart.storeGroups);

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const allCartItems = useAppSelector(selectAllLocalCartItems);

  const handleAdd = (product: StoreProduct) => {
    const storeGroup = {
      storeId: storeDetail.id,
      name: storeDetail.name,
      emoji: storeDetail.emoji,
      logoImage: storeDetail.image,
      neighbourhood: storeDetail.quickInfo.neighbourhood,
      distanceKm: storeDetail.quickInfo.distanceKm,
      rating: storeDetail.rating,
      etaMinutes: storeDetail.quickInfo.deliveryMinutes,
      deliveryFeeInPaise: storeDetail.quickInfo.hasFreeDelivery ? 0 : 2500,
      minOrderInPaise: storeDetail.quickInfo.minOrderInPaise,
    };

    const item = {
      id: product.id,
      productId: product.id,
      storeId: storeDetail.id,
      name: product.name,
      unitPriceInPaise: product.priceInPaise,
      qty: 1,
      thumbVariant: (product.category === 'default' ? 'fallback' : product.category) as any,
      thumbEmoji: product.emoji,
      image: product.image,
      isVeg: product.isVeg,
    };

    const hasOtherStores = storeGroups.length > 0 && !storeGroups.find(g => g.storeId === storeDetail.id);
    
    if (hasOtherStores) {
      setConflictItemData({ storeGroup, item });
    } else {
      performAdd(storeGroup, item);
    }
  };

  const performAdd = (storeGroup: any, item: any) => {
    dispatch(addItemToLocalCart({ storeGroup, item }));
    toast.show(`Added to cart · 1× ${item.name}`, 'success');
  };

  const handleRemove = (cartItemId: string) => {
    if (cartItemId) {
      dispatch(decrementLocalItem(cartItemId));
    }
  };

  const catLabels: Record<string, string> = {
    all: 'All',
    cake: 'Cakes',
    pastry: 'Pastries',
    cookies: 'Cookies',
    bread: 'Breads',
    coffee: 'Coffee',
    donut: 'Donuts',
  };

  return (
    <View style={styles.section}>
      {/* Product 2-column grid */}
      <View style={styles.grid}>
        {filtered.map((product) => {
          const cartItems = allCartItems.filter(it => it.productId === product.id);
          const qty = cartItems.reduce((sum, it) => sum + it.qty, 0);
          const firstItemId = cartItems.length > 0 ? cartItems[0].id : product.id;

          return (
            <ProductCard
              key={product.id}
              product={product}
              qty={qty}
              onAdd={() => handleAdd(product)}
              onRemove={() => handleRemove(firstItemId)}
              onProductPress={onProductPress}
            />
          );
        })}
      </View>

      <ConflictModal
        visible={!!conflictItemData}
        onClose={() => setConflictItemData(null)}
        onKeepNew={() => {
          if (conflictItemData) {
            dispatch(clearLocalCart());
            performAdd(conflictItemData.storeGroup, conflictItemData.item);
            setConflictItemData(null);
            setTimeout(() => {
              toast.show(`Cart cleared · Only ${storeDetail.name.split(' ')[0]} added`, 'success');
            }, 400);
          }
        }}
        onAddBoth={() => {
          if (conflictItemData) {
            performAdd(conflictItemData.storeGroup, conflictItemData.item);
            setConflictItemData(null);
            setTimeout(() => {
              toast.show('Both stores added · Independent delivery per store', 'success');
            }, 400);
          }
        }}
        existingGroups={storeGroups}
        newStoreName={storeDetail.name}
        newStoreLogo={storeDetail.image}
        newItemName={conflictItemData?.item.name || ''}
        newItemPrice={conflictItemData?.item.unitPriceInPaise || 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
  },
});

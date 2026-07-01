import React, { useState, useEffect } from 'react';
import { View, ScrollView, Alert, Pressable, useWindowDimensions } from 'react-native';
import { Stack as RouterStack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { Divider, Stack } from '@/components/layout';
import { Icon, AlertTriangle } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';

import { GroceryHeader } from '@/features/grocery/components/grocery-header';
import { GroceryDeliveryCard, DeliveryState } from '@/features/grocery/components/grocery-delivery-card';
import { GrocerySearchBar } from '@/features/grocery/components/grocery-search-bar';
import { GrocerySearchOverlay } from '@/features/grocery/components/grocery-search-overlay';
import { GroceryCategories } from '@/features/grocery/components/grocery-categories';
import { Skeleton } from '@/components/ui/skeleton';
import { GroceryFreeDeliveryBanner } from '@/features/grocery/components/grocery-free-delivery-banner';
import { GroceryBuyAgain } from '@/features/grocery/components/grocery-buy-again';
import { GroceryProductCarousel } from '@/features/grocery/components/grocery-product-card';
import { GroceryDeals } from '@/features/grocery/components/grocery-deals';
import { GroceryWelcomePromo, GroceryColdChain } from '@/features/grocery/components/grocery-banners';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';
import { CartBar } from '@/features/restaurants/components/CartBar';
import { selectLocation } from '@/features/home-dashboard/store/selectors';
import { setLocation, setManualLocation } from '@/features/home-dashboard/store/home-slice';
import { GroceryBottomTabs } from '@/features/grocery/components/grocery-bottom-tabs';
import { GroceryCategory, GroceryItem } from '@/features/grocery/types/index';
import { NoCoverageCard } from '@/features/home-dashboard/components/no-coverage-card';
import {
  addGroceryItem,
  decrementGroceryItem,
  invalidateGroceryCoupons,
} from '@/features/grocery/grocery-cart/store/grocery-cart-slice';
import {
  selectGroceryCartMap,
  selectGroceryItemCount,
  selectGroceryBillBreakdown,
} from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

// Mock Data
const MOCK_CATEGORIES: GroceryCategory[] = [
  { id: 'c1', name: 'Fruits', imageUrl: require('@assets/images/grocery/cat_fruits_v2.png') },
  { id: 'c2', name: 'Vegetables', imageUrl: require('@assets/images/grocery/cat_veg_v3.png') },
  { id: 'c3', name: 'Dairy & Eggs', imageUrl: require('@assets/images/grocery/cat_dairy_v3.png') },
  { id: 'c4', name: 'Bakery', imageUrl: require('@assets/images/grocery/cat_bakery_v2.png') },
  { id: 'c5', name: 'Meat & Fish', imageUrl: require('@assets/images/grocery/cat_meat_v2.png') },
  { id: 'c6', name: 'Pantry', imageUrl: require('@assets/images/grocery/cat_pantry_v2.png') },
  { id: 'c7', name: 'Snacks', imageUrl: require('@assets/images/grocery/cat_snacks_v2.png') },
  { id: 'c8', name: 'Beverages', imageUrl: require('@assets/images/grocery/cat_beverages_v2.png') },
  { id: 'c9', name: 'Frozen', imageUrl: require('@assets/images/grocery/frozen_v2.png') },
  { id: 'c10', name: 'Personal Care', imageUrl: require('@assets/images/grocery/cat_personal_v2.png') },
  { id: 'c11', name: 'Cleaning', imageUrl: require('@assets/images/grocery/cat_cleaning_v2.png'), isNew: true },
  { id: 'c12', name: 'Baby Care', imageUrl: require('@assets/images/grocery/cat_baby_v2.png'), isNew: true },
];

const MOCK_TRENDING: GroceryItem[] = [
  { id: 't1', name: 'Amul Butter Salted', price: 245, originalPrice: 260, weight: '500 g', imageUrl: require('@assets/images/grocery/prod_butter_v2.png'), inStock: true, categoryId: 'c3' },
  { id: 't2', name: 'Mother Dairy Toned Milk', price: 68, weight: '1 L pouch', imageUrl: require('@assets/images/grocery/prod_milk_v2.png'), inStock: true, categoryId: 'c3' },
  { id: 't3', name: 'Britannia Brown Bread', price: 52, weight: '400 g', imageUrl: require('@assets/images/grocery/prod_bread_v2.png'), inStock: true, categoryId: 'c4' },
];

const MOCK_DAILY: GroceryItem[] = [
  { id: 'd1', name: 'Tata Salt', price: 28, weight: '1 kg', imageUrl: require('@assets/images/grocery/tata.png'), inStock: true, categoryId: 'c6' },
  { id: 'd2', name: 'Onion', price: 35, weight: '1 kg', imageUrl: require('@assets/images/grocery/prod_onion_v3.png'), inStock: true, categoryId: 'c2' },
  { id: 'd3', name: 'India Gate Basmati Rice', price: 620, originalPrice: 705, weight: '5 kg', imageUrl: require('@assets/images/grocery/basmati-rice.png'), inStock: true, categoryId: 'c6' },
];

const MOCK_ORDERS = [
  { id: 'o1', recency: '2 DAYS AGO', itemCount: 2, amount: 313, itemsAvailable: 2, items: [MOCK_TRENDING[0], MOCK_DAILY[1]] },
  { id: 'o2', recency: '1 WEEK AGO', itemCount: 3, amount: 716, itemsAvailable: 3, items: [MOCK_TRENDING[1], MOCK_DAILY[0], MOCK_DAILY[2]] },
];

export type AppScenario = 'default' | 'loading' | 'peak' | 'first-time' | 'cold' | 'cart-active' | 'search' | 'no-coverage';

// Converts "500 g" → 500, "1 kg" → 1000, "1 L" → 1000, "400 ml" → 400 etc.
function parseWeightToGrams(weight: string): number {
  const lower = weight.toLowerCase();
  const num = parseFloat(lower);
  if (isNaN(num)) return 0;
  if (lower.includes('kg')) return Math.round(num * 1000);
  if (lower.includes(' l') || lower.includes('litre') || lower.includes('liter')) return Math.round(num * 1000);
  if (lower.includes('ml')) return Math.round(num);
  if (lower.includes('g')) return Math.round(num);
  return Math.round(num);
}


export function GroceryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const appLocation = useAppSelector(selectLocation);
  
  // Scenario State
  const [scenario, setScenario] = useState<AppScenario>('loading');
  
  React.useEffect(() => {
    if (scenario === 'loading') {
      const timer = setTimeout(() => {
        setScenario('default');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [scenario]);
  
  React.useEffect(() => {
    if (scenario === 'search') setSearchOverlayVisible(true);
  }, [scenario]);
  
  const toast = useToast();
  
  // Derived state based on scenario
  const isFirstTime = scenario === 'first-time';
  const isCold = scenario === 'cold';
  const isPeak = scenario === 'peak';
  const isNoCoverage = scenario === 'no-coverage' || appLocation?.coverage === 'no-coverage';
  const hasCart = scenario === 'cart-active';
  
  const [searchOverlayVisible, setSearchOverlayVisible] = useState(scenario === 'search');
  
  // ── Redux cart state (replaces local cartItems state) ──────────────────
  const cartItems = useAppSelector(selectGroceryCartMap);
  const cartItemCount = useAppSelector(selectGroceryItemCount);
  const groceryBill = useAppSelector(selectGroceryBillBreakdown);
  const cartTotal = groceryBill.itemTotalInPaise / 100;

  const deliveryState: DeliveryState = isNoCoverage ? 'no_coverage' : isPeak ? 'surge' : 'normal';

  const handleAddToCart = (item: GroceryItem) => {
    dispatch(addGroceryItem({
      id: item.id,
      name: item.name,
      priceInPaise: item.price * 100,
      originalPriceInPaise: item.originalPrice ? item.originalPrice * 100 : undefined,
      weightLabel: item.weight,
      // Parse weight to grams: e.g. "500 g" → 500, "1 kg" → 1000, "1 L" → 1000
      weightGrams: parseWeightToGrams(item.weight),
      imageUrl: item.imageUrl,
      categoryId: item.categoryId,
    }));
    dispatch(invalidateGroceryCoupons());
    toast.show(`${item.name} added to cart`, 'success');
  };

  const handleRemoveFromCart = (item: GroceryItem) => {
    dispatch(decrementGroceryItem(item.id));
    dispatch(invalidateGroceryCoupons());
  };

  const handleReorder = (order: any) => {
    if (order.items && Array.isArray(order.items)) {
      order.items.forEach((item: GroceryItem) => {
        dispatch(addGroceryItem({
          id: item.id,
          name: item.name,
          priceInPaise: item.price * 100,
          originalPriceInPaise: item.originalPrice ? item.originalPrice * 100 : undefined,
          weightLabel: item.weight,
          weightGrams: parseWeightToGrams(item.weight),
          imageUrl: item.imageUrl,
          categoryId: item.categoryId,
        }));
      });
      dispatch(invalidateGroceryCoupons());
      toast.show(`${order.items.length} items added to cart`, 'success');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <RouterStack.Screen options={{ headerShown: false }} />
      
      {/* 1. TOP HEADER */}
      <View style={{ position: 'relative', overflow: 'hidden' }}>
        <LinearGradient 
          colors={[theme.colors.primary, theme.colors.primaryHover]} 
          style={{ paddingTop: insets.top || 44, paddingBottom: 16 }}
        >
          <GroceryHeader cartItemCount={cartItemCount} />
          <GroceryDeliveryCard state={deliveryState} etaRange={isPeak ? '45–55 min' : '20–25 min'} locationName="to · Koramangala 1st Block" />
          <GrocerySearchBar onPress={() => setSearchOverlayVisible(true)} />
        </LinearGradient>
        
        <View 
          style={{ height: 16, backgroundColor: theme.colors.background, borderTopLeftRadius: 16, borderTopRightRadius: 16, position: 'absolute', bottom: -1, left: 0, right: 0 }} 
        />
      </View>

      {/* 2. BODY SCROLL */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 160 }}>
        {isNoCoverage ? (
          <NoCoverageCard 
            areaName={appLocation?.area !== 'Set your area' ? appLocation?.area : undefined}
            onNotifyMe={() => {
              Alert.alert(
                'Thank You!',
                'We will notify you the moment we launch in your area.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      dispatch(setManualLocation({ area: 'Koramangala 1st Block', pincode: '560034' }));
                      dispatch(setLocation({ subArea: '5th Cross · Bengaluru', city: 'Bengaluru', coverage: 'covered' }));
                      setScenario('default');
                    }
                  }
                ]
              );
            }}
          />
        ) : scenario === 'loading' ? (
          <View style={{ flex: 1, paddingBottom: 40 }}>
            <View style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 12 }}>
              <Skeleton style={{ height: 18, width: 130 }} />
            </View>
            <View style={{ paddingHorizontal: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <Skeleton key={i} style={{ width: (width - 24 - 30) / 4, height: 92, borderRadius: 14 }} />
              ))}
            </View>
            <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 12 }}>
              <Skeleton style={{ height: 18, width: 120 }} />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 16, gap: 10 }}>
              {[1, 2, 3].map(i => (
                <Skeleton key={i} style={{ width: 200, height: 90, borderRadius: 14 }} />
              ))}
            </ScrollView>
            <View style={{ paddingHorizontal: 16, paddingTop: 24, paddingBottom: 12 }}>
              <Skeleton style={{ height: 18, width: 160 }} />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 16, gap: 10 }}>
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} style={{ width: 130, height: 180, borderRadius: 14 }} />
              ))}
            </ScrollView>
          </View>
        ) : (
          <Stack gap="xl" style={{ paddingTop: theme.spacing.sm }}>
            {isFirstTime && <GroceryWelcomePromo />}
            {isCold && <GroceryColdChain />}
            
            <GroceryDeals />
            
            <Stack gap="none">
              <GroceryCategories categories={MOCK_CATEGORIES} onCategoryPress={(cat) => router.push({ pathname: '/grocery/listing' as any, params: { categoryId: cat.id, categoryName: cat.name } })} />
              
              <GroceryFreeDeliveryBanner currentTotal={cartTotal} threshold={999} />
              <GroceryBuyAgain orders={MOCK_ORDERS} onReorder={handleReorder} />
            </Stack>
            
            <GroceryProductCarousel 
              title={<>Trending <ThemedText variant="h2" style={{ color: theme.colors.primary, fontFamily: theme.typography.displayItalic.fontFamily }}>this week</ThemedText></>} 
              items={MOCK_TRENDING} 
              cartItems={cartItems} 
              onAdd={handleAddToCart} 
              onRemove={handleRemoveFromCart} 
              onPressItem={(item) => router.push({ pathname: '/grocery/product/[id]' as any, params: { id: item.id } })}
            />
            <GroceryProductCarousel 
              title={<>Daily <ThemedText variant="h2" style={{ color: theme.colors.primary, fontFamily: theme.typography.displayItalic.fontFamily }}>essentials</ThemedText></>} 
              items={MOCK_DAILY} 
              cartItems={cartItems} 
              onAdd={handleAddToCart} 
              onRemove={handleRemoveFromCart} 
              onPressItem={(item) => router.push({ pathname: '/grocery/product/[id]' as any, params: { id: item.id } })}
            />
          </Stack>
        )}
      </ScrollView>

      {/* Floating Cart Bar → routes to grocery-cart */}
      {cartItemCount > 0 && !isNoCoverage && (
        <View style={{ position: 'absolute', bottom: 84, left: 0, right: 0 }}>
          <CartBar count={cartItemCount} total={cartTotal} onPress={() => router.push('/(app)/grocery-cart' as any)} />
        </View>
      )}

      {/* 3. SEARCH OVERLAY */}
      <GrocerySearchOverlay 
        visible={searchOverlayVisible} 
        onClose={() => { setSearchOverlayVisible(false); if (scenario === 'search') setScenario('default'); }}
        onSearch={(term) => setSearchOverlayVisible(false)}
        onTrendingTap={(term) => {
          setSearchOverlayVisible(false);
          router.push({ pathname: '/grocery/listing' as any, params: { filter: term } });
        }}
      />
      
      {/* 4. BOTTOM TABS */}
      <GroceryBottomTabs activeTab="home" />

    </View>
  );
}

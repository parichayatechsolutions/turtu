import React, { useState } from 'react';
import { View, ScrollView, Pressable, useWindowDimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { Stack, Row, Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Search, ShoppingCart, Filter, LayoutGrid as GridIcon, List as ListIcon, X, SlidersHorizontal, ChevronDown } from '@/icons';
import { GroceryProductCard } from '@/features/grocery/components/grocery-product-card';
import { mockProducts } from '@/features/grocery/data/mock-data';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/toast';
import { CartBar } from '@/features/restaurants/components/CartBar';
import { GroceryBottomTabs } from '@/features/grocery/components/grocery-bottom-tabs';
import { TextInput } from '@/components/ui/text-input';
import { GroceryItem } from '@/features/grocery/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addGroceryItem, decrementGroceryItem, invalidateGroceryCoupons } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';
import { selectGroceryCartMap, selectGroceryItemCount, selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

function parseWeightToGrams(weight: string): number {
  const lower = weight.toLowerCase();
  const num = parseFloat(lower);
  if (isNaN(num)) return 0;
  if (lower.includes('kg')) return Math.round(num * 1000);
  if (lower.includes(' l') || lower.includes('litre') || lower.includes('liter')) return Math.round(num * 1000);
  if (lower.includes('ml')) return Math.round(num);
  return Math.round(num);
}

const SUBCATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'milk', label: 'Milk' },
  { id: 'curd', label: 'Curd' },
  { id: 'butter', label: 'Butter & Cream' },
  { id: 'cheese', label: 'Cheese' },
  { id: 'paneer', label: 'Paneer' },
  { id: 'eggs', label: 'Eggs' },
  { id: 'yogurt', label: 'Yogurt' },
  { id: 'tofu', label: 'Tofu' }
];

export function GroceryListingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ categoryId?: string; categoryName?: string; filter?: string }>();
  
  const title = params.categoryName || 'Products';
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeSubcat, setActiveSubcat] = useState('all');
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectGroceryCartMap);
  
  const [isLoading, setIsLoading] = useState(true);
  const [sortSheetVisible, setSortSheetVisible] = useState(false);
  const [filterSheetVisible, setFilterSheetVisible] = useState(false);
  const [sortMode, setSortMode] = useState('relevance');
  const [activeBrandFilter, setActiveBrandFilter] = useState<string[]>([]);
  const [activeTypeFilter, setActiveTypeFilter] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [isFilterActive, setIsFilterActive] = useState(false);
  
  const toast = useToast();

  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [activeSubcat, sortMode, isFilterActive]); // Re-trigger loading on filter change to simulate API
  
  const filteredProducts = mockProducts.filter(p => {
    if (activeSubcat !== 'all' && p.subcat !== activeSubcat) return false;
    
    if (isFilterActive) {
      if (activeBrandFilter.length > 0 && (!p.brand || !activeBrandFilter.includes(p.brand))) return false;
      if (activeTypeFilter.includes('veg') && p.isVeg === false) return false;
      
      const min = minPrice ? parseInt(minPrice) : 0;
      const max = maxPrice ? parseInt(maxPrice) : Infinity;
      if (p.price < min || p.price > max) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortMode === 'price-low') return a.price - b.price;
    if (sortMode === 'price-high') return b.price - a.price;
    if (sortMode === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortMode === 'discount') return (b.discount || 0) - (a.discount || 0);
    return 0; // relevance
  });

  const cartItemCount = useAppSelector(selectGroceryItemCount);
  const groceryBill = useAppSelector(selectGroceryBillBreakdown);
  const cartTotal = groceryBill.itemTotalInPaise / 100;

  const handleAdd = (item: GroceryItem) => {
    const current = cartItems[item.id] || 0;
    if (current >= 10) {
      toast.show('Maximum 10 per item', 'error');
      return;
    }
    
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
    dispatch(invalidateGroceryCoupons());

    if (current === 0) {
      toast.show(`${item.name} added`, 'success');
    }
  };

  const handleRemove = (item: GroceryItem) => {
    dispatch(decrementGroceryItem(item.id));
    dispatch(invalidateGroceryCoupons());
  };

  const clearFilters = () => {
    setActiveBrandFilter([]);
    setActiveTypeFilter([]);
    setMinPrice('');
    setMaxPrice('');
    setIsFilterActive(false);
    toast.show('All filters cleared', 'info');
  };

  const applyFilters = () => {
    const hasActiveFilters = activeBrandFilter.length > 0 || activeTypeFilter.length > 0 || minPrice !== '' || maxPrice !== '';
    setIsFilterActive(hasActiveFilters);
    setFilterSheetVisible(false);
    if (hasActiveFilters) {
      toast.show('Filters applied', 'success');
    }
  };

  const removeBrandFilter = (brand: string) => {
    setActiveBrandFilter(prev => {
      const next = prev.filter(b => b !== brand);
      if (next.length === 0 && activeTypeFilter.length === 0 && minPrice === '' && maxPrice === '') setIsFilterActive(false);
      return next;
    });
  };

  const removeTypeFilter = (type: string) => {
    setActiveTypeFilter(prev => {
      const next = prev.filter(t => t !== type);
      if (activeBrandFilter.length === 0 && next.length === 0 && minPrice === '' && maxPrice === '') setIsFilterActive(false);
      return next;
    });
  };

  const removePriceFilter = () => {
    setMinPrice('');
    setMaxPrice('');
    if (activeBrandFilter.length === 0 && activeTypeFilter.length === 0) setIsFilterActive(false);
  };

  const activeFiltersCount = activeBrandFilter.length + activeTypeFilter.length + (minPrice !== '' ? 1 : 0) + (maxPrice !== '' ? 1 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Top Nav */}
      <View style={{ backgroundColor: theme.colors.surface, paddingTop: insets.top, paddingBottom: 0, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
        <Row align="center" style={{ paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm }} gap="sm">
          <Pressable 
            onPress={() => router.back()}
            style={{ width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon icon={ArrowLeft} size="md" color="text" />
          </Pressable>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h2" style={{ fontFamily: theme.typography.display.fontFamily }} numberOfLines={1}>{title}</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
              <ThemedText variant="caption" style={{ fontWeight: '600', color: theme.colors.text }}>{filteredProducts.length}</ThemedText> items
            </ThemedText>
          </View>
          <Pressable style={{ width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' }}>
            <Icon icon={Search} size="md" color="text" />
          </Pressable>
          <Pressable onPress={() => router.push('/(app)/grocery-cart' as any)} style={{ width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.text, backgroundColor: theme.colors.text, alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <Icon icon={ShoppingCart} size="md" color="accent" />
            {cartItemCount > 0 && (
              <View style={{ position: 'absolute', top: -4, right: -4, backgroundColor: theme.colors.text, borderColor: theme.colors.surface, borderWidth: 2, borderRadius: 10, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>
                <ThemedText variant="label" style={{ color: theme.colors.surface, fontSize: 9, fontWeight: '700' }}>{cartItemCount}</ThemedText>
              </View>
            )}
          </Pressable>
        </Row>

        {/* Subcategories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.md, gap: theme.spacing.sm }}>
          {SUBCATEGORIES.map(cat => {
            const count = cat.id === 'all' ? mockProducts.length : mockProducts.filter(p => p.subcat === cat.id).length;
            const isActive = activeSubcat === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => {
                  setActiveSubcat(cat.id);
                  toast.show(`Showing ${count} ${cat.label} products`, 'info');
                }}
                style={{
                  paddingVertical: 7,
                  paddingHorizontal: 14,
                  borderRadius: 100,
                  backgroundColor: isActive ? theme.colors.text : theme.colors.surfaceMuted,
                  borderWidth: 1.5,
                  borderColor: isActive ? theme.colors.text : 'transparent',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4
                }}
              >
                <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: isActive ? theme.colors.surface : theme.colors.textSecondary }}>{cat.label}</ThemedText>
                <View style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : theme.colors.background, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 6 }}>
                  <ThemedText variant="label" style={{ fontSize: 10, fontWeight: '700', color: isActive ? theme.colors.surface : theme.colors.textSecondary }}>{count}</ThemedText>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Sort/Filter Bar */}
      <View style={{ backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border, paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Pressable onPress={() => setSortSheetVisible(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1.5, borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}>
          <Icon icon={SlidersHorizontal} size="sm" color="textSecondary" />
          <ThemedText variant="bodyStrong" style={{ fontSize: 12 }}>Sort</ThemedText>
        </Pressable>
        <Pressable onPress={() => setFilterSheetVisible(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1.5, borderColor: isFilterActive ? theme.colors.primary : theme.colors.border, backgroundColor: isFilterActive ? theme.colors.surfaceMuted : theme.colors.surface }}>
          <Icon icon={Filter} size="sm" color={isFilterActive ? 'primary' : 'textSecondary'} />
          <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: isFilterActive ? theme.colors.primary : theme.colors.text }}>Filter</ThemedText>
          {isFilterActive && (
            <View style={{ backgroundColor: theme.colors.primary, borderRadius: 10, paddingHorizontal: 4, marginLeft: 2 }}>
              <ThemedText variant="label" style={{ color: theme.colors.surface, fontSize: 9, fontWeight: '700' }}>{activeFiltersCount}</ThemedText>
            </View>
          )}
        </Pressable>
        <Row align="center" style={{ backgroundColor: theme.colors.background, borderRadius: 10, padding: 3 }} gap="xs">
          <Pressable 
            onPress={() => setViewMode('grid')}
            style={{ width: 30, height: 30, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: viewMode === 'grid' ? theme.colors.surface : 'transparent', shadowColor: viewMode === 'grid' ? theme.colors.text : 'transparent', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: viewMode === 'grid' ? 2 : 0 }}
          >
            <Icon icon={GridIcon} size="sm" color={viewMode === 'grid' ? 'text' : 'textSecondary'} />
          </Pressable>
          <Pressable 
            onPress={() => setViewMode('list')}
            style={{ width: 30, height: 30, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: viewMode === 'list' ? theme.colors.surface : 'transparent', shadowColor: viewMode === 'list' ? theme.colors.text : 'transparent', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: viewMode === 'list' ? 2 : 0 }}
          >
            <Icon icon={ListIcon} size="sm" color={viewMode === 'list' ? 'text' : 'textSecondary'} />
          </Pressable>
        </Row>
      </View>

      {/* Active filters strip */}
      {isFilterActive && activeFiltersCount > 0 && (
        <View style={{ backgroundColor: theme.colors.surface, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center', gap: 8 }}>
            <ThemedText variant="label" style={{ color: theme.colors.textSecondary, letterSpacing: 0.6, textTransform: 'uppercase', marginRight: 4 }}>Filters</ThemedText>
            
            {activeBrandFilter.map(brand => (
              <Pressable key={brand} onPress={() => removeBrandFilter(brand)} style={{ backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.successBorder, borderWidth: 1, borderRadius: 100, paddingVertical: 5, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.primary }}>{brand.charAt(0).toUpperCase() + brand.slice(1).replace('-', ' ')}</ThemedText>
                <Icon icon={X} size={12} color="primary" />
              </Pressable>
            ))}

            {activeTypeFilter.map(type => (
              <Pressable key={type} onPress={() => removeTypeFilter(type)} style={{ backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.successBorder, borderWidth: 1, borderRadius: 100, paddingVertical: 5, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.primary }}>{type === 'veg' ? '🟢 Veg' : type === 'organic' ? 'Organic' : type === 'lowfat' ? 'Low Fat' : type}</ThemedText>
                <Icon icon={X} size={12} color="primary" />
              </Pressable>
            ))}

            {(minPrice !== '' || maxPrice !== '') && (
              <Pressable onPress={removePriceFilter} style={{ backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.successBorder, borderWidth: 1, borderRadius: 100, paddingVertical: 5, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.primary }}>
                  {minPrice ? `₹${minPrice}` : '₹0'} – {maxPrice ? `₹${maxPrice}` : 'Any'}
                </ThemedText>
                <Icon icon={X} size={12} color="primary" />
              </Pressable>
            )}

            <Pressable onPress={clearFilters} style={{ marginLeft: 4 }}>
              <ThemedText variant="bodyStrong" style={{ fontSize: 11, color: theme.colors.danger, textDecorationLine: 'underline' }}>Clear all</ThemedText>
            </Pressable>
          </ScrollView>
        </View>
      )}

      {/* Body */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        {isLoading ? (
          viewMode === 'grid' ? (
            <Row style={{ flexWrap: 'wrap', justifyContent: 'space-between' }} gap="sm">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Skeleton key={i} style={{ width: '48%', height: 200, borderRadius: 14 }} />
              ))}
            </Row>
          ) : (
            <View style={{ flexDirection: 'column', gap: 10 }}>
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} style={{ width: '100%', height: 100, borderRadius: 14 }} />
              ))}
            </View>
          )
        ) : filteredProducts.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 }}>
            <View style={{ width: 96, height: 96, borderRadius: 26, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <Icon icon={Search} size="xl" color="textSecondary" />
            </View>
            <ThemedText variant="h2" style={{ fontFamily: theme.typography.display.fontFamily, textAlign: 'center', marginBottom: 10 }}>No products match your filters</ThemedText>
            <ThemedText variant="body" style={{ color: theme.colors.textSecondary, textAlign: 'center', marginBottom: 24 }}>Try removing some filters or searching for something specific.</ThemedText>
            <Pressable onPress={clearFilters} style={{ backgroundColor: theme.colors.text, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12 }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>Clear all filters</ThemedText>
            </Pressable>
          </View>
        ) : viewMode === 'grid' ? (
          <Row style={{ flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {filteredProducts.map(item => (
              <GroceryProductCard key={item.id} item={item} quantityInCart={cartItems[item.id] || 0} variant="grid" onAdd={handleAdd} onRemove={handleRemove} onPress={() => router.push({ pathname: '/grocery/product/[id]', params: { id: item.id } })} />
            ))}
          </Row>
        ) : (
          <View style={{ flexDirection: 'column' }}>
            {filteredProducts.map(item => (
              <GroceryProductCard key={item.id} item={item} quantityInCart={cartItems[item.id] || 0} variant="list" onAdd={handleAdd} onRemove={handleRemove} onPress={() => router.push({ pathname: '/grocery/product/[id]', params: { id: item.id } })} />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Cart Summary Bar */}
      {cartItemCount > 0 && (
        <View style={{ position: 'absolute', bottom: 84, left: 0, right: 0 }}>
          <CartBar count={cartItemCount} total={cartTotal} onPress={() => router.push('/(app)/grocery-cart' as any)} />
        </View>
      )}

      {/* Bottom Tabs */}
      <GroceryBottomTabs activeTab="home" />

      {/* Sort Sheet */}
      <BottomSheet visible={sortSheetVisible} onClose={() => setSortSheetVisible(false)} title="Sort by">
        <Stack gap="sm">
          {[
            { id: 'relevance', label: 'Relevance' },
            { id: 'price-low', label: 'Price: Low to High' },
            { id: 'price-high', label: 'Price: High to Low' },
            { id: 'rating', label: 'Top Rated' },
            { id: 'discount', label: 'Highest Discount' }
          ].map(opt => (
            <Pressable
              key={opt.id}
              onPress={() => {
                setSortMode(opt.id);
                setSortSheetVisible(false);
                toast.show(`Sorted by ${opt.label}`, 'success');
              }}
              style={{
                flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 12,
                borderRadius: 12, borderWidth: 1.5, borderColor: sortMode === opt.id ? theme.colors.primary : theme.colors.border,
                backgroundColor: sortMode === opt.id ? theme.colors.surfaceMuted : theme.colors.surface
              }}
            >
              <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: sortMode === opt.id ? theme.colors.primary : theme.colors.border, backgroundColor: sortMode === opt.id ? theme.colors.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                {sortMode === opt.id && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.surface }} />}
              </View>
              <ThemedText variant="bodyStrong" style={{ color: sortMode === opt.id ? theme.colors.primary : theme.colors.text }}>{opt.label}</ThemedText>
            </Pressable>
          ))}
        </Stack>
      </BottomSheet>

      {/* Filter Sheet */}
      <BottomSheet 
        visible={filterSheetVisible} 
        onClose={() => setFilterSheetVisible(false)} 
        title="Filter"
        footer={
          <Row align="center" gap="md">
            <Pressable onPress={clearFilters} style={{ flex: 1, height: 44, borderRadius: 12, borderWidth: 1.5, borderColor: theme.colors.border, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
              <ThemedText variant="bodyStrong">Clear All</ThemedText>
            </Pressable>
            <Pressable onPress={applyFilters} style={{ flex: 1.5, height: 44, borderRadius: 12, backgroundColor: theme.colors.text, alignItems: 'center', justifyContent: 'center' }}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface, letterSpacing: 0.6, textTransform: 'uppercase' }}>Apply Filters</ThemedText>
            </Pressable>
          </Row>
        }
      >
        <ScrollView style={{ maxHeight: 400 }} showsVerticalScrollIndicator={false}>
          <Stack gap="lg" style={{ paddingBottom: 20 }}>
            {/* Brand */}
            <View>
              <ThemedText variant="label" style={{ color: theme.colors.textSecondary, marginBottom: 10, letterSpacing: 0.6, textTransform: 'uppercase' }}>Brand</ThemedText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {['amul', 'mother-dairy', 'britannia', 'nestle', 'epigamia', 'eggoz'].map(brand => (
                  <Pressable
                    key={brand}
                    onPress={() => setActiveBrandFilter(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand])}
                    style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 100, borderWidth: 1.5, borderColor: activeBrandFilter.includes(brand) ? theme.colors.primary : theme.colors.border, backgroundColor: activeBrandFilter.includes(brand) ? theme.colors.surfaceMuted : theme.colors.surface }}
                  >
                    <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: activeBrandFilter.includes(brand) ? theme.colors.primary : theme.colors.text }}>
                      {brand.charAt(0).toUpperCase() + brand.slice(1).replace('-', ' ')}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Type */}
            <View>
              <ThemedText variant="label" style={{ color: theme.colors.textSecondary, marginBottom: 10, letterSpacing: 0.6, textTransform: 'uppercase' }}>Type</ThemedText>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { id: 'veg', label: '🟢 Veg' },
                  { id: 'organic', label: 'Organic' },
                  { id: 'lowfat', label: 'Low Fat' }
                ].map(type => (
                  <Pressable
                    key={type.id}
                    onPress={() => setActiveTypeFilter(prev => prev.includes(type.id) ? prev.filter(b => b !== type.id) : [...prev, type.id])}
                    style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 100, borderWidth: 1.5, borderColor: activeTypeFilter.includes(type.id) ? theme.colors.primary : theme.colors.border, backgroundColor: activeTypeFilter.includes(type.id) ? theme.colors.surfaceMuted : theme.colors.surface }}
                  >
                    <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: activeTypeFilter.includes(type.id) ? theme.colors.primary : theme.colors.text }}>{type.label}</ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Price Range */}
            <View>
              <ThemedText variant="label" style={{ color: theme.colors.textSecondary, marginBottom: 10, letterSpacing: 0.6, textTransform: 'uppercase' }}>Price range</ThemedText>
              <Row align="center" gap="sm" style={{ backgroundColor: theme.colors.background, padding: 12, borderRadius: 10 }}>
                <TextInput value={minPrice} onChangeText={setMinPrice} placeholder="Min ₹" keyboardType="numeric" style={{ flex: 1, backgroundColor: theme.colors.surface, borderWidth: 1.5, borderColor: theme.colors.border, borderRadius: 8, padding: 8, textAlign: 'center' }} />
                <ThemedText variant="body" style={{ color: theme.colors.textSecondary }}>to</ThemedText>
                <TextInput value={maxPrice} onChangeText={setMaxPrice} placeholder="Max ₹" keyboardType="numeric" style={{ flex: 1, backgroundColor: theme.colors.surface, borderWidth: 1.5, borderColor: theme.colors.border, borderRadius: 8, padding: 8, textAlign: 'center' }} />
              </Row>
            </View>
          </Stack>
        </ScrollView>
      </BottomSheet>

      <GroceryBottomTabs activeTab="home" />
    </View>
  );
}


import { baseApi } from '@/services/api';
import type {
  StoreCategory,
  FeaturedStore,
  TrendingSearch,
  RecentSearch,
  GetStoreListingArgs,
  GetStoreListingResponse,
  StoreListingItem,
  StoreDetail,
  GetStoreDetailArgs,
  ProductDetail,
  GetProductDetailArgs,
} from '../types';

// Mock data to simulate API responses based on radius
const MOCK_CATEGORIES: StoreCategory[] = [
  { id: '1', name: 'Grocery', image: require('../../../../assets/images/categories/grocery.png'), storeCount: 42 },
  { id: '2', name: 'Pharmacy', image: require('../../../../assets/images/categories/pharmacy.png'), storeCount: 28 },
  { id: '3', name: 'Bakery', image: require('../../../../assets/images/categories/bakery.png'), storeCount: 19 },
  { id: '4', name: 'Meat & Seafood', image: require('../../../../assets/images/categories/meat.png'), storeCount: 14 },
  { id: '5', name: 'Spice', image: require('../../../../assets/images/categories/spice.png'), storeCount: 11 },
  { id: '6', name: 'Books', image: require('../../../../assets/images/categories/books.png'), storeCount: 7 },
  { id: '7', name: 'Apparel', image: require('../../../../assets/images/categories/apparel.png'), storeCount: 22 },
  { id: '8', name: 'Home Decor', image: require('../../../../assets/images/categories/homedecor.png'), storeCount: 12 },
  { id: '9', name: 'Hardware', image: require('../../../../assets/images/categories/hardware.png'), storeCount: 9 },
  { id: '10', name: 'Flowers', image: require('../../../../assets/images/categories/flowers.png'), storeCount: 6 },
  { id: '11', name: 'Gift Shop', image: require('../../../../assets/images/categories/gift.png'), storeCount: 8 },
  { id: '12', name: 'Wine & Spirits', image: require('../../../../assets/images/categories/wine.png'), storeCount: 0 },
];

const MOCK_FEATURED_STORES: FeaturedStore[] = [
  {
    id: 'sapna',
    name: 'Sapna Book House',
    category: 'Books, Stationery',
    rating: 4.7,
    deliveryTime: '25 min',
    distance: '1.2 km',
    type: 'sponsored',
    coverImageUrl: require('../../../../assets/images/stores/sapna_book_house.png'),
    image: require('../../../../assets/images/categories/books.png'),
    theme: 'bookstore',
  },
  {
    id: 'sl1',
    name: 'Magnolia Bakery',
    category: 'Bakery, Desserts',
    rating: 4.8,
    deliveryTime: '35 min',
    distance: '2.1 km',
    type: 'sponsored',
    coverImageUrl: require('../../../../assets/images/stores/magnolia_bakery.png'),
    image: require('../../../../assets/images/categories/bakery.png'),
    theme: 'bakery',
  },
  {
    id: 'sl3', // Fatty Bao Bakery in MOCK_STORE_DETAILS_DB has id sl3, let's use that or sl2
    name: 'Reliance Trends',
    category: 'Apparel, Fashion',
    rating: 4.2,
    deliveryTime: '45 min',
    distance: '3.5 km',
    type: 'sponsored',
    coverImageUrl: require('../../../../assets/images/stores/reliance_trends.png'),
    image: require('../../../../assets/images/categories/apparel.png'),
    theme: 'apparel',
  },
  {
    id: 'sl2', // Glen's Bakehouse in MOCK_STORE_DETAILS_DB has id sl2
    name: 'Bhima Jewellers',
    category: 'Jewellery',
    rating: 4.9,
    deliveryTime: '60 min',
    distance: '5.0 km',
    type: 'handpicked',
    coverImageUrl: require('../../../../assets/images/stores/bhima_jewellers.png'),
    image: require('../../../../assets/images/categories/jewellery.png'),
    theme: 'jewellery',
  }
];

const MOCK_RECENT_SEARCHES: RecentSearch[] = [
  { id: 'r1', query: 'Magnolia Bakery', distance: '2.1 km', matchCount: 1 },
  { id: 'r2', query: 'paracetamol', matchCount: 12 },
  { id: 'r3', query: 'birthday gift', matchCount: 8 }
];

const MOCK_TRENDING_SEARCHES: TrendingSearch[] = [
  { id: 't1', query: 'Sapna Book House', type: 'store', trendPercentage: 42, subtitle: 'Books, Stationery' },
  { id: 't2', query: 'Fresh Milk', type: 'item', trendPercentage: 28, subtitle: 'Found in 24 stores' },
  { id: 't3', query: 'Pharmacy', type: 'category', trendPercentage: 15, subtitle: '18 stores open' }
];

const MOCK_STORE_LISTING: StoreListingItem[] = [
  {
    id: 'sl1', name: 'Magnolia Bakery', categoryLabel: 'Bakery',
    tags: 'Bakery · Desserts · Cake', rating: 4.5, ratingTier: 'high',
    isNew: false, isSponsored: true, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 30, distanceKm: 2.1, neighbourhood: 'Indiranagar',
    minOrderInPaise: 20000, hasFreeDelivery: true,
    image: require('@assets/images/localstore-list/magnolia.png'), isBookmarked: false,
  },
  {
    id: 'sl2', name: "Glen's Bakehouse", categoryLabel: 'Bakery',
    tags: 'Bakery · Sandwiches · Coffee', rating: 4.6, ratingTier: 'high',
    isNew: false, isSponsored: false, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 25, distanceKm: 1.8, neighbourhood: 'Koramangala',
    minOrderInPaise: 15000, hasFreeDelivery: false,
    image: require('@assets/images/localstore-list/glens.png'), isBookmarked: false,
  },
  {
    id: 'sl3', name: 'Fatty Bao Bakery', categoryLabel: 'Bakery',
    tags: 'Bakery · Cupcakes · Pastry', rating: 4.4, ratingTier: 'mid',
    isNew: false, isSponsored: false, status: 'closing',
    statusLabel: 'Closes 9:30 PM',
    deliveryMinutes: 35, distanceKm: 3.5, neighbourhood: 'HSR Layout',
    minOrderInPaise: 25000, hasFreeDelivery: false,
    image: require('@assets/images/localstore-list/fattybao.png'), isBookmarked: false,
  },
  {
    id: 'sapna', name: 'Sapna Book House', categoryLabel: 'Books',
    tags: 'Books · Stationery', rating: 4.7, ratingTier: 'high',
    isNew: false, isSponsored: false, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 35, distanceKm: 1.4, neighbourhood: 'Koramangala 5th Block',
    minOrderInPaise: 0, hasFreeDelivery: false,
    image: require('@assets/images/categories/books.png'), isBookmarked: false,
  },
  {
    id: 'sl4', name: 'The Local Bakehouse', categoryLabel: 'Bakery',
    tags: 'Bakery · Sourdough · Artisanal', rating: null, ratingTier: null,
    isNew: true, isSponsored: false, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 28, distanceKm: 0.8, neighbourhood: 'Koramangala',
    minOrderInPaise: 18000, hasFreeDelivery: false,
    image: require('@assets/images/localstore-list/localbakehouse.png'), isBookmarked: false,
  },
  {
    id: 'sl5', name: "Frenchy's Bake Shop", categoryLabel: 'Bakery',
    tags: 'Bakery · French · Croissants', rating: 4.3, ratingTier: 'high',
    isNew: false, isSponsored: false, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 40, distanceKm: 5.5, neighbourhood: 'Indiranagar',
    minOrderInPaise: 15000, hasFreeDelivery: false,
    isBookmarked: false,
  },
  {
    id: 'sl6', name: 'Daily Bread', categoryLabel: 'Bakery',
    tags: 'Bakery · Cake · Patisserie', rating: 4.5, ratingTier: 'high',
    isNew: false, isSponsored: false, status: 'closed',
    statusLabel: 'Closed · Opens 7 AM',
    deliveryMinutes: 25, distanceKm: 4.2, neighbourhood: 'BTM',
    minOrderInPaise: 12000, hasFreeDelivery: false,
    image: require('@assets/images/localstore-list/dailybread.png'), isBookmarked: false,
  },
  {
    id: 'sl7', name: 'Corner Bakery', categoryLabel: 'Bakery',
    tags: 'Bakery · Quick Bites', rating: 4.1, ratingTier: 'mid',
    isNew: false, isSponsored: false, status: 'open', statusLabel: 'Open',
    deliveryMinutes: 50, distanceKm: 6.1, neighbourhood: 'Koramangala',
    minOrderInPaise: 10000, hasFreeDelivery: false,
    isBookmarked: false,
  },
];

// Bakery-specific search data for the store-listing search overlay
export const BAKERY_RECENT_SEARCHES: RecentSearch[] = [
  { id: 'br1', query: 'Magnolia Bakery', distance: '2.1 km', matchCount: 1 },
  { id: 'br2', query: 'Black Forest Cake', matchCount: 6 },
  { id: 'br3', query: 'Sourdough bread', matchCount: 4 },
  { id: 'br4', query: "Glen's Bakehouse", distance: '1.8 km', matchCount: 1 },
];

export const BAKERY_TRENDING_SEARCHES: TrendingSearch[] = [
  { id: 'bt1', query: 'Croissant near me', type: 'item', trendPercentage: 38, subtitle: 'Found in 5 bakeries' },
  { id: 'bt2', query: "Frenchy's Bake Shop", type: 'store', trendPercentage: 24, subtitle: 'Bakery · French · Croissants' },
  { id: 'bt3', query: 'Red velvet cake', type: 'item', trendPercentage: 18, subtitle: 'Found in 8 bakeries nearby' },
  { id: 'bt4', query: 'Fresh bread', type: 'item', trendPercentage: 12, subtitle: 'Found in 6 bakeries' },
];

// Helper to simulate network latency
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const DYNAMIC_RADIUS_OPTIONS = [
  { value: 1, title: '1 km - Walking', subText: '10 - 15 min delivery', storeCount: MOCK_STORE_LISTING.filter(s => s.distanceKm <= 1).length },
  { value: 3, title: '3 km - Nearby', subText: '15 - 25 min delivery', storeCount: MOCK_STORE_LISTING.filter(s => s.distanceKm <= 3).length },
  { value: 5, title: '5 km - Extended', subText: '20 - 35 min delivery', storeCount: MOCK_STORE_LISTING.filter(s => s.distanceKm <= 5).length },
  { value: 7, title: '7 km - Maximum', subText: '30 - 45 min delivery', storeCount: MOCK_STORE_LISTING.filter(s => s.distanceKm <= 7).length },
];

const MOCK_STORE_DETAILS_DB: Record<string, StoreDetail> = {
  sl1: {
    id: 'sl1', name: 'Magnolia Bakery', categoryLabel: 'Bakery', emoji: '🍞', tags: '🫐 Bakery · Desserts · Cake',
    rating: 4.5, reviewCount: 2840, ratingBreakdown: { five: 72, four: 18, three: 6, two: 3, one: 1 },
    status: 'open', todayOpen: '7:30 AM', todayClose: '9:30 PM', closesInMinutes: 107, todayDayName: 'Tuesday',
    weeklyHours: [
      { day: 'Tuesday', openTime: '7:30 AM', closeTime: '9:30 PM' },
      { day: 'Wednesday', openTime: '7:30 AM', closeTime: '9:30 PM' },
      { day: 'Thursday', openTime: '7:30 AM', closeTime: '9:30 PM' },
      { day: 'Friday', openTime: '7:30 AM', closeTime: '10:30 PM' },
      { day: 'Saturday', openTime: '8:00 AM', closeTime: '11:00 PM' },
      { day: 'Sunday', openTime: '8:00 AM', closeTime: '11:00 PM' },
      { day: 'Monday', openTime: null, closeTime: null },
    ],
    quickInfo: { deliveryMinutes: 30, minOrderInPaise: 20000, hasFreeDelivery: true, distanceKm: 2.1, neighbourhood: 'Indiranagar', maskedPhone: '+91 80 4467 1100', fssai: '11224000000023', isVegOnly: true },
    image: require('@assets/images/stores/magnolia_bakery.png'),
    productCategories: ['all', 'cake', 'pastry', 'cookies', 'bread'],
    products: [
      { id: 'p1', name: 'Red Velvet Cake · 500g', category: 'cake', priceInPaise: 68500, rating: 4.7, reviewCount: 412, isVeg: true, isBestseller: true, emoji: '🎂', hasImage: true, image: require('@assets/images/menu/red_velvet_cake.png') },
      { id: 'p2', name: 'Chocolate Truffle · 500g', category: 'cake', priceInPaise: 59500, rating: 4.6, reviewCount: 328, isVeg: true, emoji: '🍫', hasImage: true, image: require('@assets/images/menu/chocolate_truffle.png') },
      { id: 'p3', name: 'Choux Cream Pastry · 2 pcs', category: 'pastry', priceInPaise: 18000, rating: 4.4, reviewCount: 156, isVeg: true, emoji: '🥐', hasImage: true, image: require('@assets/images/menu/choux_pastry.png') },
      { id: 'p4', name: 'Almond Croissant · 1 pc', category: 'pastry', priceInPaise: 22000, rating: 4.5, reviewCount: 89, isVeg: true, hasImage: true, image: require('@assets/images/menu/almond_croissant.png') },
      { id: 'p5', name: 'Choc Chip Cookies · 6 pcs', category: 'cookies', priceInPaise: 24000, rating: 4.7, reviewCount: 220, isVeg: true, emoji: '🍪', hasImage: true, image: require('@assets/images/menu/choc_chip_cookies.png') },
      { id: 'p6', name: 'Oatmeal Raisin · 6 pcs', category: 'cookies', priceInPaise: 26000, rating: 4.3, reviewCount: 95, isVeg: true, emoji: '🍪', hasImage: true, image: require('@assets/images/menu/oatmeal_raisin.png') },
      { id: 'p7', name: 'Sourdough Loaf · 400g', category: 'bread', priceInPaise: 28500, rating: 4.8, reviewCount: 305, isVeg: true, emoji: '🍞', hasImage: true, isOutOfStock: true, image: require('@assets/images/menu/sourdough_loaf.png') },
      { id: 'p8', name: 'Multigrain Bread · 400g', category: 'bread', priceInPaise: 19500, rating: 4.5, reviewCount: 180, isVeg: true, emoji: '🥖', hasImage: true, image: require('@assets/images/menu/multigrain_bread.png') },
    ],
    reviews: [
      { id: 'rv1', authorInitial: 'A', authorName: 'Anita K.', rating: 5, text: 'Best Red Velvet in Bengaluru, hands down.', timeAgo: '2d ago' },
    ],
    photoCount: 34,
  },
  sl2: {
    id: 'sl2', name: "Glen's Bakehouse", categoryLabel: 'Bakery', emoji: '🥐', tags: '🥐 Bakery · Sandwiches · Coffee',
    rating: 4.6, reviewCount: 5120, ratingBreakdown: { five: 80, four: 12, three: 5, two: 2, one: 1 },
    status: 'open', todayOpen: '8:00 AM', todayClose: '11:00 PM', closesInMinutes: 180, todayDayName: 'Tuesday',
    weeklyHours: [ { day: 'Tuesday', openTime: '8:00 AM', closeTime: '11:00 PM' } ],
    quickInfo: { deliveryMinutes: 25, minOrderInPaise: 15000, hasFreeDelivery: false, distanceKm: 1.8, neighbourhood: 'Koramangala', maskedPhone: '+91 80 4455 2211', fssai: '11224000000024', isVegOnly: false },
    image: require('@assets/images/localstore-list/glens.png'),
    productCategories: ['all', 'pastry', 'coffee', 'cake'],
    products: [
      { id: 'g1', name: 'Classic Croissant · 1 pc', category: 'pastry', priceInPaise: 12000, rating: 4.8, reviewCount: 1250, isVeg: false, isBestseller: true, hasImage: true, image: require('@assets/images/menu/classic_croissant.png') },
      { id: 'g2', name: 'Mini Red Velvet Cupcake', category: 'cake', priceInPaise: 6000, rating: 4.9, reviewCount: 3100, isVeg: true, isBestseller: true, hasImage: true, image: require('@assets/images/menu/mini_red_velvet_cupcake.png') },
      { id: 'g3', name: 'Chocolate Truffle Slice', category: 'cake', priceInPaise: 18000, rating: 4.5, reviewCount: 640, isVeg: true, hasImage: true, image: require('@assets/images/menu/chocolate_truffle.png') },
    ],
    reviews: [ { id: 'rv1', authorInitial: 'K', authorName: 'Karan', rating: 5, text: 'Love the mini cupcakes!', timeAgo: '1d ago' } ],
    photoCount: 120,
  },
  sl3: {
    id: 'sl3', name: 'Fatty Bao Bakery', categoryLabel: 'Bakery', emoji: '🧁', tags: '🧁 Bakery · Cupcakes · Pastry',
    rating: 4.4, reviewCount: 840, ratingBreakdown: { five: 50, four: 30, three: 10, two: 5, one: 5 },
    status: 'closing', todayOpen: '10:00 AM', todayClose: '9:30 PM', closesInMinutes: 45, todayDayName: 'Tuesday',
    weeklyHours: [ { day: 'Tuesday', openTime: '10:00 AM', closeTime: '9:30 PM' } ],
    quickInfo: { deliveryMinutes: 35, minOrderInPaise: 25000, hasFreeDelivery: false, distanceKm: 3.5, neighbourhood: 'HSR Layout', maskedPhone: '+91 80 3322 1100', fssai: '11224000000025', isVegOnly: false },
    image: require('@assets/images/localstore-list/fattybao.png'),
    productCategories: ['all', 'pastry', 'bread'],
    products: [
      { id: 'f1', name: 'Bao Bun · 2 pcs', category: 'bread', priceInPaise: 15000, rating: 4.6, reviewCount: 320, isVeg: false, isBestseller: true, hasImage: true, image: require('@assets/images/menu/bao_bun.png') },
      { id: 'f2', name: 'Matcha Pastry', category: 'pastry', priceInPaise: 28000, rating: 4.3, reviewCount: 110, isVeg: true, hasImage: true, image: require('@assets/images/menu/matcha_pastry.png') },
    ],
    reviews: [ { id: 'rv1', authorInitial: 'S', authorName: 'Sneha', rating: 4, text: 'Bao buns are fluffy and nice.', timeAgo: '3d ago' } ],
    photoCount: 15,
  },
  sapna: {
    id: 'sapna', name: 'Sapna Book House', categoryLabel: 'Books', emoji: '📚', tags: '📚 Books · Stationery',
    rating: 4.7, reviewCount: 1542, ratingBreakdown: { five: 70, four: 20, three: 5, two: 3, one: 2 },
    status: 'open', todayOpen: '9:00 AM', todayClose: '9:00 PM', closesInMinutes: 200, todayDayName: 'Tuesday',
    weeklyHours: [ { day: 'Tuesday', openTime: '9:00 AM', closeTime: '9:00 PM' } ],
    quickInfo: { deliveryMinutes: 35, minOrderInPaise: 0, hasFreeDelivery: false, distanceKm: 1.4, neighbourhood: 'Koramangala 5th Block', maskedPhone: '+91 80 1234 5678', fssai: '11224000000099', isVegOnly: false },
    image: require('@assets/images/categories/books.png'),
    productCategories: ['all', 'books', 'stationery'],
    products: [
      { id: 'book-art-bengaluru', name: 'The Art of Bengaluru', category: 'books', priceInPaise: 39900, rating: 4.8, reviewCount: 412, isVeg: false, isBestseller: true, hasImage: true, image: require('@assets/images/menu/art_of_bengaluru.png') },
      { id: 'book-south-india', name: 'A History of South India', category: 'books', priceInPaise: 45000, rating: 4.6, reviewCount: 120, isVeg: false, isBestseller: false, hasImage: true, image: require('@assets/images/menu/history_south_india.png') },
      { id: 'book-coffee', name: 'Filter Coffee Chronicles', category: 'books', priceInPaise: 29900, rating: 4.9, reviewCount: 85, isVeg: false, isBestseller: true, hasImage: true, image: require('@assets/images/menu/filter_coffee_chronicles.png') },
      { id: 'stat-notebooks', name: 'Premium Notebooks & Pens', category: 'books', priceInPaise: 59900, rating: 4.7, reviewCount: 230, isVeg: false, isBestseller: false, hasImage: true, image: require('@assets/images/menu/stationery_set.png') },
    ],
    reviews: [
      { id: 'rv1', authorInitial: 'P', authorName: 'Priya', rating: 5, text: 'Great collection of books and quick delivery!', timeAgo: '4d ago' },
    ],
    photoCount: 10,
  }
};

const getMockProductDetail = (storeId: string, productId: string): ProductDetail => {
  const store = MOCK_STORE_DETAILS_DB[storeId] || MOCK_STORE_DETAILS_DB['sl1'];
  const prod = store.products.find(p => p.id === productId) || store.products[0];
  
  return {
    id: prod.id,
    storeId: store.id,
    storeName: store.name,
    storeEmoji: store.emoji,
    name: prod.name,
    emoji: prod.emoji ?? '🎂',
    hasImage: prod.hasImage,
    image: prod.image,
    isVeg: prod.isVeg,
    isBestseller: prod.isBestseller ?? false,
    rating: prod.rating || 4.0,
    ratingCount: prod.reviewCount || 10,
    oldPriceInPaise: prod.priceInPaise + 10000,
    discountTag: 'OFFER',
    description: `Delicious ${prod.name} prepared fresh at ${store.name}. Enjoy the perfect blend of flavours.`,
    shelfLife: '2 days · Refrigerate',
    productType: prod.isVeg ? 'Pure veg' : 'Non-veg',
    egglessAvailable: prod.isVeg,
    egglessSurchargeInPaise: 5000,
    customMessageAvailable: true,
    variants: [
      { id: 'v1', name: 'Standard', desc: 'Serves 1', priceInPaise: prod.priceInPaise, tag: 'POPULAR', weight: 'Standard', serves: 'serves 1' },
      { id: 'v2', name: 'Large', desc: 'Serves 2-3', priceInPaise: prod.priceInPaise * 1.8, weight: 'Large', serves: 'serves 2-3' },
    ],
    allergenWarning: 'Wheat · Dairy',
    allergenWarningEggless: 'Wheat · Dairy',
    storeAvgRating: store.rating,
    storeAvgRatingCount: store.reviewCount,
    sentimentTags: [
      { label: 'Fresh', percentage: 89 },
      { label: 'Worth it', percentage: 76 },
    ],
    reviews: [
      { id: 'rev_1', userName: 'User', userInitial: 'U', rating: 5, dateStr: '3d ago', comment: "Very good quality." },
    ],
    relatedProducts: store.products.filter(p => p.id !== prod.id).slice(0, 3).map(p => ({
      id: p.id,
      name: p.name,
      emoji: p.emoji ?? '🍞',
      bgType: p.category as any,
      priceInPaise: p.priceInPaise,
      rating: p.rating || 4.0,
      hasImage: p.hasImage,
      image: p.image
    }))
  };
};

export const localStoresApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Use queryFn with mocked data for easy switch to real endpoints later
    getCategories: build.query<StoreCategory[], { radius: number }>({
      queryFn: async ({ radius }) => {
        await delay(300);
        const result = MOCK_CATEGORIES.map(c => {
          const matchingStores = MOCK_STORE_LISTING.filter(s => 
            (s.categoryLabel.toLowerCase() === c.name.toLowerCase() || 
             (c.name === 'Wine & Spirits' && s.categoryLabel === 'Wine')) && 
            s.distanceKm <= radius
          );
          return {
            ...c,
            storeCount: matchingStores.length,
          };
        });
        // Sort: non-zero counts first, then by highest count
        result.sort((a, b) => b.storeCount - a.storeCount);
        return { data: result };
      },
      providesTags: ['LocalStores'],
    }),

    getFeaturedStores: build.query<FeaturedStore[], { radius: number }>({
      queryFn: async ({ radius }) => {
        await delay(300);
        const eligibleStores = MOCK_STORE_LISTING.filter(s => s.distanceKm <= radius);
        // Sort by sponsored first, then rating
        eligibleStores.sort((a, b) => {
          if (a.isSponsored && !b.isSponsored) return -1;
          if (!a.isSponsored && b.isSponsored) return 1;
          return (b.rating || 0) - (a.rating || 0);
        });
        
        const result: FeaturedStore[] = eligibleStores.slice(0, 5).map(s => {
          let theme: FeaturedStore['theme'] = 'default';
          if (s.categoryLabel.toLowerCase() === 'bakery') theme = 'bakery';
          else if (s.categoryLabel.toLowerCase() === 'books') theme = 'bookstore';
          else if (s.categoryLabel.toLowerCase() === 'apparel') theme = 'apparel';
          else if (s.categoryLabel.toLowerCase() === 'jewellery') theme = 'jewellery';

          return {
            id: s.id,
            name: s.name,
            category: s.categoryLabel,
            tags: s.tags,
            rating: s.rating || 4.0,
            deliveryTime: `${s.deliveryMinutes} min`,
            distance: `${s.distanceKm} km`,
            type: s.isSponsored ? 'sponsored' : 'handpicked',
            coverImageUrl: s.image,
            image: s.image,
            theme,
            isClosed: s.status === 'closed',
            opensAt: s.statusLabel,
          };
        });
        return { data: result };
      },
      providesTags: ['LocalStores'],
    }),

    getSearchHistory: build.query<RecentSearch[], void>({
      queryFn: async () => {
        await delay(200);
        return { data: MOCK_RECENT_SEARCHES };
      },
      providesTags: ['LocalStores'],
    }),

    getTrendingSearches: build.query<TrendingSearch[], { location: string }>({
      queryFn: async () => {
        await delay(200);
        return { data: MOCK_TRENDING_SEARCHES };
      },
      providesTags: ['LocalStores'],
    }),

    getStoreListing: build.query<GetStoreListingResponse, GetStoreListingArgs>({
      queryFn: async ({ categoryId, radius }) => {
        await delay(350);
        
        let targetCategoryName = 'All Stores';
        let items = MOCK_STORE_LISTING.filter(s => s.distanceKm <= radius);
        
        if (categoryId && categoryId !== 'all') {
          // Find category name by ID, or fallback to the string itself if it's not an ID
          const cat = MOCK_CATEGORIES.find(c => c.id === categoryId);
          const filterName = cat ? cat.name : categoryId;
          targetCategoryName = filterName;
          
          items = items.filter(s => {
            if (filterName.toLowerCase() === 'wine & spirits' && s.categoryLabel.toLowerCase() === 'wine') return true;
            return s.categoryLabel.toLowerCase() === filterName.toLowerCase();
          });
        }
        
        const extra = MOCK_STORE_LISTING.length - items.length;
        return {
          data: {
            items,
            totalCount: items.length,
            categoryName: targetCategoryName,
            nearbyMoreCount: extra,
          },
        };
      },
      providesTags: ['LocalStores'],
    }),

    getStoreDetail: build.query<StoreDetail, GetStoreDetailArgs>({
      queryFn: async ({ storeId }) => {
        await delay(350);
        const store = MOCK_STORE_DETAILS_DB[storeId] || MOCK_STORE_DETAILS_DB['sl1'];
        return { data: { ...store, id: storeId } };
      },
      providesTags: (_r, _e, { storeId }) => [{ type: 'LocalStores', id: storeId }],
    }),

    getProductDetail: build.query<ProductDetail, GetProductDetailArgs>({
      queryFn: async ({ storeId, productId }) => {
        await delay(350);
        return { data: getMockProductDetail(storeId, productId) };
      },
      providesTags: (_r, _e, { productId }) => [{ type: 'LocalStores', id: `product_${productId}` }],
    }),

    searchLocalStores: build.query<any[], { query: string }>({
      queryFn: async ({ query }) => {
        await delay(200);
        if (!query.trim()) return { data: [] };
        const q = query.toLowerCase();
        
        const results: any[] = [];
        Object.values(MOCK_STORE_DETAILS_DB).forEach(store => {
          if (store.name.toLowerCase().includes(q) || store.categoryLabel.toLowerCase().includes(q)) {
            results.push({
              id: `store-${store.id}`,
              type: 'store',
              storeId: store.id,
              query: store.name,
              subtitle: store.categoryLabel,
            });
          }
          store.products.forEach(prod => {
            if (prod.name.toLowerCase().includes(q) || prod.category.toLowerCase().includes(q)) {
              results.push({
                id: `prod-${prod.id}-${store.id}`,
                type: 'item',
                storeId: store.id,
                query: prod.name,
                subtitle: `At ${store.name}`,
              });
            }
          });
        });
        
        return { data: results.slice(0, 10) };
      },
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCategoriesQuery,
  useGetFeaturedStoresQuery,
  useGetSearchHistoryQuery,
  useGetTrendingSearchesQuery,
  useGetStoreListingQuery,
  useGetStoreDetailQuery,
  useGetProductDetailQuery,
  useSearchLocalStoresQuery,
} = localStoresApi;

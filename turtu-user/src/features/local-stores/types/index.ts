export type FeaturedStore = {
  id: string;
  name: string;
  category: string;
  tags?: string;
  rating: number;
  deliveryTime: string;
  distance: string;
  type: 'handpicked' | 'sponsored';
  coverImageUrl: any;
  image?: any;
  theme: 'bookstore' | 'bakery' | 'apparel' | 'jewellery' | 'default';
  isClosed?: boolean;
  opensAt?: string;
};

export type StoreCategory = {
  id: string;
  name: string;
  image: any;
  storeCount: number;
  isNew?: boolean;
  isLocked?: boolean;
};

export type TrendingSearch = {
  id: string;
  query: string;
  type: 'store' | 'category' | 'item';
  trendPercentage?: number;
  subtitle?: string;
};

export type RecentSearch = {
  id: string;
  query: string;
  distance?: string;
  matchCount?: number;
  isClosed?: boolean;
  storeId?: string;
  type?: 'store' | 'item' | 'category';
};

export type RadiusOption = {
  value: number; // e.g., 1, 3, 5, 7 (km)
  title: string;
  subText: string;
  storeCount: number;
};

// ── Store Listing (S05_28) ──────────────────────────────────────────────────

export type StoreStatus = 'open' | 'closing' | 'closed';

export type RatingTier = 'high' | 'mid' | 'low';

/**
 * Drives the thumbnail background colour on each store card.
 * Values map to gradient presets defined in StoreCard.
 */

export type StoreListingItem = {
  id: string;
  name: string;
  categoryLabel: string;
  /** e.g. "🍞 Bakery · Desserts · Cake" */
  tags: string;
  rating: number | null; // null = new store, no rating yet
  ratingTier: RatingTier | null;
  isNew: boolean;
  isSponsored: boolean;
  status: StoreStatus;
  statusLabel: string;
  deliveryMinutes: number;
  distanceKm: number;
  neighbourhood: string;
  minOrderInPaise: number;
  hasFreeDelivery: boolean;
  /** Local require() image for the banner. If undefined, fallback is used. */
  image?: any;
  isBookmarked: boolean;
};

export type SortKey =
  | 'relevance'
  | 'distance'
  | 'rating'
  | 'time'
  | 'min-order';

export type ActiveFilters = {
  sortBy: SortKey;
  openNow: boolean;
  freeDelivery: boolean;
  rating4Plus: boolean;
  sponsored: boolean;
  isNew: boolean;
  openLate: boolean;
  openWeekend: boolean;
  rating45Plus: boolean;
  trustedStore: boolean;
  under30Min: boolean;
  walkingDistance: boolean;
  minOrderAny: boolean;
  minOrderUnder100: boolean;
  minOrderUnder200: boolean;
};

export type GetStoreListingArgs = {
  categoryId: string;
  radius: number;
};

export type GetStoreListingResponse = {
  items: StoreListingItem[];
  totalCount: number;
  categoryName: string;
  /** extra stores available if radius is expanded */
  nearbyMoreCount: number;
};

// ── Store Detail (S05_29) ───────────────────────────────────────────────────

export type ProductCategory = 'cake' | 'pastry' | 'cookies' | 'bread' | 'coffee' | 'donut' | 'books' | 'default';

export type StoreProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  priceInPaise: number;
  rating: number | null;
  reviewCount: number;
  isVeg: boolean;
  isBestseller?: boolean;
  isOutOfStock?: boolean;
  /** if undefined, show store logo placeholder */
  emoji?: string;
  hasImage: boolean;
  image?: any;
};

export type DayHours = {
  day: string;
  openTime: string | null; // null = closed
  closeTime: string | null;
};

export type StoreReview = {
  id: string;
  authorInitial: string;
  authorName: string;
  rating: number;
  text: string;
  timeAgo: string;
};

export type RatingBreakdown = {
  five: number;
  four: number;
  three: number;
  two: number;
  one: number;
};

export type StoreDetailQuickInfo = {
  deliveryMinutes: number;
  minOrderInPaise: number;
  hasFreeDelivery: boolean;
  distanceKm: number;
  neighbourhood: string;
  /** formatted store phone used for masked call */
  maskedPhone: string;
  fssai: string;
  isVegOnly: boolean;
};

export type StoreTimingStatus = 'open' | 'closing' | 'closed';

export type StoreDetail = {
  id: string;
  name: string;
  categoryLabel: string;
  emoji: string;
  tags: string;
  rating: number;
  reviewCount: number;
  ratingBreakdown: RatingBreakdown;
  status: StoreTimingStatus;
  todayOpen: string;
  todayClose: string;
  closesInMinutes: number;
  weeklyHours: DayHours[];
  todayDayName: string;
  quickInfo: StoreDetailQuickInfo;
  products: StoreProduct[];
  productCategories: string[];
  reviews: StoreReview[];
  photoCount: number;
  image?: any;
};

export type GetStoreDetailArgs = {
  storeId: string;
};

// ── Product Detail (S05_30) ─────────────────────────────────────────────────

export type Variant = {
  id: string;
  name: string; // e.g. "500g", "1kg", "1.5kg"
  desc: string; // e.g. "Serves 4-6"
  priceInPaise: number;
  tag?: string; // e.g. "POPULAR"
  weight: string;
  serves: string;
};

export type ProductReview = {
  id: string;
  userName: string;
  userInitial: string;
  rating: number;
  dateStr: string;
  comment: string;
};

export type RelatedProduct = {
  id: string;
  name: string;
  emoji: string;
  bgType: 'cake' | 'pastry' | 'cookies';
  priceInPaise: number;
  rating: number;
  hasImage?: boolean;
  image?: any;
};

export type ProductDetail = {
  id: string;
  storeId: string;
  storeName: string;
  storeEmoji: string;
  name: string;
  emoji: string;
  hasImage?: boolean;
  image?: any;
  isVeg: boolean;
  isBestseller: boolean;
  rating: number;
  ratingCount: number;
  oldPriceInPaise: number;
  discountTag?: string;
  description: string;
  shelfLife: string;
  productType: string;
  allergenWarning: string;
  allergenWarningEggless: string;
  egglessAvailable: boolean;
  egglessSurchargeInPaise: number;
  customMessageAvailable: boolean;
  storeAvgRating: number;
  storeAvgRatingCount: number;
  sentimentTags: { label: string; percentage: number }[];
  variants: Variant[];
  reviews: ProductReview[];
  relatedProducts: RelatedProduct[];
};

export type GetProductDetailArgs = {
  storeId: string;
  productId: string;
};


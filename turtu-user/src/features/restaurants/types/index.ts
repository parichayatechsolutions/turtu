export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  time: number; // in minutes
  distance: number; // in km
  costForTwo: number;
  minOrder: number;
  imageUrl?: any;
  offer: string | null;
  isVeg: boolean;
  hasOffer: boolean;
  isFast: boolean;
  isSurge: boolean;
  isFreeDelivery?: boolean;
  opensAt?: string;
  isClosed?: boolean;
  tags?: string[];
};

export type SortOption = 'relevance' | 'rating' | 'time' | 'distance' | 'cost-low' | 'cost-high';

export type ListRestaurantsArgs = {
  sort?: SortOption;
  searchQuery?: string;
  filters?: {
    pureVeg?: boolean;
    offers?: boolean;
    fast?: boolean;
    rating?: boolean;
    cost?: boolean;
    cuisine?: string;
  };
};

export type ListRestaurantsResponse = {
  items: Restaurant[];
  closedItems: Restaurant[];
};

export type FilterOption = 'pure-veg' | 'offers' | 'fast' | 'rating' | 'cost';

export type RestaurantsState = {
  activeSort: SortOption;
  activeFilters: FilterOption[];
  activeCuisine: string;
  searchQuery: string;
};

export type SortOptionItem = {
  id: SortOption;
  label: string;
  desc: string;
  icon: any;
  fill?: boolean;
};

// ── Restaurant Detail + Menu ─────────────────────────────────────────────────

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  isVeg: boolean;
  bestseller?: boolean;
  rating?: number;
  ratingCount?: number;
  desc: string;
  customisable?: boolean;
  outOfStock?: boolean;
  imageUrl?: any;
  customisationGroups?: CustomisationGroup[];
  spiceLevels?: string[];
};

export type CustomisationChoice = {
  id: string;
  name: string;
  desc?: string;
  price: number;       // 0 = FREE
  popular?: boolean;
  outOfStock?: boolean;
};

export type CustomisationGroup = {
  id: string;
  title: string;
  subTitle?: string;
  required: boolean;
  multiSelect: boolean;   // false = radio, true = checkbox
  choices: CustomisationChoice[];
};

export type MenuSection = {
  key: string;
  title: string;
  imageUrl?: any;
  items: MenuItem[];
};

export type RestaurantDetail = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  ratingCount: number;
  deliveryTime: number;
  distance: number;
  minOrder: number;
  offer?: string;
  offers?: string[];
  isClosed?: boolean;
  opensAt?: string;
  address: string;
  phone: string;
  fssaiLicense: string;
  imageUrl?: any;
  sections: MenuSection[];
  timings: Array<{ day: string; hours: string; isToday?: boolean }>;
  ratingBreakdown: Array<{ stars: number; pct: number }>;
};

export type CartItem = {
  itemId: string;
  restaurantId: string;
  name: string;
  price: number;
  qty: number;
  isVeg?: boolean;
  instructions?: string;
  imageUrl?: any;
  customisation?: {
    choices: Record<string, string[]>;  // groupId → selected choice ids
    spiceLevel?: string;
    totalAddonPrice: number;            // pre-computed for cart total
  };
};

export type CartState = {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
};

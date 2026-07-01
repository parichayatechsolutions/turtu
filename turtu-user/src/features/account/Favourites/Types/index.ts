export type FavouriteTab = 'restaurants' | 'stores' | 'dishes' | 'addresses';

export type FavouriteSortOption =
  | 'recently-added'
  | 'name-az'
  | 'rating'
  | 'distance'
  | 'most-ordered';

export type MerchantStatus = 'open' | 'closed' | 'closing-soon' | 'busy';

export type FavouriteMerchant = {
  id: string;
  name: string;
  tags: string;
  rating: number;
  etaMinutes: number;
  distanceKm: number;
  status: MerchantStatus;
  statusLabel?: string;
  vertical: 'restaurant' | 'store';
  emoji: string;
  orderCount?: number;
  lastOrdered?: string;
  savedAt: string;
  imageUrl?: any;
};

export type FavouriteDish = {
  id: string;
  name: string;
  merchantName: string;
  merchantId?: string;
  priceInPaise: number;
  isVeg: boolean;
  vertical?: 'restaurant' | 'store';
  emoji: string;
  orderCount?: number;
  lastSaved?: string;
  savedAt: string;
  imageUrl?: any;
};

export type FavouriteAddress = {
  id: string;
  label: string;
  addressLine: string;
  distanceKm: number;
  deliveryCount: number;
  category: 'star' | 'pin' | 'briefcase';
  savedAt: string;
};

export type FavouriteCounts = {
  restaurants: number;
  stores: number;
  dishes: number;
  addresses: number;
  total: number;
};

export type ListFavouritesResponse = {
  restaurants: FavouriteMerchant[];
  stores: FavouriteMerchant[];
  dishes: FavouriteDish[];
  addresses: FavouriteAddress[];
  counts: FavouriteCounts;
};

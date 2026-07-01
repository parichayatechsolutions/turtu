export type LocationStatus = 'idle' | 'gps-requested' | 'gps-granted' | 'gps-denied' | 'manual';

export type CoverageStatus = 'covered' | 'no-coverage' | 'unknown';

export type LocationState = {
  status: LocationStatus;
  area: string;
  subArea: string;
  city: string;
  pincode: string;
  coordinates: { lat: number; lng: number } | null;
  coverage: CoverageStatus;
};

export type ServiceTileKey = 'food' | 'grocery' | 'parcel' | 'stores';

export type ServiceTileData = {
  key: ServiceTileKey;
  label: string;
  description: string;
  route: string;
  image: number;
};

export type ActiveOrderData = {
  id: string;
  serviceType: ServiceTileKey;
  statusText: string;
  statusTheme: 'amber' | 'green' | 'steel';
  title: string;
  itemCount: number;
  etaLabel: string;
  etaValue: string;
};

export type OfferBannerData = {
  id: string;
  image: number;
  title: string;
  subtitle: string;
  code: string;
  variant: 'amber' | 'forest' | 'steel';
  deepLink: string;
};

export type RecentOrderData = {
  id: string;
  storeName: string;
  itemNames: string[];
  amount: number;
  dateLabel: string;
  image?: number;
  imageGradient: 'default' | 'veg' | 'bakery' | 'cafe';
  storeId: string;
};

export type StoreData = {
  id: string;
  name: string;
  category: string;
  distanceKm: number;
  rating: number;
  isOpen: boolean;
  closesAt: string;
  image?: number;
  gradientClass: 's1' | 's2' | 's3' | 's4';
};

export type RestaurantData = {
  id: string;
  name: string;
  rating: number;
  cuisine: string;
  deliveryTime: string;
  distance: string;
  costForTwo: number;
  offers: string[];
  isPureVeg: boolean;
  isFavourite: boolean;
  image?: number;
  imageClass: 'r1' | 'r2' | 'r3';
};

export type DashboardData = {
  activeOrders: ActiveOrderData[];
  offers: OfferBannerData[];
  recentOrders: RecentOrderData[];
  nearbyStores: StoreData[];
  popularRestaurants: RestaurantData[];
};

export type RestaurantSort = 'rating' | 'delivery-time' | 'distance' | 'cost' | 'pure-veg' | 'offers' | null;

export type HomeState = {
  location: LocationState;
  searchQuery: string;
  searchActive: boolean;
  selectedStoreFilter: string | null;
  restaurantSort: RestaurantSort;
};

import { baseApi } from '@/services/api';
import type {
  ActiveOrderData,
  OfferBannerData,
  RecentOrderData,
  StoreData,
} from '@/features/home-dashboard/types';

export interface HomeDashboardData {
  activeOrders: ActiveOrderData[];
  offers: OfferBannerData[];
  recentOrders: RecentOrderData[];
  stores: StoreData[];
}

const MOCK_ACTIVE_ORDERS: ActiveOrderData[] = [
  { id: 'ao-1', serviceType: 'food', statusText: 'On the way', statusTheme: 'amber', title: 'Meghana Foods · 2 items', itemCount: 2, etaLabel: 'Arriving in', etaValue: '12 min' },
  { id: 'ao-2', serviceType: 'grocery', statusText: 'Preparing', statusTheme: 'green', title: 'Grocery · 12 items', itemCount: 12, etaLabel: 'Delivery by', etaValue: '10:30 AM' },
];

const MOCK_OFFERS: OfferBannerData[] = [
  { id: 'of-1', image: require('@assets/images/dashboard/offer_gift_box.png'), title: '50% off your\nfirst order', subtitle: 'Use NEW50', code: 'NEW50', variant: 'amber', deepLink: '/offers/new50' },
  { id: 'of-2', image: require('@assets/images/dashboard/offer_fast_delivery.png'), title: 'Free delivery\nover ₹299', subtitle: 'Auto applied', code: '', variant: 'forest', deepLink: '/offers/free-delivery' },
  { id: 'of-3', image: require('@assets/images/dashboard/offer_grocery.png'), title: '₹100 off\non groceries', subtitle: 'Use FRESH100', code: 'FRESH100', variant: 'steel', deepLink: '/offers/fresh100' },
];

const MOCK_RECENT_ORDERS: RecentOrderData[] = [
  { id: 'ro-1', storeName: 'Meghana Foods', itemNames: ['Biryani', 'Raita'], amount: 486, dateLabel: '2 days ago', image: require('@assets/images/dashboard/recent_biryani.png'), imageGradient: 'default', storeId: 'rest-1' },
  { id: 'ro-2', storeName: 'Grocery basket', itemNames: ['Vegetables', 'Fruits'], amount: 1240, dateLabel: '5 days ago', image: require('@assets/images/dashboard/recent_salad.png'), imageGradient: 'veg', storeId: 'groc-1' },
  { id: 'ro-3', storeName: "Glen's Bakehouse", itemNames: ['Croissants'], amount: 320, dateLabel: '1 week ago', image: require('@assets/images/dashboard/recent_croissant.png'), imageGradient: 'bakery', storeId: 'store-3' },
  { id: 'ro-4', storeName: 'Truffles', itemNames: ['Pasta', 'Dessert'], amount: 680, dateLabel: '2 weeks ago', image: require('@assets/images/dashboard/recent_coffee.png'), imageGradient: 'cafe', storeId: 'rest-2' },
  { id: 'ro-5', storeName: 'Empire Restaurant', itemNames: ['Pizza'], amount: 540, dateLabel: '3 weeks ago', image: require('@assets/images/dashboard/recent_pizza.png'), imageGradient: 'default', storeId: 'rest-3' },
];

const MOCK_STORES: StoreData[] = [
  { id: 's-1', name: 'Trends Apparel', category: 'Apparel', distanceKm: 0.8, rating: 4.5, isOpen: true, closesAt: '10 PM', image: require('@assets/images/dashboard/store_apparel.png'), gradientClass: 's1' },
  { id: 's-2', name: 'Sapna Book House', category: 'Books', distanceKm: 1.2, rating: 4.7, isOpen: true, closesAt: '9 PM', image: require('@assets/images/dashboard/store_books.png'), gradientClass: 's2' },
  { id: 's-3', name: 'Magnolia Bakery', category: 'Bakery', distanceKm: 1.5, rating: 4.6, isOpen: true, closesAt: '9 PM', image: require('@assets/images/dashboard/store_bakery.png'), gradientClass: 's3' },
  { id: 's-4', name: 'Tanishq Jewels', category: 'Jewellery', distanceKm: 2.1, rating: 4.8, isOpen: false, closesAt: '8 PM', image: require('@assets/images/dashboard/store_jewellery.png'), gradientClass: 's4' },
];

export const homeDashboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getHomeDashboardData: build.query<HomeDashboardData, void>({
      queryFn: async () => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 600));
        return {
          data: {
            activeOrders: MOCK_ACTIVE_ORDERS,
            offers: MOCK_OFFERS,
            recentOrders: MOCK_RECENT_ORDERS,
            stores: MOCK_STORES,
          },
        };
      },
      providesTags: ['HomeDashboard'],
      keepUnusedDataFor: 300,
    }),
  }),
  overrideExisting: true,
});

export const { useGetHomeDashboardDataQuery } = homeDashboardApi;

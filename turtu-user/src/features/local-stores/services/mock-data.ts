/**
 * Mock data for Multi-Store Cart (Screen S05/31).
 * Matches the PRD 9.6.2 sample cart:
 *   Magnolia Bakery  (2 items, ₹1215, FREE delivery, 30 min)
 *   Glen's Bakehouse (1 item,  ₹180,  ₹30 delivery,  25 min, ₹200 min order)
 *   Sapna Book House (1 item,  ₹399,  ₹40 delivery,  35 min)
 */
import type { MultiStoreCartState, Coupon } from '@/features/local-stores/types/cart-types';
import type { MasterTracking } from '@/features/local-stores/types/tracking-types';

export const MOCK_INITIAL_CART: MultiStoreCartState = {
  deliveryAddress: {
    label: 'Home · Koramangala 1st Block',
    line1: '5th Cross · Bengaluru 560034',
    line2: 'Arjun · 9876543210',
  },
  appliedCoupon: null,
  storeGroups: [
    {
      storeId: 'magnolia',
      name: 'Magnolia Bakery',
      emoji: '🍞',
      logoImage: require('@assets/images/localstore-list/magnolia.png'),
      neighbourhood: 'Indiranagar',
      distanceKm: 2.1,
      rating: 4.5,
      etaMinutes: 30,
      deliveryFeeInPaise: 0,
      minOrderInPaise: 20000,
      items: [
        {
          id: 'magnolia-redvelvet',
          productId: 'p1',
          storeId: 'magnolia',
          name: 'Red Velvet Cake · 500g',
          unitPriceInPaise: 73500,
          qty: 1,
          thumbVariant: 'cake',
          thumbEmoji: '🎂',
          modifiers: 'Eggless · Message: "Happy Birthday Mom 🎉"',
          isVeg: true,
        },
        {
          id: 'magnolia-cookies',
          productId: 'p5',
          storeId: 'magnolia',
          name: 'Choc Chip Cookies · 6 pcs',
          unitPriceInPaise: 24000,
          qty: 2,
          thumbVariant: 'cookies',
          thumbEmoji: '🍪',
          modifiers: 'No customisation',
          isVeg: true,
        },
      ],
    },
    {
      storeId: 'glens',
      name: "Glen's Bakehouse",
      emoji: '🥐',
      logoImage: require('@assets/images/localstore-list/glens.png'),
      neighbourhood: 'Koramangala',
      distanceKm: 1.8,
      rating: 4.6,
      etaMinutes: 25,
      deliveryFeeInPaise: 3000,
      minOrderInPaise: 20000,
      items: [
        {
          id: 'glens-cappuccino',
          productId: 'cappuccino',
          storeId: 'glens',
          name: 'Cappuccino · Large',
          unitPriceInPaise: 18000,
          qty: 1,
          thumbVariant: 'coffee',
          thumbEmoji: '☕',
          modifiers: 'Almond milk · Extra shot',
          isVeg: true,
        },
      ],
    },
    {
      storeId: 'sapna',
      name: 'Sapna Book House',
      emoji: '📚',
      logoImage: require('@assets/images/categories/books.png'),
      neighbourhood: 'Koramangala 5th Block',
      distanceKm: 1.4,
      rating: 4.7,
      etaMinutes: 35,
      deliveryFeeInPaise: 4000,
      minOrderInPaise: 0,
      items: [
        {
          id: 'sapna-bengaluru-book',
          productId: 'book-art-bengaluru',
          storeId: 'sapna',
          name: 'The Art of Bengaluru',
          unitPriceInPaise: 39900,
          qty: 1,
          thumbVariant: 'fallback',
          modifiers: 'Paperback · Hardcover not selected',
          isVeg: false,
          image: require('@assets/images/menu/art_of_bengaluru.png'),
        },
      ],
    },
  ],
};

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'NEIGHBOURHOOD20',
    discountInPaise: 15000,
    title: '20% off across stores',
    description: 'Min order ₹500 · Max ₹150 off · Distributed across stores',
  },
  {
    code: 'LOCAL10',
    discountInPaise: 10000,
    title: '₹100 off · 3+ stores',
    description: 'Reward for supporting multiple local businesses · No min order',
  },
  {
    code: 'MAGNOLIA15',
    discountInPaise: 12000,
    title: '15% off Magnolia Bakery',
    description: 'Store-specific · Min ₹500 from Magnolia · Max ₹120 off',
  },
];

export const MOCK_TRACKING_DATA: MasterTracking = {
  masterOrderId: 'LBM4XK29P',
  liveCount: 3,
  liveCountTitle: 'deliveries in progress',
  liveCountSub: 'Updated now',
  stores: [
    {
      storeId: 'magnolia',
      name: 'Magnolia Bakery',
      logoTheme: 'magnolia',
      status: 'on_way',
      statusLabel: 'is arriving in',
      eta: '12',
      etaLabel: 'MINS',
      partner: {
        name: 'Prasad K',
        avatar: 'PK',
        rating: 4.8,
        vehicle: 'KA01 AB 1234'
      },
      otp: '4281',
      timeline: [
        { title: 'Order Accepted', time: '09:41 AM', status: 'done' },
        { title: 'Preparing', time: '09:45 AM', status: 'done' },
        { title: 'Out for Delivery', time: '09:55 AM', status: 'active' },
        { title: 'Delivered', time: '', status: 'pending' },
      ],
    },
    {
      storeId: 'glens',
      name: "Glen's Bakehouse",
      logoTheme: 'glens',
      status: 'preparing',
      statusLabel: 'is preparing your order',
      eta: '25',
      etaLabel: 'MINS',
      partner: {
        name: 'Suresh M',
        avatar: 'SM',
        rating: 4.9,
        vehicle: 'KA04 CD 5678'
      },
      otp: '7301',
      timeline: [
        { title: 'Order Accepted', time: '09:41 AM', status: 'done' },
        { title: 'Preparing', time: '09:42 AM', status: 'active' },
        { title: 'Out for Delivery', time: '', status: 'pending' },
        { title: 'Delivered', time: '', status: 'pending' },
      ],
    },
    {
      storeId: 'sapna',
      name: 'Sapna Book House',
      logoTheme: 'sapna',
      status: 'arriving',
      statusLabel: 'is arriving in',
      eta: '2',
      etaLabel: 'MINS',
      partner: {
        name: 'Ramesh L',
        avatar: 'RL',
        rating: 4.7,
        vehicle: 'KA03 EF 9012'
      },
      otp: '9658',
      timeline: [
        { title: 'Order placed', time: '09:41 AM', subtext: '8 min ago', status: 'done' },
        { title: 'Accepted by Sapna', time: '09:42 AM', subtext: '7 min ago', status: 'done' },
        { title: 'Prepared & packed', time: '09:45 AM', subtext: '4 min ago', status: 'done' },
        { title: 'Out for delivery', time: '09:46 AM', subtext: '3 min ago', status: 'done' },
        { title: 'Arriving at door', time: 'live', subtext: '2 min away', status: 'active' },
      ],
    }
  ]
};

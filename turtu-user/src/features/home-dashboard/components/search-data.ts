import type { ServiceTileKey } from '@/features/home-dashboard/types';

export type SearchResult = {
  id: string;
  name: string;
  category: ServiceTileKey;
  meta: string;
  image?: number;
};

export const initialRecentSearches = ['biryani', 'amul butter', 'Meghana Foods', 'Sapna Book House', 'dosa'];
export const trendingSearches = ['Truffles', 'Empire Restaurant', 'Fresh veggies'];

export const allResults: SearchResult[] = [
  // Restaurants
  { id: 'r1', name: 'Meghana Foods', category: 'food', meta: 'North Indian, Biryani · 4.4', image: require('@assets/homedashboard-icons/food-icon.png') },
  { id: 'r2', name: 'Meghana Foods - Koramangala', category: 'food', meta: 'Biryani · 30 min · 4.4' },
  { id: 'r3', name: 'Truffles', category: 'food', meta: 'Italian, Continental · 35 min · 4.6', image: require('@assets/homedashboard-icons/coffee-cup-icon.png') },
  { id: 'r4', name: 'Empire Restaurant', category: 'food', meta: 'Multi-cuisine · 25 min · 4.2', image: require('@assets/homedashboard-icons/pizza-icon.png') },
  { id: 'r5', name: 'Biryani Blues', category: 'food', meta: 'Hyderabadi Biryani · 4.2' },
  { id: 'r6', name: 'UBQ by Barbeque Nation', category: 'food', meta: 'North Indian · 40 min · 4.3' },
  { id: 'r7', name: 'KFC', category: 'food', meta: 'Chicken · 20 min · 4.0' },
  { id: 'r8', name: 'Domino\'s Pizza', category: 'food', meta: 'Pizza · 30 min · 4.1' },
  { id: 'r9', name: 'McDonald\'s', category: 'food', meta: 'Burgers · 25 min · 4.2' },
  { id: 'r10', name: 'Subway', category: 'food', meta: 'Sandwiches · 20 min · 4.3' },
  { id: 'r11', name: 'Leon Grill', category: 'food', meta: 'Burgers · 30 min · 4.5' },
  { id: 'r12', name: 'FreshMenu', category: 'food', meta: 'Multi-cuisine · 35 min · 4.2' },
  { id: 'r13', name: 'Third Wave Coffee', category: 'food', meta: 'Cafe · 20 min · 4.4' },
  { id: 'r14', name: 'chaayos', category: 'food', meta: 'Tea · 25 min · 4.3' },
  { id: 'r15', name: 'Glen\'s Bakehouse', category: 'food', meta: 'Bakery · 30 min · 4.5' },

  // Grocery items
  { id: 'g1', name: 'Amul Butter', category: 'grocery', meta: 'Dairy · 500 g · ₹55' },
  { id: 'g2', name: 'Amul Milk', category: 'grocery', meta: 'Dairy · 1 L · ₹32' },
  { id: 'g3', name: 'Amul Cheese', category: 'grocery', meta: 'Dairy · 200 g · ₹90' },
  { id: 'g4', name: 'Fresh Bread', category: 'grocery', meta: 'Bakery · 400 g · ₹35' },
  { id: 'g5', name: 'Brown Bread', category: 'grocery', meta: 'Bakery · 400 g · ₹45' },
  { id: 'g6', name: 'Free Range Eggs', category: 'grocery', meta: '6 pcs · ₹72' },
  { id: 'g7', name: 'Farm Fresh Eggs', category: 'grocery', meta: '12 pcs · ₹96' },
  { id: 'g8', name: 'Banana', category: 'grocery', meta: '1 kg · ₹40' },
  { id: 'g9', name: 'Apple', category: 'grocery', meta: '1 kg · ₹120' },
  { id: 'g10', name: 'Tomato', category: 'grocery', meta: '1 kg · ₹28' },
  { id: 'g11', name: 'Potato', category: 'grocery', meta: '1 kg · ₹24' },
  { id: 'g12', name: 'Onion', category: 'grocery', meta: '1 kg · ₹32' },
  { id: 'g13', name: 'Basmati Rice', category: 'grocery', meta: '1 kg · ₹120' },
  { id: 'g14', name: 'Wheat Flour (Atta)', category: 'grocery', meta: '5 kg · ₹195' },
  { id: 'g15', name: 'Fortune Sunflower Oil', category: 'grocery', meta: '1 L · ₹165' },
  { id: 'g16', name: 'Tata Salt', category: 'grocery', meta: '1 kg · ₹18' },
  { id: 'g17', name: 'MTR Ready Mix', category: 'grocery', meta: '200 g · ₹45' },
  { id: 'g18', name: 'Maggi Noodles', category: 'grocery', meta: '70 g x 4 · ₹52' },
  { id: 'g19', name: 'Coca Cola', category: 'grocery', meta: '750 ml · ₹40' },
  { id: 'g20', name: 'Dairy Milk Silk', category: 'grocery', meta: 'Chocolate · 150 g · ₹110' },

  // Local stores
  { id: 's1', name: 'Trends Apparel', category: 'stores', meta: 'Apparel · 0.8 km · 4.5', image: require('@assets/homedashboard-icons/trends-icon.png') },
  { id: 's2', name: 'Sapna Book House', category: 'stores', meta: 'Books · 1.2 km · 4.7', image: require('@assets/homedashboard-icons/books-icon.png') },
  { id: 's3', name: 'Magnolia Bakery', category: 'stores', meta: 'Bakery · 1.5 km · 4.6', image: require('@assets/homedashboard-icons/bakery-icon.png') },
  { id: 's4', name: 'Tanishq Jewels', category: 'stores', meta: 'Jewellery · 2.1 km · 4.8', image: require('@assets/images/jewels-icon.png') },
  { id: 's5', name: 'Decathlon', category: 'stores', meta: 'Sports · 2.5 km · 4.5' },
  { id: 's6', name: 'Reliance Trends', category: 'stores', meta: 'Apparel · 1.8 km · 4.2' },
  { id: 's7', name: 'D\'Decor', category: 'stores', meta: 'Home decor · 3.0 km · 4.3' },
  { id: 's8', name: 'Nike Store', category: 'stores', meta: 'Footwear · 2.2 km · 4.6' },
  { id: 's9', name: 'Mochi Shoes', category: 'stores', meta: 'Footwear · 1.0 km · 4.1' },
  { id: 's10', name: 'Waman Hari Pethe', category: 'stores', meta: 'Sweets · 1.5 km · 4.4' },

  // Parcel services
  { id: 'p1', name: 'Send a Parcel', category: 'parcel', meta: 'Same-day delivery within city' },
  { id: 'p2', name: 'Intercity Parcel', category: 'parcel', meta: '1-2 day delivery across India' },
  { id: 'p3', name: 'Document Pickup', category: 'parcel', meta: 'Doorstep pickup, anywhere' },
];

export const categoryLabels: Record<ServiceTileKey, string> = {
  food: 'Restaurants',
  grocery: 'Grocery Items',
  parcel: 'Parcel',
  stores: 'Local Stores',
};

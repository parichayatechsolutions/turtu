import type { Restaurant } from '@/features/restaurants/types';

export const mockRestaurants: Restaurant[] = [
  {
    id: '1', name: 'Meghana Foods', cuisine: 'Biryani · Andhra · South Indian',
    rating: 4.4, time: 28, distance: 1.2, costForTwo: 350, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/biryani.png'),
    offer: '50% OFF UP TO ₹150', isVeg: false,
    hasOffer: true, isFast: true, isSurge: false,
    tags: ['biryani', 'andhra'],
  },
  {
    id: '2', name: 'Empire Restaurant', cuisine: 'North Indian · Mughlai · Kebabs',
    rating: 4.3, time: 32, distance: 1.8, costForTwo: 400, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/north_indian.png'),
    offer: '20% OFF', isVeg: false,
    hasOffer: true, isFast: false, isSurge: false,
    tags: ['north-indian'],
  },
  {
    id: '3', name: 'Truffles', cuisine: 'Burgers · Continental · Pasta',
    rating: 4.5, time: 35, distance: 2.4, costForTwo: 600, minOrder: 149,
    imageUrl: require('@assets/images/restaurants/burger.png'),
    offer: null, isVeg: false,
    hasOffer: false, isFast: false, isSurge: false,
    tags: ['burgers'],
  },
  {
    id: '4', name: "Glen's Bakehouse", cuisine: 'Bakery · Cafe · Desserts',
    rating: 4.6, time: 25, distance: 1.5, costForTwo: 500, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/bakery.png'),
    offer: null, isVeg: true,
    hasOffer: false, isFast: true, isSurge: false,
    tags: ['bakery'],
  },
  {
    id: '5', name: "Smally's Resto Cafe", cuisine: 'Italian · Pizza · Pasta',
    rating: 4.2, time: 38, distance: 2.1, costForTwo: 450, minOrder: 149,
    imageUrl: require('@assets/images/restaurants/italian.png'),
    offer: 'FREE DELIVERY', isVeg: false, isFreeDelivery: true,
    hasOffer: true, isFast: false, isSurge: true,
    tags: ['italian', 'pizza'],
  },
  {
    id: '6', name: 'Mast Kalandar', cuisine: 'North Indian · Pure Veg',
    rating: 4.1, time: 30, distance: 1.6, costForTwo: 300, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/north_indian.png'),
    offer: null, isVeg: true,
    hasOffer: false, isFast: false, isSurge: false,
    tags: ['north-indian', 'pure-veg'],
  },
  {
    id: '7', name: 'A2B - Adyar Ananda Bhavan', cuisine: 'South Indian · Pure Veg · Sweets',
    rating: 4.3, time: 22, distance: 0.9, costForTwo: 250, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/south_indian.png'),
    offer: null, isVeg: true,
    hasOffer: false, isFast: true, isSurge: false,
    tags: ['south-indian', 'pure-veg'],
  },
  {
    id: '8', name: 'Onesta', cuisine: 'Pizza · Italian · Pure Veg',
    rating: 4.4, time: 40, distance: 2.8, costForTwo: 500, minOrder: 149,
    imageUrl: require('@assets/images/restaurants/pizza.png'),
    offer: '30% OFF', isVeg: true,
    hasOffer: true, isFast: false, isSurge: true,
    tags: ['pizza', 'pure-veg'],
  },
];

export const mockClosedRestaurants: Restaurant[] = [
  {
    id: '101', name: "KFC", cuisine: 'Burgers · Fast Food · American',
    rating: 4.2, time: 30, distance: 1.4, costForTwo: 400, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/fast_food.png'),
    offer: null,
    isVeg: false, hasOffer: false, isFast: false, isSurge: false,
    opensAt: '11:00 AM', isClosed: true,
  },
  {
    id: '102', name: "Domino's Pizza", cuisine: 'Pizza · Italian',
    rating: 4.1, time: 25, distance: 1.1, costForTwo: 400, minOrder: 99,
    imageUrl: require('@assets/images/restaurants/pizza.png'),
    offer: null,
    isVeg: true, hasOffer: false, isFast: false, isSurge: false,
    opensAt: '11:00 AM', isClosed: true,
  },
];

import type { RestaurantDetail } from '@/features/restaurants/types';

export const mockRestaurantDetail: Record<string, RestaurantDetail> = {
  '1': {
    id: '1', name: 'Meghana Foods',
    cuisine: 'Biryani · Andhra · South Indian · Hyderabadi',
    rating: 4.4, ratingCount: 2143, deliveryTime: 28, distance: 1.2, minOrder: 99,
    offer: '50% OFF up to ₹150 on orders above ₹299 · Use code NEW50',
    offers: [
      '50% OFF up to ₹150 on orders above ₹299 · Use code NEW50',
      'Flat ₹75 OFF on orders above ₹399 · Use code FLAT75'
    ],
    isClosed: false, opensAt: '11:00 AM',
    imageUrl: require('@assets/images/restaurants/biryani.png'),
    address: '#5/1, 80 Feet Road, Koramangala 4th Block, Bengaluru, Karnataka 560034',
    phone: '+91 80 2553 2300', fssaiLicense: '10018022003851',
    timings: [
      { day: 'Monday (today)', hours: '11:00 AM – 11:30 PM', isToday: true },
      { day: 'Tuesday', hours: '11:00 AM – 11:30 PM' },
      { day: 'Wednesday', hours: '11:00 AM – 11:30 PM' },
      { day: 'Thu – Sat', hours: '11:00 AM – 12:00 AM' },
      { day: 'Sunday', hours: '10:30 AM – 11:30 PM' },
    ],
    ratingBreakdown: [
      { stars: 5, pct: 62 }, { stars: 4, pct: 24 },
      { stars: 3, pct: 8 }, { stars: 2, pct: 4 }, { stars: 1, pct: 2 },
    ],
    sections: [
      {
        key: 'bestsellers', title: 'Bestsellers', imageUrl: require('@assets/images/menu/biryani_chicken.png'),
        items: [
          {
            id: 'br1', name: 'Chicken Biryani (Boneless)', price: 320, isVeg: false, bestseller: true,
            rating: 4.5, ratingCount: 1240, customisable: true, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Aromatic basmati rice cooked dum-style with tender boneless chicken, signature Andhra spices, and fried onions.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶', 'Andhra 🌶🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', desc: 'Serves 1 · ~250g', price: 320 },
                  { id: 'full', name: 'Full plate', desc: 'Serves 2 · ~500g', price: 540, popular: true },
                  { id: 'family', name: 'Family pack', desc: 'Serves 3–4 · ~1kg', price: 980 },
                ],
              },
              {
                id: 'addons', title: 'Add-ons', subTitle: 'Make it your way',
                required: false, multiSelect: true,
                choices: [
                  { id: 'raita', name: 'Extra raita', desc: 'Cucumber & onion yogurt · 100ml', price: 40 },
                  { id: 'salan', name: 'Extra mirchi salan', desc: 'Andhra-style chilli gravy', price: 50 },
                  { id: 'egg', name: 'Boiled egg (1 pc)', desc: 'Add a hard-boiled egg', price: 30 },
                  { id: 'lemon', name: 'Extra onions & lemon', desc: 'Sliced onions + lemon wedges', price: 0 },
                  { id: 'papad', name: 'Solapuri papad', desc: 'Crispy roasted papad', price: 35, outOfStock: true },
                  { id: 'sweet', name: 'Sweet of the day', desc: 'Today: Double Ka Meetha · 1 pc', price: 60 },
                ],
              },
            ],
          },
          {
            id: 'br3', name: 'Mutton Biryani', price: 420, oldPrice: 480, isVeg: false, bestseller: true,
            rating: 4.6, ratingCount: 980, customisable: true, imageUrl: require('@assets/images/menu/biryani_mutton.png'),
            desc: 'Slow-cooked mutton biryani with hand-pounded spices, marinated overnight for Hyderabadi flavour.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶', 'Andhra 🌶🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', desc: 'Serves 1 · ~250g', price: 420 },
                  { id: 'full', name: 'Full plate', desc: 'Serves 2 · ~500g', price: 740, popular: true },
                  { id: 'family', name: 'Family pack', desc: 'Serves 3–4 · ~1kg', price: 1380 },
                ],
              },
              {
                id: 'addons', title: 'Add-ons', subTitle: 'Make it your way',
                required: false, multiSelect: true,
                choices: [
                  { id: 'raita', name: 'Extra raita', desc: 'Cucumber & onion yogurt · 100ml', price: 40 },
                  { id: 'salan', name: 'Extra mirchi salan', desc: 'Andhra-style chilli gravy', price: 50 },
                  { id: 'egg', name: 'Boiled egg (1 pc)', desc: 'Add a hard-boiled egg', price: 30 },
                  { id: 'lemon', name: 'Extra onions & lemon', desc: 'Sliced onions + lemon wedges', price: 0 },
                ],
              },
            ],
          },
          {
            id: 's1', name: 'Chicken 65', price: 240, isVeg: false, bestseller: true,
            rating: 4.4, ratingCount: 856, customisable: false, imageUrl: require('@assets/images/menu/chicken_starter.png'),
            desc: 'Crispy fried chicken tossed in curry leaves, ginger, garlic, and red chilli.'
          },
          {
            id: 'c1', name: 'Andhra Chicken Curry', price: 290, isVeg: false, bestseller: true,
            rating: 4.3, ratingCount: 624, customisable: false, outOfStock: true, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Fiery Andhra-style chicken curry with red chillies, curry leaves, and freshly ground spices.'
          },
        ],
      },
      {
        key: 'biryanis', title: 'Biryanis', imageUrl: require('@assets/images/menu/biryani_mutton.png'),
        items: [
          {
            id: 'br1', name: 'Chicken Biryani (Boneless)', price: 320, isVeg: false, bestseller: true,
            rating: 4.5, ratingCount: 1240, customisable: true, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Aromatic basmati rice cooked dum-style with tender boneless chicken pieces.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶', 'Andhra 🌶🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', desc: 'Serves 1 · ~250g', price: 320 },
                  { id: 'full', name: 'Full plate', desc: 'Serves 2 · ~500g', price: 540, popular: true },
                  { id: 'family', name: 'Family pack', desc: 'Serves 3–4 · ~1kg', price: 980 },
                ],
              },
              {
                id: 'addons', title: 'Add-ons', subTitle: 'Make it your way',
                required: false, multiSelect: true,
                choices: [
                  { id: 'raita', name: 'Extra raita', desc: 'Cucumber & onion yogurt · 100ml', price: 40 },
                  { id: 'salan', name: 'Extra mirchi salan', desc: 'Andhra-style chilli gravy', price: 50 },
                  { id: 'egg', name: 'Boiled egg (1 pc)', desc: 'Add a hard-boiled egg', price: 30 },
                  { id: 'lemon', name: 'Extra onions & lemon', desc: 'Sliced onions + lemon wedges', price: 0 },
                  { id: 'papad', name: 'Solapuri papad', desc: 'Crispy roasted papad', price: 35, outOfStock: true },
                  { id: 'sweet', name: 'Sweet of the day', desc: 'Today: Double Ka Meetha · 1 pc', price: 60 },
                ],
              },
            ],
          },
          {
            id: 'br2', name: 'Chicken Biryani (Bone)', price: 280, isVeg: false,
            rating: 4.4, ratingCount: 720, customisable: true, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Traditional bone-in chicken biryani with extra flavour from the bones.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', price: 280 },
                  { id: 'full', name: 'Full plate', price: 480, popular: true },
                ],
              }
            ],
          },
          {
            id: 'br3', name: 'Mutton Biryani', price: 420, isVeg: false, bestseller: true,
            rating: 4.6, ratingCount: 980, customisable: true, imageUrl: require('@assets/images/menu/biryani_mutton.png'),
            desc: 'Slow-cooked mutton biryani with hand-pounded spices.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', price: 420 },
                  { id: 'full', name: 'Full plate', price: 740, popular: true },
                ],
              }
            ],
          },
          {
            id: 'br4', name: 'Veg Biryani', price: 240, isVeg: true,
            rating: 4.2, ratingCount: 412, customisable: true, imageUrl: require('@assets/images/menu/paneer_curry.png'),
            desc: 'Fragrant biryani with mixed vegetables, paneer, and aromatic spices.',
            spiceLevels: ['Mild', 'Medium', 'Hot 🌶'],
            customisationGroups: [
              {
                id: 'portion', title: 'Choose your portion', subTitle: 'Pick 1 option',
                required: true, multiSelect: false,
                choices: [
                  { id: 'half', name: 'Half plate', price: 240 },
                  { id: 'full', name: 'Full plate', price: 420, popular: true },
                ],
              }
            ],
          },
          {
            id: 'br5', name: 'Egg Biryani', price: 220, isVeg: false,
            rating: 4.3, ratingCount: 380, customisable: false, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Boiled eggs layered with biryani rice, perfect comfort food.'
          },
        ],
      },
      {
        key: 'starters', title: 'Starters', imageUrl: require('@assets/images/menu/chicken_starter.png'),
        items: [
          {
            id: 's1', name: 'Chicken 65', price: 240, isVeg: false, bestseller: true,
            rating: 4.4, ratingCount: 856, customisable: false, imageUrl: require('@assets/images/menu/chicken_starter.png'),
            desc: 'Crispy fried chicken tossed in curry leaves, ginger, garlic, and red chilli.'
          },
          {
            id: 's2', name: 'Gobi 65', price: 180, isVeg: true,
            rating: 4.1, ratingCount: 420, customisable: false, imageUrl: require('@assets/images/menu/chicken_starter.png'),
            desc: 'Cauliflower florets in a spicy Andhra-style batter, deep fried until crispy.'
          },
          {
            id: 's3', name: 'Apollo Fish', price: 320, isVeg: false,
            rating: 4.3, ratingCount: 290, customisable: false, imageUrl: require('@assets/images/menu/chicken_starter.png'),
            desc: 'Boneless fish marinated in spices and deep fried, tossed with curry leaves.'
          },
        ],
      },
      {
        key: 'curries', title: 'Curries', imageUrl: require('@assets/images/menu/paneer_curry.png'),
        items: [
          {
            id: 'c1', name: 'Andhra Chicken Curry', price: 290, isVeg: false,
            rating: 4.3, ratingCount: 624, customisable: false, outOfStock: true, imageUrl: require('@assets/images/menu/biryani_chicken.png'),
            desc: 'Fiery Andhra-style chicken curry with red chillies and curry leaves.'
          },
          {
            id: 'c2', name: 'Hyderabadi Mutton Korma', price: 380, isVeg: false,
            rating: 4.5, ratingCount: 510, customisable: false, imageUrl: require('@assets/images/menu/biryani_mutton.png'),
            desc: 'Rich mutton korma in cashew and yogurt gravy, mild and aromatic.'
          },
          {
            id: 'c3', name: 'Paneer Butter Masala', price: 240, isVeg: true,
            rating: 4.2, ratingCount: 380, customisable: false, imageUrl: require('@assets/images/menu/paneer_curry.png'),
            desc: 'Paneer cubes simmered in tomato-based creamy gravy with butter and herbs.'
          },
        ],
      },
      {
        key: 'breads', title: 'Breads', imageUrl: require('@assets/images/menu/indian_bread.png'),
        items: [
          {
            id: 'brb1', name: 'Butter Naan', price: 50, isVeg: true,
            rating: 4.4, ratingCount: 720, customisable: false, imageUrl: require('@assets/images/menu/indian_bread.png'),
            desc: 'Soft tandoor-baked naan brushed with melted butter.'
          },
          {
            id: 'brb2', name: 'Tandoori Roti', price: 40, isVeg: true,
            rating: 4.3, ratingCount: 540, customisable: false, imageUrl: require('@assets/images/menu/indian_bread.png'),
            desc: 'Whole wheat roti baked in the tandoor, healthier than naan.'
          },
        ],
      },
      {
        key: 'desserts', title: 'Desserts', imageUrl: require('@assets/images/menu/indian_dessert.png'),
        items: [
          {
            id: 'd1', name: 'Double Ka Meetha', price: 120, isVeg: true,
            rating: 4.4, ratingCount: 280, customisable: false, imageUrl: require('@assets/images/menu/indian_dessert.png'),
            desc: 'Hyderabadi bread pudding soaked in cardamom-flavoured milk syrup.'
          },
          {
            id: 'd2', name: 'Qubani Ka Meetha', price: 140, isVeg: true,
            rating: 4.5, ratingCount: 320, customisable: false, outOfStock: true, imageUrl: require('@assets/images/menu/indian_dessert.png'),
            desc: 'Sweet apricot dessert with cream and almonds, an Hyderabadi specialty.'
          },
        ],
      },
    ],
  },
};

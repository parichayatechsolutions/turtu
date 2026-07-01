export interface GroceryCategory {
  id: string;
  name: string;
  imageUrl: any; // using any for require() compatibility
  isNew?: boolean;
}

export interface GroceryItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  weight: string;
  imageUrl: any;
  inStock: boolean;
  categoryId: string;
  isVeg?: boolean;
  brand?: string;
  subcat?: string;
  rating?: number;
  ratingCount?: number;
  lowStock?: number;
  oos?: boolean;
  fresh?: boolean;
  discount?: number;
}

export interface ProductVariant {
  id: string;
  weight: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  stock: number;
  best?: boolean;
}

export interface ProductDetail extends GroceryItem {
  variants: ProductVariant[];
  images?: any[];
  description: string;
  countryOfOrigin: string;
  manufacturer: string;
  nutrition: { label: string; value: string }[];
  storageInfo: string;
  afterOpening: string;
  usageIdeas: string;
  highlights: { icon: string; label: string; value: string }[];
  reviews?: {
    summary: {
      rating: number;
      totalRatings: number;
      fiveStar: number;
      fourStar: number;
      threeStar: number;
      twoStar: number;
      oneStar: number;
    };
    list: {
      id: string;
      user: string;
      rating: number;
      time: string;
      text: string;
      helpful: number;
    }[];
  };
}

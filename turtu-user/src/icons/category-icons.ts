import type { LucideIcon } from 'lucide-react-native';
import { ShoppingBag, BookOpen, Gem, Palette, Leaf, UtensilsCrossed, ShoppingCart, Store, Package } from '@/icons/index';
import type { ServiceTileKey } from '@/features/home-dashboard/types';

export const storeCategoryIcons: Record<string, LucideIcon> = {
  Apparel: ShoppingBag,
  Books: BookOpen,
  Jewellery: Gem,
  Arts: Palette,
  Florist: Leaf,
};

export const searchCategoryIcons: Record<ServiceTileKey, LucideIcon> = {
  food: UtensilsCrossed,
  grocery: ShoppingCart,
  stores: Store,
  parcel: Package,
};

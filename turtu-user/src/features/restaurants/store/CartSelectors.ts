import type { RootState } from '@/store';

export const selectCartItems = (s: RootState) => s.cart.items;
export const selectCartRestaurantId = (s: RootState) => s.cart.restaurantId;

export const selectCartItemQty = (itemId: string) => (s: RootState) =>
  s.cart.items.filter((i) => i.itemId === itemId).reduce((sum, item) => sum + item.qty, 0);

export const selectCartTotal = (s: RootState) =>
  s.cart.items.reduce((sum, i) => {
    const addonPrice = i.customisation?.totalAddonPrice ?? 0;
    return sum + (i.price + addonPrice) * i.qty;
  }, 0);

export const selectCartCount = (s: RootState) =>
  s.cart.items.reduce((sum, i) => sum + i.qty, 0);

export const selectCartInstructions = (itemId: string) => (s: RootState) => {
  const matches = s.cart.items.filter((i) => i.itemId === itemId);
  return matches.length > 0 ? matches[matches.length - 1].instructions ?? '' : '';
};

/**
 * Selectors for the localStoreCart Redux slice.
 */
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/index';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';

export const selectLocalCartState = (s: RootState) => s.localStoreCart;

export const selectActiveStoreGroups = createSelector(
  [(s: RootState) => s.localStoreCart.storeGroups],
  (storeGroups): StoreGroup[] => storeGroups.filter((g) => g.items.length > 0)
);

export const selectLocalCartTotalItems = (s: RootState): number =>
  s.localStoreCart.storeGroups.reduce(
    (sum, g) => sum + g.items.reduce((s2, it) => s2 + it.qty, 0),
    0,
  );

/** Item count for a specific store — used by FloatingCartBar on store-detail. */
export const selectLocalCartItemsForStore =
  (storeId: string) =>
  (s: RootState): number =>
    s.localStoreCart.storeGroups
      .find((g) => g.storeId === storeId)
      ?.items.reduce((sum, it) => sum + it.qty, 0) ?? 0;

/** Subtotal for a specific store in paise. 0 if not in cart. */
export const selectLocalStoreSubtotal =
  (storeId: string) =>
  (s: RootState): number =>
    s.localStoreCart.storeGroups
      .find((g) => g.storeId === storeId)
      ?.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0) ?? 0;

/** Qty of a specific item across the whole cart (0 if not found). */
export const selectLocalItemQty =
  (itemId: string) =>
  (s: RootState): number =>
    s.localStoreCart.storeGroups
      .flatMap((g) => g.items)
      .find((it) => it.id === itemId)?.qty ?? 0;

/** Memoized selector to get a flat array of all cart items */
export const selectAllLocalCartItems = createSelector(
  [(s: RootState) => s.localStoreCart.storeGroups],
  (storeGroups) => storeGroups.flatMap((g) => g.items)
);

export const selectLocalCartSubtotal = (s: RootState): number =>
  s.localStoreCart.storeGroups.reduce(
    (sum, g) =>
      sum + g.items.reduce((s2, it) => s2 + it.unitPriceInPaise * it.qty, 0),
    0,
  );

export const selectLocalCartDeliveryTotal = (s: RootState): number => {
  const active = selectActiveStoreGroups(s);
  return active.reduce((sum, g) => sum + g.deliveryFeeInPaise, 0);
};

export const selectLocalCartDiscount = (s: RootState): number =>
  s.localStoreCart.appliedCoupon?.discountInPaise ?? 0;

export const selectLocalCartGst = (s: RootState): number => {
  const sub = selectLocalCartSubtotal(s);
  const delivery = selectLocalCartDeliveryTotal(s);
  const discount = selectLocalCartDiscount(s);
  return Math.round((sub - discount) * 0.18 + delivery * 0.05);
};

export const selectLocalCartGrandTotal = (s: RootState): number => {
  const sub = selectLocalCartSubtotal(s);
  const delivery = selectLocalCartDeliveryTotal(s);
  const discount = selectLocalCartDiscount(s);
  const gst = selectLocalCartGst(s);
  return sub + delivery - discount + gst;
};

export const selectLocalCartBelowMinimum = (s: RootState): boolean => {
  const active = selectActiveStoreGroups(s);
  return active.some((g) => {
    if (g.minOrderInPaise <= 0) return false;
    const sub = g.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0);
    return sub < g.minOrderInPaise;
  });
};

export const selectLocalCartIsEmpty = (s: RootState): boolean =>
  selectLocalCartTotalItems(s) === 0;

export const selectLocalCartCheckoutDisabled = (s: RootState): boolean =>
  selectLocalCartIsEmpty(s) || selectLocalCartBelowMinimum(s);

export const selectLocalAppliedCoupon = (s: RootState) =>
  s.localStoreCart.appliedCoupon;

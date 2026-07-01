/**
 * Grocery cart selectors — all bill computation lives here.
 * Values returned in paise; presentation layer divides by 100.
 */
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import type { GroceryBillBreakdown } from '@/features/grocery/grocery-cart/types/cart';
import {
  GROCERY_MIN_ORDER_PAISE,
  GROCERY_FREE_DELIVERY_PAISE,
  GROCERY_DELIVERY_FEE_PAISE,
  GROCERY_GST_RATE,
  GROCERY_PLATFORM_FEE_PAISE,
  GROCERY_EXPIRY_DAYS } from '@/features/grocery/grocery-cart/store/grocery-cart-slice';

// ── Raw selectors ──────────────────────────────────────────────────────────
export const selectGroceryItems = (s: RootState) => s.groceryCart.items;
export const selectGroceryAppliedCoupons = (s: RootState) => s.groceryCart.appliedCoupons;
export const selectGroceryTipInPaise = (s: RootState) => s.groceryCart.tipInPaise;
export const selectCharityRoundUpEnabled = (s: RootState) => s.groceryCart.charityRoundUpEnabled;
export const selectGroceryLastActivity = (s: RootState) => s.groceryCart.lastActivityAt;
export const selectGroceryEta = (s: RootState) => s.groceryCart.etaMinutes;
export const selectGroceryAddress = (s: RootState) => s.groceryCart.deliveryAddress;
export const selectLastSubstitution = (s: RootState) => s.groceryCart.lastSubstitution;

// ── Per-item quantity helper ───────────────────────────────────────────────
export const selectGroceryItemQuantity = (id: string) => (s: RootState) =>
  s.groceryCart.items.find((i) => i.id === id)?.quantity ?? 0;

// ── Quantity map (id → qty) for product cards ─────────────────────────────
export const selectGroceryCartMap = createSelector(
  selectGroceryItems,
  (items): Record<string, number> => {
    const map: Record<string, number> = {};
    for (const item of items) {
      map[item.id] = item.quantity;
    }
    return map;
  },
);

// ── Total item count ───────────────────────────────────────────────────────
export const selectGroceryItemCount = createSelector(
  selectGroceryItems,
  (items) => items.filter((i) => i.isAvailable).reduce((sum, i) => sum + i.quantity, 0),
);

// ── Days until expiry ──────────────────────────────────────────────────────
export const selectGroceryDaysUntilExpiry = createSelector(
  selectGroceryLastActivity,
  selectGroceryItems,
  (lastActivity, items): number | null => {
    if (!lastActivity || items.length === 0) return null;
    const daysSince = (Date.now() - lastActivity) / (1000 * 60 * 60 * 24);
    return Math.max(0, GROCERY_EXPIRY_DAYS - daysSince);
  },
);

// ── Full bill breakdown ────────────────────────────────────────────────────
export const selectGroceryBillBreakdown = createSelector(
  selectGroceryItems,
  selectGroceryAppliedCoupons,
  selectGroceryTipInPaise,
  selectCharityRoundUpEnabled,
  selectGroceryDaysUntilExpiry,
  (items, appliedCoupons, tipInPaise, charityEnabled, daysUntilExpiry): GroceryBillBreakdown => {
    const availableItems = items.filter((i) => i.isAvailable);

    const itemTotalInPaise = availableItems.reduce(
      (sum, i) => sum + i.priceInPaise * i.quantity, 0,
    );

    const itemDiscountInPaise = availableItems.reduce((sum, i) => {
      if (!i.originalPriceInPaise) return sum;
      return sum + (i.originalPriceInPaise - i.priceInPaise) * i.quantity;
    }, 0);

    const couponDiscountInPaise = appliedCoupons.reduce(
      (sum, c) => sum + c.discountInPaise, 0,
    );

    const deliveryFree = itemTotalInPaise >= GROCERY_FREE_DELIVERY_PAISE;
    const deliveryFeeInPaise =
      itemTotalInPaise > 0 ? (deliveryFree ? 0 : GROCERY_DELIVERY_FEE_PAISE) : 0;

    const platformFeeInPaise = itemTotalInPaise > 0 ? GROCERY_PLATFORM_FEE_PAISE : 0;
    const taxInPaise = Math.round(itemTotalInPaise * GROCERY_GST_RATE);

    const subtotalBeforeCharity =
      itemTotalInPaise -
      couponDiscountInPaise +
      deliveryFeeInPaise +
      platformFeeInPaise +
      taxInPaise +
      tipInPaise;

    // Charity: round to next ₹10 multiple (1000 paise)
    let charityAmountInPaise = 0;
    if (charityEnabled && subtotalBeforeCharity > 0) {
      const remainder = subtotalBeforeCharity % 1000;
      charityAmountInPaise = remainder === 0 ? 0 : 1000 - remainder;
    }

    const grandTotalInPaise = subtotalBeforeCharity + charityAmountInPaise;
    const totalSavingsInPaise = itemDiscountInPaise + couponDiscountInPaise + (deliveryFree && itemTotalInPaise > 0 ? GROCERY_DELIVERY_FEE_PAISE : 0);

    const belowMinimum = itemTotalInPaise > 0 && itemTotalInPaise < GROCERY_MIN_ORDER_PAISE;
    const shortfallInPaise = belowMinimum ? GROCERY_MIN_ORDER_PAISE - itemTotalInPaise : 0;

    const totalWeightGrams = availableItems.reduce(
      (sum, i) => sum + i.weightGrams * i.quantity, 0,
    );

    const itemCount = availableItems.reduce((sum, i) => sum + i.quantity, 0);

    return {
      itemTotalInPaise,
      itemDiscountInPaise,
      couponDiscountInPaise,
      deliveryFeeInPaise,
      deliveryFree,
      platformFeeInPaise,
      taxInPaise,
      tipInPaise,
      charityAmountInPaise,
      grandTotalInPaise,
      totalSavingsInPaise,
      belowMinimum,
      shortfallInPaise,
      totalWeightGrams,
      itemCount,
      daysUntilExpiry };
  },
);

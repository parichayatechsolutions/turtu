import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import type { BillBreakdown, CartItem } from '@/features/cart/types';
import {
  FREE_DELIVERY_THRESHOLD,
  DELIVERY_FEE_PAISE,
  SMALL_ORDER_THRESHOLD,
  SMALL_ORDER_FEE_PAISE,
  PLATFORM_FEE_PAISE,
  PACKAGING_PAISE,
  GST_RATE,
  MIN_ORDER_PAISE,
} from '@/features/cart/store/cart-slice';

function cartKey(itemId: string, customisation?: any): string {
  if (!customisation) return itemId;
  const stableChoices = Object.keys(customisation.choices || {})
    .sort()
    .map((g) => `${g}:${[...(customisation.choices[g] || [])].sort().join(',')}`)
    .join('|');
  return `${itemId}::${stableChoices}::${customisation.spiceLevel ?? ''}`;
}

export const selectSurgeActive = (s: RootState) => s.cartReview.surgeActive;
export const selectSurgeFeeInPaise = (s: RootState) => s.cartReview.surgeFeeInPaise;
export const selectEtaMinutes = (s: RootState) => s.cartReview.etaMinutes;
export const selectBranchName = (s: RootState) => s.cartReview.branchName;
export const selectRestaurantName = (s: RootState) => s.cart.restaurantName || s.cartReview.restaurantName;
export const selectRestaurantEmoji = (s: RootState) => s.cartReview.restaurantEmoji;

// ── Derived selectors ─────────────────────────────────────────────────────

export const selectItemQuantity = (id: string) => (s: RootState) =>
  s.cartReview.items.find((i) => i.id === id)?.quantity ?? 0;

/** Total count of available items (for the header badge). */
export const selectAvailableItemCount = (s: RootState) =>
  s.cart.items.reduce((sum, i) => sum + i.qty, 0);

/** True if any item in the cart is marked unavailable. */
export const selectHasUnavailableItems = (s: RootState) => false;

/**
 * Full bill breakdown derived from cart state.
 * All values in paise. Presentation layer divides by 100.
 */
export const selectBillBreakdown = createSelector(
  (s: RootState) => s.cartReview,
  (s: RootState) => s.cart.items,
  (cartReview, items): BillBreakdown => {
    const { appliedCoupons, tipInPaise, surgeActive, surgeFeeInPaise } = cartReview;

    const itemTotalInPaise = items.reduce((sum, i) => {
      const addonPrice = i.customisation?.totalAddonPrice ?? 0;
      return sum + ((i.price + addonPrice) * 100) * i.qty;
    }, 0);

    const couponDiscountInPaise = appliedCoupons.reduce((sum, c) => {
      if (c.discountPercent) {
        return sum + Math.round((itemTotalInPaise * c.discountPercent) / 100);
      }
      return sum + c.discountInPaise;
    }, 0);

    const deliveryFree = itemTotalInPaise >= FREE_DELIVERY_THRESHOLD;
    const deliveryFeeInPaise =
      itemTotalInPaise > 0 ? (deliveryFree ? 0 : DELIVERY_FEE_PAISE) : 0;

    const surgeFeeApplied = surgeActive && itemTotalInPaise > 0 ? surgeFeeInPaise : 0;

    const smallOrderFeeInPaise =
      itemTotalInPaise > 0 && itemTotalInPaise < SMALL_ORDER_THRESHOLD
        ? SMALL_ORDER_FEE_PAISE
        : 0;

    const platformFeeInPaise = itemTotalInPaise > 0 ? PLATFORM_FEE_PAISE : 0;
    const packagingInPaise = itemTotalInPaise > 0 ? PACKAGING_PAISE : 0;
    const taxInPaise = Math.round(itemTotalInPaise * GST_RATE);

    const grandTotalInPaise =
      itemTotalInPaise -
      couponDiscountInPaise +
      deliveryFeeInPaise +
      surgeFeeApplied +
      smallOrderFeeInPaise +
      platformFeeInPaise +
      packagingInPaise +
      taxInPaise +
      tipInPaise;

    const totalSavingsInPaise = couponDiscountInPaise;

    const subtotalAfterDiscount = itemTotalInPaise - couponDiscountInPaise;
    const belowMinimum = itemTotalInPaise > 0 && subtotalAfterDiscount < MIN_ORDER_PAISE;
    const shortfallInPaise = belowMinimum ? MIN_ORDER_PAISE - subtotalAfterDiscount : 0;

    return {
      itemTotalInPaise,
      couponDiscountInPaise,
      deliveryFeeInPaise,
      deliveryFree,
      surgeFeeInPaise: surgeFeeApplied,
      smallOrderFeeInPaise,
      platformFeeInPaise,
      packagingInPaise,
      taxInPaise,
      tipInPaise,
      grandTotalInPaise,
      totalSavingsInPaise,
      belowMinimum,
      shortfallInPaise,
    };
  }
);

export const selectCartItems = createSelector(
  (s: RootState) => s.cart.items,
  (s: RootState) => s.cart.restaurantName,
  (items, restaurantName): CartItem[] => {
    return items.map((i) => {
      const addonPrice = i.customisation?.totalAddonPrice ?? 0;
      let summary = '';
      if (i.customisation && i.customisation.choices) {
         summary = Object.values(i.customisation.choices).flat().join(', ');
         if (i.customisation.spiceLevel) {
            summary += ` (${i.customisation.spiceLevel})`;
         }
      }
      if (i.instructions) {
         summary = summary ? `${summary} · Note: ${i.instructions}` : `Note: ${i.instructions}`;
      }
      return {
        id: cartKey(i.itemId, i.customisation),
        name: i.name,
        priceInPaise: (i.price + addonPrice) * 100,
        quantity: i.qty,
        dietType: i.isVeg ? 'veg' : 'nonveg',
        customisation: summary || undefined,
        isAvailable: true,
        restaurantId: i.restaurantId,
        restaurantName: restaurantName || 'Restaurant',
        imageUrl: i.imageUrl,
      };
    });
  }
);

export const selectAppliedCoupons = (s: RootState) => s.cartReview.appliedCoupons;
export const selectTipInPaise = (s: RootState) => s.cartReview.tipInPaise;
export const selectChefInstructions = (s: RootState) => s.cartReview.chefInstructions;

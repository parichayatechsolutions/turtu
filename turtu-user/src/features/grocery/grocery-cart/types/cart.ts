/**
 * Grocery cart feature types.
 *
 * Separate from the food cart types to accommodate grocery-specific fields
 * like weight, charity round-up, and 7-day expiry timestamp.
 */

export type GroceryCartItem = {
  id: string;
  name: string;
  priceInPaise: number;            // Always store money as paise
  originalPriceInPaise?: number;   // For showing crossed-out MRP
  quantity: number;
  weightLabel: string;             // e.g. "500 g", "1 L", "2 kg"
  weightGrams: number;             // Used to compute header total weight
  imageUrl: any;                   // require() for local assets
  categoryId: string;
  isAvailable: boolean;            // false when out-of-stock post-order
  substitutedFrom?: string;        // Name of the item it replaced
  brand?: string;
  isVeg?: boolean;
};

export type GroceryAppliedCoupon = {
  code: string;
  discountInPaise: number;
  label: string;
  minimumOrderInPaise: number;
  isExclusive: boolean;
};

export type GroceryCartState = {
  items: GroceryCartItem[];
  appliedCoupons: GroceryAppliedCoupon[];
  tipInPaise: number;
  charityRoundUpEnabled: boolean;
  lastActivityAt: number | null;   // Unix ms — for 7-day expiry
  etaMinutes: number;
  deliveryAddress: string;
  lastSubstitution?: { originalName: string, newName: string, newId: string, priceDiff: number } | null;
};

/**
 * Computed bill breakdown for grocery cart.
 * Derived in a selector — never stored in Redux.
 */
export type GroceryBillBreakdown = {
  itemTotalInPaise: number;
  itemDiscountInPaise: number;     // MRP vs selling price savings
  couponDiscountInPaise: number;
  deliveryFeeInPaise: number;
  deliveryFree: boolean;
  platformFeeInPaise: number;
  taxInPaise: number;
  tipInPaise: number;
  charityAmountInPaise: number;    // Round-up donation amount
  grandTotalInPaise: number;
  totalSavingsInPaise: number;
  belowMinimum: boolean;
  shortfallInPaise: number;
  totalWeightGrams: number;        // Header display
  itemCount: number;
  daysUntilExpiry: number | null;  // null if cart empty
};

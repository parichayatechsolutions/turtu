/**
 * Cart feature types.
 *
 * CartItem is the canonical shape for anything sitting in the cart.
 * Keep this file the single source of truth — slice, components, and
 * screens all import from here.
 */

export type DietType = 'veg' | 'nonveg';

export type CartItem = {
  id: string;
  name: string;
  priceInPaise: number;     // Always store money as paise to avoid float drift
  quantity: number;
  dietType: DietType;
  customisation?: string;   // Human-readable mod summary, e.g. "Full plate · Extra raita"
  imageUrl?: any;
  isAvailable: boolean;     // Set to false when restaurant marks out-of-stock
  restaurantId: string;
  restaurantName: string;
};

export type AppliedCoupon = {
  code: string;
  discountInPaise: number;
  label: string;            // e.g. "You saved ₹150 on this order"
  minimumOrderInPaise: number; // Invalidate if subtotal drops below this
  isExclusive: boolean;     // If true, removing this replaces any other exclusive coupon
  discountPercent?: number; // Optional percentage discount (e.g. 30 for 30% off)
};

export type TipOption = 0 | 10 | 20 | 30 | 50 | 'custom';

export type CartState = {
  items: CartItem[];
  appliedCoupons: AppliedCoupon[];
  tipInPaise: number;             // 0 means no tip
  chefInstructions: string;       // Free-text cooking instructions, max 200 chars
  surgeActive: boolean;           // Whether a surge fee is in effect
  surgeFeeInPaise: number;
  etaMinutes: number;             // Live delivery estimate
  branchName: string;             // Restaurant branch name for the header strip
  restaurantName: string;
  restaurantEmoji: string;        // Placeholder until image URLs land
};

/**
 * Convenience shape for the computed bill breakdown.
 * Derived inside a selector — never stored in Redux.
 */
export type BillBreakdown = {
  itemTotalInPaise: number;
  couponDiscountInPaise: number;
  deliveryFeeInPaise: number;
  deliveryFree: boolean;
  surgeFeeInPaise: number;
  smallOrderFeeInPaise: number;
  platformFeeInPaise: number;
  packagingInPaise: number;
  taxInPaise: number;
  tipInPaise: number;
  grandTotalInPaise: number;
  totalSavingsInPaise: number;
  belowMinimum: boolean;
  shortfallInPaise: number;
};

/**
 * Multi-Store Cart types — Screen 05/S31
 * PRD 9.6.2 domain model.
 *
 * Design principles for backend readiness:
 *  - All IDs are plain strings (UUIDs from API, or `${storeId}-${productId}` locally)
 *  - `image` is `any` to support both local require() and { uri: string } remote images
 *  - `logoVariant` is a plain string — no hardcoded enum values that would break
 *    as more stores are added. The UI falls back to a monogram avatar.
 *  - `modifiers` is a free-form string — in production this would be a structured
 *    object (variant id, customisation choices, message). Kept loose for now.
 */

export type CartItemId = string; // `${storeId}-${productId}` or API uuid

export type CartItem = {
  id: CartItemId;
  storeId: string;
  /** Product ID from the backend — kept for easy reconciliation during checkout */
  productId: string;
  name: string;
  unitPriceInPaise: number;
  qty: number;
  /**
   * Category determines the colour gradient / fallback avatar in the cart row.
   * Matches ProductCategory from local-stores types + extra 'book' / 'fallback'.
   */
  thumbVariant: 'cake' | 'pastry' | 'cookies' | 'bread' | 'coffee' | 'donut' | 'book' | 'fallback';
  /**
   * Product image — local require() for mock, or { uri: string } from API.
   * Undefined falls back to emoji / avatar.
   */
  image?: any;
  thumbEmoji?: string;
  /**
   * Modifier summary shown under the item name.
   * e.g. "500g · Eggless · Message: Happy Birthday 🎉"
   * In production: derived from variant + customisation objects.
   */
  modifiers?: string;
  isVeg?: boolean;
};

export type StoreGroup = {
  storeId: string;
  name: string;
  emoji: string;
  /**
   * Store logo image — local require() for mock, { uri: string } from API.
   * Undefined → monogram avatar using `emoji` field.
   */
  logoImage?: any;
  neighbourhood: string;
  distanceKm: number;
  rating: number;
  etaMinutes: number;
  /** 0 = free delivery */
  deliveryFeeInPaise: number;
  /** 0 = no minimum order */
  minOrderInPaise: number;
  items: CartItem[];
};

export type Coupon = {
  code: string;
  discountInPaise: number;
  title: string;
  description: string;
};

export type AppliedCoupon = {
  code: string;
  discountInPaise: number;
  title: string;
};

export type LocalStoreCartAddress = {
  label: string;
  line1: string;
  line2: string;
};

export type MultiStoreCartState = {
  storeGroups: StoreGroup[];
  appliedCoupon: AppliedCoupon | null;
  deliveryAddress: LocalStoreCartAddress;
};

/**
 * GroceryCartSlice — dedicated Redux slice for the grocery cart.
 *
 * Business rules:
 *  - 7-day expiry via lastActivityAt timestamp
 *  - Coupon auto-invalidation when subtotal drops below threshold
 *  - Charity round-up: rounds grand total to next ₹10 multiple
 *  - FREE delivery at ₹499 (49900 paise)
 *  - MOV ₹99 (9900 paise) to enable checkout
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { GroceryCartItem, GroceryAppliedCoupon, GroceryCartState } from '@/features/grocery/grocery-cart/types/cart';

// ─── Business Constants ─────────────────────────────────────────────────────
export const GROCERY_MIN_ORDER_PAISE = 9900;          // ₹99
export const GROCERY_FREE_DELIVERY_PAISE = 99900;     // ₹999 → FREE delivery
export const GROCERY_DELIVERY_FEE_PAISE = 2500;       // ₹25 flat
export const GROCERY_GST_RATE = 0.05;                 // 5%
export const GROCERY_PLATFORM_FEE_PAISE = 300;        // ₹3
export const GROCERY_EXPIRY_DAYS = 7;

// Named re-exports used by selectors
export {
  GROCERY_MIN_ORDER_PAISE as MIN_ORDER_PAISE,
  GROCERY_FREE_DELIVERY_PAISE as FREE_DELIVERY_THRESHOLD,
  GROCERY_DELIVERY_FEE_PAISE as DELIVERY_FEE_PAISE,
  GROCERY_GST_RATE as GST_RATE,
  GROCERY_PLATFORM_FEE_PAISE as PLATFORM_FEE_PAISE };

const initialState: GroceryCartState = {
  items: [],
  appliedCoupons: [],
  tipInPaise: 0,
  charityRoundUpEnabled: false,
  lastActivityAt: Date.now(),
  etaMinutes: 22,
  deliveryAddress: 'Koramangala 1st Block',
  lastSubstitution: null };

function touchActivity(state: GroceryCartState) {
  state.lastActivityAt = Date.now();
}

const groceryCartSlice = createSlice({
  name: 'groceryCart',
  initialState,
  reducers: {
    applySubstitute(state, action: PayloadAction<{ originalItemId: string, substitute: GroceryCartItem, priceDiff: number }>) {
      const { originalItemId, substitute, priceDiff } = action.payload;
      const origIdx = state.items.findIndex(i => i.id === originalItemId);
      if (origIdx === -1) return;
      const originalItem = state.items[origIdx];
      state.items.splice(origIdx, 1);
      
      const newSubstitute = {
        ...substitute,
        quantity: originalItem.quantity,
        substitutedFrom: originalItem.name };
      state.items.unshift(newSubstitute);
      
      state.lastSubstitution = {
        originalName: originalItem.name,
        newName: substitute.name,
        newId: substitute.id,
        priceDiff };
      touchActivity(state);
    },
    
    clearLastSubstitution(state) {
      state.lastSubstitution = null;
    },

    addGroceryItem(state, action: PayloadAction<Omit<GroceryCartItem, 'quantity' | 'isAvailable'>>) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        if (existing.quantity < 20) existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1, isAvailable: true });
      }
      touchActivity(state);
    },

    incrementGroceryItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity < 20) {
        item.quantity += 1;
        touchActivity(state);
      }
    },

    decrementGroceryItem(state, action: PayloadAction<string>) {
      const idx = state.items.findIndex((i) => i.id === action.payload);
      if (idx === -1) return;
      const item = state.items[idx];
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items.splice(idx, 1);
        if (state.lastSubstitution?.newId === action.payload) {
          state.lastSubstitution = null;
        }
      }
      touchActivity(state);
    },

    removeGroceryItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      if (state.lastSubstitution?.newId === action.payload) {
        state.lastSubstitution = null;
      }
      touchActivity(state);
    },

    setGroceryItemAvailability(state, action: PayloadAction<{ id: string; isAvailable: boolean }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.isAvailable = action.payload.isAvailable;
    },

    applyGroceryCoupon(state, action: PayloadAction<GroceryAppliedCoupon>) {
      const coupon = action.payload;
      if (coupon.isExclusive) {
        state.appliedCoupons = state.appliedCoupons.filter((c) => !c.isExclusive);
      }
      if (!state.appliedCoupons.find((c) => c.code === coupon.code)) {
        state.appliedCoupons.push(coupon);
      }
      touchActivity(state);
    },

    removeGroceryCoupon(state, action: PayloadAction<string>) {
      state.appliedCoupons = state.appliedCoupons.filter((c) => c.code !== action.payload);
    },

    invalidateGroceryCoupons(state) {
      const subtotal = state.items
        .filter((i) => i.isAvailable)
        .reduce((sum, i) => sum + i.priceInPaise * i.quantity, 0);
      state.appliedCoupons = state.appliedCoupons.filter(
        (c) => subtotal >= c.minimumOrderInPaise,
      );
    },

    setGroceryTip(state, action: PayloadAction<number>) {
      state.tipInPaise = action.payload * 100;
    },

    toggleCharityRoundUp(state) {
      state.charityRoundUpEnabled = !state.charityRoundUpEnabled;
    },

    setCharityRoundUp(state, action: PayloadAction<boolean>) {
      state.charityRoundUpEnabled = action.payload;
    },

    setGroceryEta(state, action: PayloadAction<number>) {
      state.etaMinutes = action.payload;
    },

    checkCartExpiry(state) {
      if (!state.lastActivityAt) return;
      const daysSinceActivity =
        (Date.now() - state.lastActivityAt) / (1000 * 60 * 60 * 24);
      if (daysSinceActivity >= GROCERY_EXPIRY_DAYS) {
        state.items = [];
        state.appliedCoupons = [];
        state.tipInPaise = 0;
        state.charityRoundUpEnabled = false;
        state.lastActivityAt = null;
      }
    },

    clearGroceryCart(state) {
      state.items = [];
      state.appliedCoupons = [];
      state.tipInPaise = 0;
      state.charityRoundUpEnabled = false;
      state.lastActivityAt = null;
    } } });

export const {
  applySubstitute,
  clearLastSubstitution,
  addGroceryItem,
  incrementGroceryItem,
  decrementGroceryItem,
  removeGroceryItem,
  setGroceryItemAvailability,
  applyGroceryCoupon,
  removeGroceryCoupon,
  invalidateGroceryCoupons,
  setGroceryTip,
  toggleCharityRoundUp,
  setCharityRoundUp,
  setGroceryEta,
  checkCartExpiry,
  clearGroceryCart } = groceryCartSlice.actions;

export default groceryCartSlice.reducer;

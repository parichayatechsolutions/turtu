import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, CartState, AppliedCoupon } from '@/features/cart/types';

// ─── Business Constants ────────────────────────────────────────────────────
const MIN_ORDER_PAISE = 9900;        // ₹99 minimum order
const FREE_DELIVERY_THRESHOLD = 34900; // ₹349 — free delivery above this
const DELIVERY_FEE_PAISE = 2500;     // ₹25 flat delivery fee
const SMALL_ORDER_THRESHOLD = 14900; // ₹149 — small order fee below this
const SMALL_ORDER_FEE_PAISE = 1500;  // ₹15 small order fee
const PLATFORM_FEE_PAISE = 500;      // ₹5 platform fee
const PACKAGING_PAISE = 1500;        // ₹15 packaging
const GST_RATE = 0.05;               // 5% GST

export {
  MIN_ORDER_PAISE,
  FREE_DELIVERY_THRESHOLD,
  DELIVERY_FEE_PAISE,
  SMALL_ORDER_THRESHOLD,
  SMALL_ORDER_FEE_PAISE,
  PLATFORM_FEE_PAISE,
  PACKAGING_PAISE,
  GST_RATE,
};

// ─── Initial state ────────────────────────────────────────────────────────
const initialState: CartState = {
  items: [],
  appliedCoupons: [],
  tipInPaise: 0,
  chefInstructions: '',
  surgeActive: false,
  surgeFeeInPaise: 1500, // ₹15 surge fee when active
  etaMinutes: 30,
  branchName: 'Koramangala 1st Block',
  restaurantName: '',
  restaurantEmoji: '🍛',
};

// ─── Slice ─────────────────────────────────────────────────────────────────
const cartSlice = createSlice({
  name: 'cartReview',
  initialState,
  reducers: {
    // ── Item quantity management ──────────────────────────────────────────
    addItem(state, action: PayloadAction<Omit<CartItem, 'quantity' | 'isAvailable'> & { quantity?: number }>) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      const qtyToAdd = action.payload.quantity || 1;
      if (existing) {
        if (existing.quantity + qtyToAdd <= 10) existing.quantity += qtyToAdd;
        else existing.quantity = 10;
      } else {
        // Clear cart if from a different restaurant
        if (state.items.length > 0 && state.items[0].restaurantId !== action.payload.restaurantId) {
           state.items = [];
        }
        state.items.push({ ...action.payload, quantity: qtyToAdd, isAvailable: true });
        state.restaurantName = action.payload.restaurantName;
      }
    },

    incrementItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity < 10) {
        item.quantity += 1;
      }
    },

    decrementItem(state, action: PayloadAction<string>) {
      const idx = state.items.findIndex((i) => i.id === action.payload);
      if (idx === -1) return;
      const item = state.items[idx];
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // Quantity hits 0 → remove from cart entirely
        state.items.splice(idx, 1);
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    // ── Availability toggle (for out-of-stock scenario) ───────────────────
    setItemAvailability(
      state,
      action: PayloadAction<{ id: string; isAvailable: boolean }>,
    ) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.isAvailable = action.payload.isAvailable;
    },

    // ── Coupon management ─────────────────────────────────────────────────
    applyCoupon(state, action: PayloadAction<AppliedCoupon>) {
      const coupon = action.payload;
      // If the incoming coupon is exclusive, remove any previously exclusive coupon first.
      if (coupon.isExclusive) {
        state.appliedCoupons = state.appliedCoupons.filter((c) => !c.isExclusive);
      }
      // Prevent duplicate codes
      if (!state.appliedCoupons.find((c) => c.code === coupon.code)) {
        state.appliedCoupons.push(coupon);
      }
    },

    removeCoupon(state, action: PayloadAction<string>) {
      state.appliedCoupons = state.appliedCoupons.filter(
        (c) => c.code !== action.payload,
      );
    },

    // Called after quantity changes — auto-removes coupons whose minimum is no longer met.
    invalidateIneligibleCoupons(state, action: PayloadAction<number>) {
      const subtotal = action.payload;
      state.appliedCoupons = state.appliedCoupons.filter(
        (c) => subtotal >= c.minimumOrderInPaise,
      );
    },

    // ── Tip ──────────────────────────────────────────────────────────────
    setTip(state, action: PayloadAction<number>) {
      // Passing 0 deselects the tip
      state.tipInPaise = action.payload * 100;
    },

    // ── Chef instructions ─────────────────────────────────────────────────
    setChefInstructions(state, action: PayloadAction<string>) {
      // Hard 200-char cap enforced here too (belt-and-suspenders alongside UI maxLength)
      state.chefInstructions = action.payload.slice(0, 200);
    },

    // ── Surge ─────────────────────────────────────────────────────────────
    setSurge(state, action: PayloadAction<boolean>) {
      state.surgeActive = action.payload;
    },

    // ── ETA ────────────────────────────────────────────────────────────────
    setEta(state, action: PayloadAction<number>) {
      state.etaMinutes = action.payload;
    },

    // ── Clear entire cart (e.g. restaurant conflict) ──────────────────────
    clearCart(state) {
      state.items = [];
      state.appliedCoupons = [];
      state.tipInPaise = 0;
      state.chefInstructions = '';
    },
  },
});

export const {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  setItemAvailability,
  applyCoupon,
  removeCoupon,
  invalidateIneligibleCoupons,
  setTip,
  setChefInstructions,
  setSurge,
  setEta,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

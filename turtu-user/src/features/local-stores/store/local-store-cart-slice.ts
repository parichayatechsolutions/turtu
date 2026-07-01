
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { MOCK_INITIAL_CART } from '@/features/local-stores/services/mock-data';
import type { StoreGroup, CartItem, AppliedCoupon, MultiStoreCartState } from '@/features/local-stores/types/cart-types';


const initialState: MultiStoreCartState = {
  storeGroups: [],
  appliedCoupon: null,
  deliveryAddress: MOCK_INITIAL_CART.deliveryAddress,
};


function findGroup(state: MultiStoreCartState, storeId: string): StoreGroup | undefined {
  return state.storeGroups.find((g) => g.storeId === storeId);
}

function findItem(group: StoreGroup, itemId: string): CartItem | undefined {
  return group.items.find((it) => it.id === itemId);
}


const localStoreCartSlice = createSlice({
  name: 'localStoreCart',
  initialState,
  reducers: {

    addItemToLocalCart(
      state,
      action: PayloadAction<{ storeGroup: Omit<StoreGroup, 'items'>; item: CartItem }>,
    ) {
      const { storeGroup, item } = action.payload;
      let group = findGroup(state, storeGroup.storeId);

      if (!group) {
        state.storeGroups.push({ ...storeGroup, items: [{ ...item, qty: item.qty || 1 }] });
      } else {
        const existing = findItem(group, item.id);
        if (existing) {
          existing.qty = Math.min(existing.qty + (item.qty || 1), 20);
        } else {
          group.items.push({ ...item, qty: item.qty || 1 });
        }
      }
    },


    incrementLocalItem(state, action: PayloadAction<string>) {
      const itemId = action.payload;
      for (const g of state.storeGroups) {
        const it = findItem(g, itemId);
        if (it) {
          it.qty = Math.min(it.qty + 1, 20);
          return;
        }
      }
    },


    decrementLocalItem(state, action: PayloadAction<string>) {
      const itemId = action.payload;
      for (let gi = 0; gi < state.storeGroups.length; gi++) {
        const g = state.storeGroups[gi];
        const idx = g.items.findIndex((it) => it.id === itemId);
        if (idx === -1) continue;

        if (g.items[idx].qty > 1) {
          g.items[idx].qty -= 1;
        } else {
          g.items.splice(idx, 1);
          if (g.items.length === 0) {
            state.storeGroups.splice(gi, 1);
          }
        }
        return;
      }
    },

    /**
     * Remove a specific item entirely regardless of qty.
     */
    removeLocalItem(state, action: PayloadAction<string>) {
      const itemId = action.payload;
      for (let gi = 0; gi < state.storeGroups.length; gi++) {
        const g = state.storeGroups[gi];
        const idx = g.items.findIndex((it) => it.id === itemId);
        if (idx !== -1) {
          g.items.splice(idx, 1);
          if (g.items.length === 0) {
            state.storeGroups.splice(gi, 1);
          }
          return;
        }
      }
    },

    /**
     * Remove all items for a given store (e.g. user aborts mid-order).
     */
    removeLocalStoreGroup(state, action: PayloadAction<string>) {
      state.storeGroups = state.storeGroups.filter(
        (g) => g.storeId !== action.payload,
      );
    },

    // ── Coupon ──────────────────────────────────────────────────────────────

    applyLocalCoupon(state, action: PayloadAction<AppliedCoupon>) {
      state.appliedCoupon = action.payload;
    },

    removeLocalCoupon(state) {
      state.appliedCoupon = null;
    },

    // ── Address ──────────────────────────────────────────────────────────────

    setLocalDeliveryAddress(
      state,
      action: PayloadAction<MultiStoreCartState['deliveryAddress']>,
    ) {
      state.deliveryAddress = action.payload;
    },

    // ── Clear entire cart ────────────────────────────────────────────────────

    clearLocalCart(state) {
      state.storeGroups = [];
      state.appliedCoupon = null;
    },

    /** Dev / test utility: reset to the PRD 9.6.2 mock data */
    resetToMock(state) {
      state.storeGroups = MOCK_INITIAL_CART.storeGroups;
      state.appliedCoupon = null;
      state.deliveryAddress = MOCK_INITIAL_CART.deliveryAddress;
    },
  },
});

export const {
  addItemToLocalCart,
  incrementLocalItem,
  decrementLocalItem,
  removeLocalItem,
  removeLocalStoreGroup,
  applyLocalCoupon,
  removeLocalCoupon,
  setLocalDeliveryAddress,
  clearLocalCart,
  resetToMock,
} = localStoreCartSlice.actions;

export default localStoreCartSlice.reducer;

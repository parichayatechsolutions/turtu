import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, CartState } from '@/features/restaurants/types';

const initialState: CartState = { items: [], restaurantId: null, restaurantName: null };

// Unique key per item+customisation combo so different customisations stack separately
function cartKey(itemId: string, customisation?: CartItem['customisation']): string {
  if (!customisation) return itemId;
  const stableChoices = Object.keys(customisation.choices)
    .sort()
    .map((g) => `${g}:${[...customisation.choices[g]].sort().join(',')}`)
    .join('|');
  return `${itemId}::${stableChoices}::${customisation.spiceLevel ?? ''}`;
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<Omit<CartItem, 'qty'> & { customisation?: CartItem['customisation'], restaurantName?: string }>
    ) {
      const { itemId, restaurantId, customisation, restaurantName } = action.payload;
      // Clear cart when switching restaurants
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
      }
      state.restaurantId = restaurantId;
      if (restaurantName) {
        state.restaurantName = restaurantName;
      }
      const key = cartKey(itemId, customisation);
      const existing = state.items.find((i) => cartKey(i.itemId, i.customisation) === key);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
    },
    removeFromCart(state, action: PayloadAction<{ itemId: string; customisation?: CartItem['customisation'] }>) {
      if (action.payload.customisation) {
        const key = cartKey(action.payload.itemId, action.payload.customisation);
        const idx = state.items.findIndex((i) => cartKey(i.itemId, i.customisation) === key);
        if (idx !== -1) {
          if (state.items[idx].qty > 1) {
            state.items[idx].qty -= 1;
          } else {
            state.items.splice(idx, 1);
            if (state.items.length === 0) {
              state.restaurantId = null;
              state.restaurantName = null;
            }
          }
        }
      } else {
        // No specific customisation provided (e.g. from the quick '-' button on the card)
        // Find the last added instance of this itemId and decrement it.
        for (let i = state.items.length - 1; i >= 0; i--) {
          if (state.items[i].itemId === action.payload.itemId) {
            if (state.items[i].qty > 1) {
              state.items[i].qty -= 1;
            } else {
              state.items.splice(i, 1);
              if (state.items.length === 0) {
                state.restaurantId = null;
                state.restaurantName = null;
              }
            }
            break;
          }
        }
      }
    },
    updateCartItem(
      state,
      action: PayloadAction<{
        itemId: string;
        oldCustomisation?: CartItem['customisation'];
        newItem: Omit<CartItem, 'qty'> & { customisation?: CartItem['customisation'] };
        qty: number;
      }>
    ) {
      const { itemId, oldCustomisation, newItem, qty } = action.payload;
      const oldKey = cartKey(itemId, oldCustomisation);
      const oldIdx = state.items.findIndex((i) => cartKey(i.itemId, i.customisation) === oldKey);
      if (oldIdx !== -1) {
        state.items.splice(oldIdx, 1);
      }
      
      const newKey = cartKey(newItem.itemId, newItem.customisation);
      const existing = state.items.find((i) => cartKey(i.itemId, i.customisation) === newKey);
      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({ ...newItem, qty });
      }
    },
    setInstructions(state, action: PayloadAction<{ itemId: string; text: string }>) {
      for (let i = state.items.length - 1; i >= 0; i--) {
        if (state.items[i].itemId === action.payload.itemId) {
          state.items[i].instructions = action.payload.text;
          break;
        }
      }
    },
    clearCart(state) {
      state.items = [];
      state.restaurantId = null;
      state.restaurantName = null;
    },
  },
});

export const { addToCart, removeFromCart, updateCartItem, setInstructions, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

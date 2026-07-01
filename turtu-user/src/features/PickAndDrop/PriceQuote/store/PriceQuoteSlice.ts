import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PickMode, PayerMode, PriceQuoteState } from '@/features/PickAndDrop/types';

const initialState: PriceQuoteState = {
  pickMode: 'instant',
  payerMode: 'sender',
  selectedDay: 1,
  selectedSlot: '9-9:30',
  promoApplied: false,
  surgeApplied: false,
  distanceKm: 8.5,
  distanceBand: 1,
};

const priceQuoteSlice = createSlice({
  name: 'priceQuote',
  initialState,
  reducers: {
    setPickMode(state, action: PayloadAction<PickMode>) {
      state.pickMode = action.payload;
    },
    setPayerMode(state, action: PayloadAction<PayerMode>) {
      state.payerMode = action.payload;
    },
    setSelectedDay(state, action: PayloadAction<number>) {
      state.selectedDay = action.payload;
    },
    setSelectedSlot(state, action: PayloadAction<string>) {
      state.selectedSlot = action.payload;
    },
    setPromoApplied(state, action: PayloadAction<boolean>) {
      state.promoApplied = action.payload;
    },
    setSurgeApplied(state, action: PayloadAction<boolean>) {
      state.surgeApplied = action.payload;
    },
  },
});

export const { setPickMode, setPayerMode, setSelectedDay, setSelectedSlot, setPromoApplied, setSurgeApplied } = priceQuoteSlice.actions;
export default priceQuoteSlice.reducer;

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BookingScenario, BookingConfirmedState } from '@/features/PickAndDrop/types';

const initialState: BookingConfirmedState = {
  scenario: 'instant',
  cancelWindowExpiresAt: null,
  receiverPaymentExpiresAt: null,
};

const bookingConfirmedSlice = createSlice({
  name: 'bookingConfirmed',
  initialState,
  reducers: {
    setScenario(state, action: PayloadAction<BookingScenario>) {
      state.scenario = action.payload;
    },
    setCancelWindowExpiresAt(state, action: PayloadAction<number | null>) {
      state.cancelWindowExpiresAt = action.payload;
    },
    setReceiverPaymentExpiresAt(state, action: PayloadAction<number | null>) {
      state.receiverPaymentExpiresAt = action.payload;
    },
  },
});

export const { setScenario, setCancelWindowExpiresAt, setReceiverPaymentExpiresAt } = bookingConfirmedSlice.actions;
export default bookingConfirmedSlice.reducer;

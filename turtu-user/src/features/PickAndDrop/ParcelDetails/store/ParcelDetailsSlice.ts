import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ParcelDetailsState, ParcelSize } from '@/features/PickAndDrop/types';

const initialState: ParcelDetailsState = {
  size: 'small',
  isFragile: false,
  description: '',
  parcelsCount: 1,
};

const parcelDetailsSlice = createSlice({
  name: 'parcelDetails',
  initialState,
  reducers: {
    setSize(state, action: PayloadAction<ParcelSize>) {
      state.size = action.payload;
    },
    toggleFragile(state) {
      state.isFragile = !state.isFragile;
    },
    setDescription(state, action: PayloadAction<string>) {
      state.description = action.payload;
    },
    incrementParcels(state) {
      if (state.parcelsCount < 5) {
        state.parcelsCount++;
      }
    },
    decrementParcels(state) {
      if (state.parcelsCount > 1) {
        state.parcelsCount--;
      }
    },
    resetParcelDetails() {
      return initialState;
    },
  },
});

export const {
  setSize,
  toggleFragile,
  setDescription,
  incrementParcels,
  decrementParcels,
  resetParcelDetails,
} = parcelDetailsSlice.actions;

export default parcelDetailsSlice.reducer;

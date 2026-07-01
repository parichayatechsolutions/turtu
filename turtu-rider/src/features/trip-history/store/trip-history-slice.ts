import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { TripCategoryFilter } from '../types';

type TripHistoryState = {
  selectedCategory: TripCategoryFilter;
  expandedTripId: string | null;
};

const initialState: TripHistoryState = {
  selectedCategory: 'all',
  expandedTripId: null,
};

const tripHistorySlice = createSlice({
  name: 'tripHistory',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<TripCategoryFilter>) {
      state.selectedCategory = action.payload;
    },
    setExpandedTripId(state, action: PayloadAction<string | null>) {
      state.expandedTripId = action.payload;
    },
    toggleExpandedTripId(state, action: PayloadAction<string>) {
      state.expandedTripId = state.expandedTripId === action.payload ? null : action.payload;
    },
  },
});

export const { setCategory, setExpandedTripId, toggleExpandedTripId } = tripHistorySlice.actions;
export default tripHistorySlice.reducer;

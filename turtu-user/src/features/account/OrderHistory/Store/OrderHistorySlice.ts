import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { OrderVertical, SortOption, FilterStatus } from '@/features/account/OrderHistory/Types';

type OrderHistoryState = {
  activeVertical: OrderVertical;
  activeSort: SortOption;
  activeFilterStatus: FilterStatus;
  searchQuery: string;
  hasActiveFilters: boolean;
};

const initialState: OrderHistoryState = {
  activeVertical: 'all',
  activeSort: 'newest',
  activeFilterStatus: 'all',
  searchQuery: '',
  hasActiveFilters: false,
};

const orderHistorySlice = createSlice({
  name: 'orderHistory',
  initialState,
  reducers: {
    setVertical(state, action: PayloadAction<OrderVertical>) {
      state.activeVertical = action.payload;
    },
    setSort(state, action: PayloadAction<SortOption>) {
      state.activeSort = action.payload;
    },
    setFilterStatus(state, action: PayloadAction<FilterStatus>) {
      state.activeFilterStatus = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    clearFilters(state) {
      state.activeVertical = 'all';
      state.activeSort = 'newest';
      state.activeFilterStatus = 'all';
      state.searchQuery = '';
      state.hasActiveFilters = false;
    },
    setHasActiveFilters(state, action: PayloadAction<boolean>) {
      state.hasActiveFilters = action.payload;
    },
  },
});

export const {
  setVertical,
  setSort,
  setFilterStatus,
  setSearchQuery,
  clearFilters,
  setHasActiveFilters,
} = orderHistorySlice.actions;

export default orderHistorySlice.reducer;

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { SortOption, FilterOption, RestaurantsState } from '@/features/restaurants/types';

const initialState: RestaurantsState = {
  activeSort: 'relevance',
  activeFilters: [],
  activeCuisine: 'all',
  searchQuery: '',
};

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    setSort(state, action: PayloadAction<SortOption>) {
      state.activeSort = action.payload;
    },
    toggleFilter(state, action: PayloadAction<FilterOption>) {
      const filter = action.payload;
      if (state.activeFilters.includes(filter)) {
        state.activeFilters = state.activeFilters.filter((f) => f !== filter);
      } else {
        state.activeFilters.push(filter);
      }
    },
    clearFilters(state) {
      state.activeFilters = [];
      state.activeSort = 'relevance';
      state.activeCuisine = 'all';
    },
    setCuisine(state, action: PayloadAction<string>) {
      state.activeCuisine = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
  },
});

export const { setSort, toggleFilter, clearFilters, setCuisine, setSearchQuery } = restaurantsSlice.actions;
export default restaurantsSlice.reducer;

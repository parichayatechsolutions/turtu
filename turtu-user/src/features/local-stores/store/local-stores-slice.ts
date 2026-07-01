import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type LocalStoresState = {
  activeRadius: number; // in km
  isSearchActive: boolean;
  searchQuery: string;
  categoryOrder: string[]; // List of category IDs for reordering
};

const initialState: LocalStoresState = {
  activeRadius: 3,
  isSearchActive: false,
  searchQuery: '',
  categoryOrder: [],
};

const localStoresSlice = createSlice({
  name: 'localStores',
  initialState,
  reducers: {
    setActiveRadius(state, action: PayloadAction<number>) {
      state.activeRadius = action.payload;
    },
    setSearchActive(state, action: PayloadAction<boolean>) {
      state.isSearchActive = action.payload;
      if (!action.payload) {
        state.searchQuery = ''; // Clear query on close
      }
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCategoryOrder(state, action: PayloadAction<string[]>) {
      state.categoryOrder = action.payload;
    },
  },
});

export const {
  setActiveRadius,
  setSearchActive,
  setSearchQuery,
  setCategoryOrder,
} = localStoresSlice.actions;

export default localStoresSlice.reducer;

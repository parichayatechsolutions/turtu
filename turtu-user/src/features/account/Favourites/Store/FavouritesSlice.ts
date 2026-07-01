import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FavouriteTab, FavouriteSortOption } from '@/features/account/Favourites/Types';

type FavouritesState = {
  activeTab: FavouriteTab;
  activeSort: FavouriteSortOption;
};

const initialState: FavouritesState = {
  activeTab: 'restaurants',
  activeSort: 'recently-added',
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<FavouriteTab>) {
      state.activeTab = action.payload;
    },
    setActiveSort(state, action: PayloadAction<FavouriteSortOption>) {
      state.activeSort = action.payload;
    },
    resetFavourites() {
      return initialState;
    },
  },
});

export const { setActiveTab, setActiveSort, resetFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;

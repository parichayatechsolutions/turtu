import type { RootState } from '@/store';

export const selectHome = (s: RootState) => s.home;
export const selectLocation = (s: RootState) => s.home.location;
export const selectSearchQuery = (s: RootState) => s.home.searchQuery;
export const selectSearchActive = (s: RootState) => s.home.searchActive;
export const selectStoreFilter = (s: RootState) => s.home.selectedStoreFilter;
export const selectRestaurantSort = (s: RootState) => s.home.restaurantSort;

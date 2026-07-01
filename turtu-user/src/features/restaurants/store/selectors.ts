import type { RootState } from '@/store';

export const selectActiveSort = (s: RootState) => s.restaurants.activeSort;
export const selectActiveFilters = (s: RootState) => s.restaurants.activeFilters;
export const selectActiveCuisine = (s: RootState) => s.restaurants.activeCuisine;
export const selectSearchQuery = (s: RootState) => s.restaurants.searchQuery;

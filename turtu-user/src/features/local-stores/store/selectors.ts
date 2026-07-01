import type { RootState } from '@/store';

export const selectActiveRadius = (s: RootState) => s.localStores.activeRadius;
export const selectIsSearchActive = (s: RootState) => s.localStores.isSearchActive;
export const selectSearchQuery = (s: RootState) => s.localStores.searchQuery;
export const selectCategoryOrder = (s: RootState) => s.localStores.categoryOrder;

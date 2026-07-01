import type { RootState } from '@/store';

export const selectFavouritesTab = (s: RootState) => s.favourites.activeTab;
export const selectFavouritesSort = (s: RootState) => s.favourites.activeSort;

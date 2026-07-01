import type { RootState } from '@/store';

export const selectOrderHistory = (s: RootState) => s.orderHistory;
export const selectActiveVertical = (s: RootState) => s.orderHistory.activeVertical;
export const selectActiveSort = (s: RootState) => s.orderHistory.activeSort;
export const selectActiveFilterStatus = (s: RootState) => s.orderHistory.activeFilterStatus;
export const selectSearchQuery = (s: RootState) => s.orderHistory.searchQuery;
export const selectHasActiveFilters = (s: RootState) => s.orderHistory.hasActiveFilters;

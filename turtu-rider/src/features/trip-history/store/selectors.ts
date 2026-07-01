import type { RootState } from '@/store';

export const selectTripHistoryCategory = (state: RootState) =>
  state.tripHistory?.selectedCategory ?? 'all';

export const selectExpandedTripId = (state: RootState) =>
  state.tripHistory?.expandedTripId ?? null;

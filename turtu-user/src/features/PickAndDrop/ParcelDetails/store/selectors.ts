import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

export const selectParcelDetails = (state: RootState) => state.parcelDetails;

export const selectParcelSize = createSelector(
  [selectParcelDetails],
  (details) => details.size
);

export const selectIsFragile = createSelector(
  [selectParcelDetails],
  (details) => details.isFragile
);

export const selectParcelDescription = createSelector(
  [selectParcelDetails],
  (details) => details.description
);

export const selectParcelsCount = createSelector(
  [selectParcelDetails],
  (details) => details.parcelsCount
);

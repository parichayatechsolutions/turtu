import type { RootState } from '@/store';

export const selectRateCustomerRating = (state: RootState) =>
  state.rateCustomer?.rating ?? 0;

export const selectRateCustomerTags = (state: RootState) =>
  state.rateCustomer?.selectedTags ?? [];

export const selectRateCustomerNote = (state: RootState) =>
  state.rateCustomer?.note ?? '';

export const selectIsRatingSubmitted = (state: RootState) =>
  state.rateCustomer?.isSubmitted ?? false;

export const selectIsRatingSkipped = (state: RootState) =>
  state.rateCustomer?.isSkipped ?? false;

export const selectIsAlreadyRated = (state: RootState) =>
  state.rateCustomer?.isAlreadyRated ?? false;

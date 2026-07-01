import type { RootState } from '@/store';

export const selectBookingScenario = (state: RootState) => state.bookingConfirmed?.scenario ?? 'instant';
export const selectCancelWindowExpiresAt = (state: RootState) => state.bookingConfirmed?.cancelWindowExpiresAt ?? null;
export const selectReceiverPaymentExpiresAt = (state: RootState) => state.bookingConfirmed?.receiverPaymentExpiresAt ?? null;

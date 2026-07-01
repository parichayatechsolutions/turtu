import { type RootState } from '@/store';

export const selectReferEarnState = (state: RootState) => state.referEarn;

export const selectEarned = (state: RootState) => state.referEarn.earned;
export const selectPending = (state: RootState) => state.referEarn.pending;
export const selectInvitedCount = (state: RootState) =>
  state.referEarn.invitedCount;
export const selectFriends = (state: RootState) => state.referEarn.friends;

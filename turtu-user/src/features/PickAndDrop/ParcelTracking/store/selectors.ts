import type { RootState } from '@/store';

export const selectTrackingStatus = (state: RootState) => state.parcelTracking.status;
export const selectWaitTimerExpiresAt = (state: RootState) => state.parcelTracking.waitTimerExpiresAt;
export const selectCurrentDropIndex = (state: RootState) => state.parcelTracking.currentDropIndex;

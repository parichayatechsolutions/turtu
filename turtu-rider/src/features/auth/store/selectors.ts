import type { RootState } from '@/store';

export const selectAuthStatus = (state: RootState) => state.auth.status;
export const selectIsAuthenticated = (state: RootState) => state.auth.status === 'authenticated';
export const selectUser = (state: RootState) => state.auth.user;
export const selectDutyStatus = (state: RootState) => state.auth.dutyStatus;
export const selectIsForceUpdate = (state: RootState) => state.auth.isForceUpdate;
export const selectHasSeenOnboarding = (state: RootState) => state.auth.hasSeenOnboarding;

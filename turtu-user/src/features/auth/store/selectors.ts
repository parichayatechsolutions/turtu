/**
 * Centralised auth selectors. Components consume these via
 * `useAppSelector(selectIsAuthenticated)` rather than reaching into state shape.
 */
import type { RootState } from '@/store';

export const selectAuth = (s: RootState) => s.auth;
export const selectUser = (s: RootState) => s.auth.user;
export const selectAccessToken = (s: RootState) => s.auth.accessToken;
export const selectAuthStatus = (s: RootState) => s.auth.status;
export const selectIsAuthenticated = (s: RootState) =>
  s.auth.status === 'authenticated' && !!s.auth.accessToken;
export const selectHasSeenOnboarding = (s: RootState) => s.auth.hasSeenOnboarding;

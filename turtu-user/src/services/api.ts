/**
 * Single RTK Query base API. Feature modules `injectEndpoints` into this
 * (see src/features/auth/services/auth-api.ts) rather than each creating
 * their own api — that way there's one cache, one set of tags, one
 * middleware to register.
 */
import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { env } from '@/constants/env';
import type { RootState } from '@/store';

/**
 * All cache tags used across feature APIs go here so each feature can
 * invalidate any other's data when needed (e.g. logging out clears Profile).
 */
export const tagTypes = ['Auth', 'Profile', 'Restaurants', 'HomeDashboard', 'Orders', 'LiveTracking', 'PickAndDrop', 'Favourites', 'LocalStores', 'Notifications', 'Loyalty', 'Leaderboard'] as const;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.apiUrl,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    headers.set('Accept', 'application/json');
    return headers;
  },
});

/**
 * Wrap the base query so a 401 anywhere triggers a single logout dispatch.
 * Extend this later with a refresh-token flow if your backend supports it.
 */
const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, apiCtx, extra) => {
  const result = await rawBaseQuery(args, apiCtx, extra);
  if (result.error?.status === 401) {
    // Lazy import to avoid a circular dep with the auth slice.
    const { logout } = await import('@/features/auth/store/auth-slice');
    apiCtx.dispatch(logout());
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes,
  endpoints: () => ({}),
});

/**
 * Auth endpoints injected into the shared base API.
 * Add new endpoints (signup, OTP, refresh, etc.) to this file.
 */
import { baseApi } from '@/services/api';
import type { LoginRequest, LoginResponse, User } from '@/features/auth/types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      invalidatesTags: ['Auth', 'Profile'],
    }),
    me: build.query<User, void>({
      query: () => ({ url: '/auth/me' }),
      providesTags: ['Auth'],
    }),
    logoutRemote: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      invalidatesTags: ['Auth', 'Profile'],
    }),
  }),
  overrideExisting: false,
});

export const { useLoginMutation, useMeQuery, useLogoutRemoteMutation } = authApi;

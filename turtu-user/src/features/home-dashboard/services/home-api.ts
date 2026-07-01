import { baseApi } from '@/services/api';
import type { DashboardData, LocationState } from '@/features/home-dashboard/types';

export const homeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getDashboard: build.query<DashboardData, void>({
      query: () => '/dashboard/home',
      providesTags: ['HomeDashboard'],
    }),
    setLocation: build.mutation<LocationState, Partial<LocationState>>({
      query: (body) => ({ url: '/location', method: 'PUT', body }),
      invalidatesTags: ['HomeDashboard'],
    }),
    notifyMe: build.mutation<void, { area: string }>({
      query: (body) => ({ url: '/location/notify', method: 'POST', body }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetDashboardQuery, useSetLocationMutation, useNotifyMeMutation } = homeApi;

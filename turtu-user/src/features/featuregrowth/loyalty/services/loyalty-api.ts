import { baseApi } from '@/services/api';
import type { LoyaltySummary } from '../types';
import { loyaltyMockDb } from './loyalty-mock-db';

export const loyaltyApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLoyaltySummary: build.query<LoyaltySummary, void>({
      queryFn: async () => {
        // Simulate minor API latency
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: loyaltyMockDb.getSummary() };
      },
      providesTags: ['Loyalty'],
    }),
    startPlusTrial: build.mutation<LoyaltySummary, void>({
      queryFn: async () => {
        loyaltyMockDb.startPlusTrial();
        return { data: loyaltyMockDb.getSummary() };
      },
      invalidatesTags: ['Loyalty'],
    }),
    placeMockOrder: build.mutation<LoyaltySummary, void>({
      queryFn: async () => {
        loyaltyMockDb.placeMockOrder();
        return { data: loyaltyMockDb.getSummary() };
      },
      invalidatesTags: ['Loyalty'],
    }),
    toggleAgentOnline: build.mutation<LoyaltySummary, void>({
      queryFn: async () => {
        loyaltyMockDb.toggleAgentOnline();
        return { data: loyaltyMockDb.getSummary() };
      },
      invalidatesTags: ['Loyalty'],
    }),
    resetLoyaltyStats: build.mutation<LoyaltySummary, void>({
      queryFn: async () => {
        loyaltyMockDb.resetStats();
        return { data: loyaltyMockDb.getSummary() };
      },
      invalidatesTags: ['Loyalty'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetLoyaltySummaryQuery,
  useStartPlusTrialMutation,
  usePlaceMockOrderMutation,
  useToggleAgentOnlineMutation,
  useResetLoyaltyStatsMutation,
} = loyaltyApi;

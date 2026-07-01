import { baseApi } from '@/services/api';
import type { DutySnapshot, DutyStatusResponse, UpdateDutyStatusArgs } from '@/features/Duty/Types';

export const dutyApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getDutyStatus: build.query<DutyStatusResponse, void>({
      queryFn: () => {
        return { data: { status: 'offline' } };
      },
      providesTags: [{ type: 'DutyStatus' as const }],
    }),
    getDutySnapshot: build.query<DutySnapshot, void>({
      queryFn: () => {
        return {
          data: {
            earnedTodayInPaise: 124000, // 1240 INR
            tripsToday: 5,
            onlineSeconds: 11520, // 3h 12m
          },
        };
      },
      providesTags: [{ type: 'DutySnapshot' as const }],
    }),
    updateDutyStatus: build.mutation<DutyStatusResponse, UpdateDutyStatusArgs>({
      queryFn: async (arg) => {
        // Simulate network delay to show the 'Going online...' state
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return { data: { status: arg.online ? 'online' : 'offline' } };
      },
      // Optimistic UI is handled by setLocalStatus in the Redux slice.
      // We skip updateQueryData here because the cache entry may not exist
      // yet (no prior getDutyStatus fetch), which would cause a crash.
    }),
  }),
  overrideExisting: false,
});

export const { useGetDutyStatusQuery, useGetDutySnapshotQuery, useUpdateDutyStatusMutation } =
  dutyApi;

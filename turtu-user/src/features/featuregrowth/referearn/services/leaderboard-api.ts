import { baseApi } from '@/services/api';
import type { GetLeaderboardArgs, GetLeaderboardResponse, TopReferrerProfile } from '../types/leaderboard';
import { leaderboardMockDb } from './leaderboard-mock-db';

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLeaderboard: build.query<GetLeaderboardResponse, GetLeaderboardArgs>({
      queryFn: async (args) => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 600));
        
        const data = leaderboardMockDb.getLeaderboard(args.scope, args.period);
        return { data };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.items.map((item) => ({ type: 'Leaderboard' as const, id: item.id })),
              { type: 'Leaderboard', id: 'LIST' },
            ]
          : [{ type: 'Leaderboard', id: 'LIST' }],
    }),
    
    getTopReferrerProfile: build.query<TopReferrerProfile, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 400));
        const data = leaderboardMockDb.getTopReferrerProfile(id);
        return { data };
      },
      providesTags: (_r, _e, id) => [{ type: 'Leaderboard', id }],
    }),
  }),
  overrideExisting: false,
});

export const { useGetLeaderboardQuery, useGetTopReferrerProfileQuery } = leaderboardApi;

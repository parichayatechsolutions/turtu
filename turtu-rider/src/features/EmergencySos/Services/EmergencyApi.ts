import { baseApi } from '@/services/api';
import type { EmergencyStatus } from '../Types';

// Simulated server-side state
let mockServerEmergencyStatus: EmergencyStatus = 'idle';
let mockServerTriggeredAt: string | null = null;

export const emergencyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmergencyStatus: builder.query<{ status: EmergencyStatus; triggeredAt: string | null }, void>({
      queryFn: () => {
        return {
          data: {
            status: mockServerEmergencyStatus,
            triggeredAt: mockServerTriggeredAt,
          },
        };
      },
      providesTags: [{ type: 'EmergencyStatus' as const }],
    }),
    triggerEmergency: builder.mutation<{ status: EmergencyStatus; triggeredAt: string }, { latitude: number; longitude: number }>({
      queryFn: async (coords) => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));
        mockServerEmergencyStatus = 'active';
        mockServerTriggeredAt = new Date().toISOString();
        return {
          data: {
            status: mockServerEmergencyStatus,
            triggeredAt: mockServerTriggeredAt,
          },
        };
      },
      invalidatesTags: [{ type: 'EmergencyStatus' as const }],
    }),
    resolveEmergency: builder.mutation<{ status: EmergencyStatus }, void>({
      queryFn: async () => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        mockServerEmergencyStatus = 'idle';
        mockServerTriggeredAt = null;
        return {
          data: {
            status: 'idle',
          },
        };
      },
      invalidatesTags: [{ type: 'EmergencyStatus' as const }],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetEmergencyStatusQuery,
  useTriggerEmergencyMutation,
  useResolveEmergencyMutation,
} = emergencyApi;

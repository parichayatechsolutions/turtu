import { baseApi } from '@/services/api';
import type { CreatePickAndDropArgs, CreatePickAndDropResponse } from '@/features/PickAndDrop/types/api';

export const pickAndDropApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createPickAndDropBooking: build.mutation<CreatePickAndDropResponse, CreatePickAndDropArgs>({
      // We mock the network request for now
      queryFn: async (args) => {
        // Mock a 1.5s delay to simulate network latency
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        return {
          data: {
            bookingId: `BK-${Math.floor(Math.random() * 100000)}`,
            status: 'confirmed',
          },
        };
      },
      invalidatesTags: ['PickAndDrop'],
    }),
  }),
  overrideExisting: false,
});

export const { useCreatePickAndDropBookingMutation } = pickAndDropApi;

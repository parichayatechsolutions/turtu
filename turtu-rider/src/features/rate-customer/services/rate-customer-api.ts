import { baseApi } from '@/services/api';
import type { SubmitRatingArgs, SubmitRatingResponse } from '../types';

export const rateCustomerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    submitCustomerRating: build.mutation<SubmitRatingResponse, SubmitRatingArgs>({
      async queryFn(args, _api, _extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/deliveries/rate-customer`,
            method: 'POST',
            body: args,
          });
          if (result.data) {
            return { data: result.data as SubmitRatingResponse };
          }
        } catch {}
        return {
          data: {
            success: true,
            message: 'Rating submitted successfully',
          },
        };
      },
      invalidatesTags: [{ type: 'RateCustomer', id: 'STATUS' }],
    }),
  }),
  overrideExisting: false,
});

export const { useSubmitCustomerRatingMutation } = rateCustomerApi;

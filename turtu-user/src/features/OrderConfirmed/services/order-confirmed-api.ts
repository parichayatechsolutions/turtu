/**
 * Order Confirmed API — RTK Query endpoint.
 *
 * BACKEND CONNECTION:
 *   When the backend is ready, remove the `queryFn` stub and replace with:
 *
 *     getOrder: build.query<OrderConfirmed, string>({
 *       query: (id) => `/orders/${id}`,
 *       providesTags: (_r, _e, id) => [{ type: 'Orders', id }],
 *     }),
 *
 *   No screen changes needed — the hook signature stays identical.
 */
import { baseApi } from '@/services/api';
import { mockOrdersDb } from '@/services/mock-db';
import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

export const orderConfirmedApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOrder: build.query<OrderConfirmed, string>({
      // STUB: reads from in-memory db until backend is ready.
      // Replace with real query when backend /orders/:id is available.
      queryFn: (id) => ({
        data: mockOrdersDb[id] || (null as unknown as OrderConfirmed),
      }),
      providesTags: (_r, _e, id) => [{ type: 'Orders', id }],
    }),
  }),
  overrideExisting: false,
});

export const { useGetOrderQuery } = orderConfirmedApi;

/**
 * RTK Query endpoint for the live order tracking data.
 * Uses a `queryFn` stub so the screen works without a real backend.
 * Replace `queryFn` with a real `query: (id) => \`/orders/${id}/tracking\``
 * once the backend endpoint is live — the screen requires zero changes.
 */
import { baseApi } from '@/services/api';
import type { LiveOrder } from '@/features/live-tracking/types';
import { OrderRepo } from '@/services/OrderRepo';

const MOCK_LIVE_ORDER: LiveOrder = {
  id: '#TB28A4F71',
  restaurantName: 'Meghana Foods',
  restaurantEmoji: '🍛',
  phase: 'confirmed',
  etaMinutes: 28,
  etaTime: '10:09 AM',
  totalAmount: 1430,
  itemCount: 3,
  courier: {
    name: 'Ramesh K.',
    initial: 'R',
    rating: 4.8,
    vehicle: 'Honda Activa',
    plate: 'KA-05-AB-1234',
    languages: 'Kannada, Hindi, English',
  },
};

export const liveTrackingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLiveOrder: build.query<LiveOrder, string | undefined>({
      queryFn: (id) => {
        const repoOrder = id ? OrderRepo.getById(id) : null;
        if (repoOrder) {
          const liveOrder: LiveOrder = {
            id: repoOrder.orderId,
            restaurantName: repoOrder.merchantName,
            restaurantEmoji: repoOrder.items?.[0]?.emoji || '🍛',
            phase: 'confirmed',
            etaMinutes: 28,
            etaTime: '10:09 AM',
            totalAmount: repoOrder.totalAmount,
            itemCount: repoOrder.items.reduce((acc, item) => acc + item.quantity, 0),
            courier: {
              name: 'Ramesh K.',
              initial: 'R',
              rating: 4.8,
              vehicle: 'Honda Activa',
              plate: 'KA-05-AB-1234',
              languages: 'Kannada, Hindi, English',
            },
          };
          return { data: liveOrder };
        }
        return { data: MOCK_LIVE_ORDER };
      },
      providesTags: (_r, _e, id) => [{ type: 'LiveTracking' as const, id }],
      async onCacheEntryAdded(arg, { updateCachedData, cacheDataLoaded, cacheEntryRemoved, dispatch }) {
        try {
          await cacheDataLoaded;
          
          // Proper scenario: simulate backend updating the order phase every 10 seconds
          const phases: Array<LiveOrder['phase']> = ['confirmed', 'preparing', 'picked-up', 'on-way', 'delivered'];
          let currentIndex = 0;
          
          const interval = setInterval(() => {
            // Update the RTK Query cache directly, which forces UI components to re-render naturally
            let newPhase: LiveOrder['phase'] | null = null;
            updateCachedData((draft) => {
              // Stop auto-advancing if user cancelled or if we reached delivered
              if (draft.phase === 'cancelled' || draft.phase === 'delivered') {
                clearInterval(interval);
                return;
              }

              currentIndex++;
              if (currentIndex >= phases.length) {
                clearInterval(interval);
                return;
              }
              
              draft.phase = phases[currentIndex];
              newPhase = draft.phase;
            });
            
            if (newPhase === 'delivered' || newPhase === 'cancelled') {
              if (arg) {
                OrderRepo.updateStatus(arg, newPhase === 'delivered' ? 'completed' : 'cancelled');
                dispatch(baseApi.util.invalidateTags([{ type: 'Orders', id: arg }]));
              }
            }
          }, 10000);

          await cacheEntryRemoved;
          clearInterval(interval);
        } catch {
          // Ignore if component unmounts before initial fetch completes
        }
      },
      keepUnusedDataFor: 0,
    }),
    cancelOrder: build.mutation<null, string>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return { data: null };
      },
      async onQueryStarted(orderId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          liveTrackingApi.util.updateQueryData('getLiveOrder', orderId, (draft) => {
            draft.phase = 'cancelled';
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetLiveOrderQuery, useCancelOrderMutation } = liveTrackingApi;

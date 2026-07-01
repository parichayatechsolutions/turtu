import { baseApi } from '@/services/api';
import { OrderRepo } from '@/services/OrderRepo';
import type { RepoOrder } from '@/services/OrderRepo';
import type { ListOrdersArgs, ListOrdersResponse, ReorderArgs } from '@/features/account/OrderHistory/Types';
import type { RootState } from '@/store';

export const orderHistoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listOrders: build.query<ListOrdersResponse, ListOrdersArgs | void>({
      queryFn: async (args, api) => {


        const filters: Parameters<typeof OrderRepo.list>[0] = {};
        if (args?.vertical) filters.vertical = args.vertical;
        if (args?.status) filters.status = args.status;
        if (args?.search) filters.search = args.search;

        let items = OrderRepo.list(filters);
        const counts = OrderRepo.getCounts() as ListOrdersResponse['counts'];

        const sort = args?.sort ?? 'newest';
        items = [...items].sort((a, b) => {
          switch (sort) {
            case 'newest':
              return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime();
            case 'oldest':
              return new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime();
            case 'amount-high':
              return b.totalAmount - a.totalAmount;
            case 'amount-low':
              return a.totalAmount - b.totalAmount;
          }
        });

        if (args?.filterStatus && args.filterStatus !== 'all') {
          items = items.filter((o) => {
            switch (args.filterStatus) {
              case 'live':
                return o.status === 'live';
              case 'delivered':
                return o.status === 'completed';
              case 'cancelled':
                return o.status === 'cancelled' || o.status === 'refunded';
              default:
                return true;
            }
          });
        }

        return {
          data: { items, counts },
        };
      },
      providesTags: ['Orders'],
    }),

    getHistoryOrder: build.query<RepoOrder, string>({
      queryFn: async (id) => {
        const order = OrderRepo.getById(id);
        if (!order) {
          return { error: { status: 404, data: 'Order not found' } };
        }
        return { data: order };
      },
      providesTags: (_r, _e, id) => [{ type: 'Orders', id }],
    }),

    reorder: build.mutation<{ success: boolean }, ReorderArgs>({
      queryFn: async ({ orderId }) => {
        const order = OrderRepo.getById(orderId);
        if (!order) {
          return { error: { status: 404, data: 'Order not found' } };
        }
        return { data: { success: true } };
      },
      async onQueryStarted({ orderId }, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.success) {
            const order = OrderRepo.getById(orderId);
            if (!order) return;

            if (order.vertical === 'grocery') {
              const { addGroceryItem, clearGroceryCart } = await import('@/features/grocery/grocery-cart/store/grocery-cart-slice');
              dispatch(clearGroceryCart());
              order.items.forEach((item, index) => {
                for (let i = 0; i < item.quantity; i++) {
                  dispatch(addGroceryItem({
                    id: `reorder-${order.id}-${index}`,
                    name: item.name,
                    priceInPaise: Math.floor((order.totalAmount / order.items.length) * 100), // Approximate price
                    weightLabel: '1 pc',
                    weightGrams: 100,
                    categoryId: 'reorder',
                    imageUrl: item.imageUrl,
                  }));
                }
              });
            } else if (order.vertical === 'food') {
              const { addToCart, clearCart } = await import('@/features/restaurants/store/CartSlice');
              dispatch(clearCart());
              order.items.forEach((item, index) => {
                for (let i = 0; i < item.quantity; i++) {
                  dispatch(addToCart({
                    itemId: `reorder-${order.id}-${index}`,
                    restaurantId: order.merchantName,
                    restaurantName: order.merchantName,
                    name: item.name,
                    price: Math.floor(order.totalAmount / order.items.length), // Approximate price
                    isVeg: true,
                  }));
                }
              });
            }
          }
        } catch {}
      },
      invalidatesTags: ['Orders'],
    }),

    submitRating: build.mutation<void, { orderId: string; rating: number; feedback?: string }>({
      queryFn: async ({ orderId, rating }) => {
        OrderRepo.updateRating(orderId, rating);
        return { data: undefined };
      },
      invalidatesTags: (_r, _e, { orderId }) => [
        { type: 'Orders', id: orderId },
      ],
    }),
  }),
  overrideExisting: true,
});

export const {
  useListOrdersQuery,
  useGetHistoryOrderQuery,
  useReorderMutation,
  useSubmitRatingMutation,
} = orderHistoryApi;

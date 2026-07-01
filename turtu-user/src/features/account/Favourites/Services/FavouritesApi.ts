import { baseApi } from '@/services/api';
import type {
  ListFavouritesResponse,
  FavouriteMerchant,
  FavouriteDish,
  FavouriteAddress,
} from '@/features/account/Favourites/Types';

// ── Mock data (matches reference screen exactly) ──

const MOCK_RESTAURANTS: FavouriteMerchant[] = [];

const MOCK_STORES: FavouriteMerchant[] = [];

const MOCK_DISHES: FavouriteDish[] = [];

const MOCK_ADDRESSES: FavouriteAddress[] = [];

// ── In-memory store for remove/undo ──
let removedItems: { type: string; item: any; index: number }[] = [];
let restaurants = [...MOCK_RESTAURANTS];
let stores = [...MOCK_STORES];
let dishes = [...MOCK_DISHES];
let addresses = [...MOCK_ADDRESSES];

function buildResponse(): ListFavouritesResponse {
  return {
    restaurants: [...restaurants],
    stores: [...stores],
    dishes: [...dishes],
    addresses: [...addresses],
    counts: {
      restaurants: restaurants.length,
      stores: stores.length,
      dishes: dishes.length,
      addresses: addresses.length,
      total: restaurants.length + stores.length + dishes.length + addresses.length,
    },
  };
}

import type { RootState } from '@/store';

export const favouritesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listFavourites: build.query<ListFavouritesResponse, void>({
      queryFn: (args, api) => {

        return { data: buildResponse() };
      },
      providesTags: ['Favourites'],
    }),

    removeFavourite: build.mutation<{ success: boolean }, { id: string; type: 'restaurants' | 'stores' | 'dishes' | 'addresses' }>({
      queryFn: ({ id, type }) => {
        let list: any[];
        if (type === 'restaurants') list = restaurants;
        else if (type === 'stores') list = stores;
        else if (type === 'dishes') list = dishes;
        else list = addresses;

        const index = list.findIndex((item: any) => item.id === id);
        if (index !== -1) {
          const [removed] = list.splice(index, 1);
          removedItems.push({ type, item: removed, index });
        }
        return { data: { success: true } };
      },
      invalidatesTags: ['Favourites'],
    }),

    undoRemoveFavourite: build.mutation<{ success: boolean }, void>({
      queryFn: () => {
        const last = removedItems.pop();
        if (last) {
          let list: any[];
          if (last.type === 'restaurants') list = restaurants;
          else if (last.type === 'stores') list = stores;
          else if (last.type === 'dishes') list = dishes;
          else list = addresses;
          list.splice(last.index, 0, last.item);
        }
        return { data: { success: true } };
      },
      invalidatesTags: ['Favourites'],
    }),
    addFavourite: build.mutation<{ success: boolean }, { type: 'restaurants' | 'stores' | 'dishes' | 'addresses'; item: any }>({
      queryFn: ({ type, item }) => {
        if (type === 'restaurants') restaurants.push(item);
        else if (type === 'stores') stores.push(item);
        else if (type === 'dishes') dishes.push(item);
        else addresses.push(item);
        return { data: { success: true } };
      },
      invalidatesTags: ['Favourites'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useListFavouritesQuery,
  useRemoveFavouriteMutation,
  useUndoRemoveFavouriteMutation,
  useAddFavouriteMutation,
} = favouritesApi;

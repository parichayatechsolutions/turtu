import { baseApi } from '@/services/api';
import type { ListRestaurantsArgs, ListRestaurantsResponse, Restaurant, RestaurantDetail } from '@/features/restaurants/types';
import { mockRestaurants, mockClosedRestaurants, mockRestaurantDetail } from '@/features/restaurants/services/mock-data';

export const restaurantsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listRestaurants: build.query<ListRestaurantsResponse, ListRestaurantsArgs | void>({
      // We use queryFn to simulate a network call since there's no real backend yet
      queryFn: async (args) => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        let list = [...mockRestaurants];
        let closedList = [...mockClosedRestaurants];

        if (args?.searchQuery) {
          const q = args.searchQuery.toLowerCase();
          
          const matchRestaurant = (r: Restaurant) => {
            if (r.name.toLowerCase().includes(q)) return true;
            if (r.cuisine.toLowerCase().includes(q)) return true;
            if (r.tags?.some((t: string) => t.toLowerCase().includes(q))) return true;
            
            // Search inside items
            const details = mockRestaurantDetail[r.id];
            if (details?.sections) {
              for (const section of details.sections) {
                if (section.title.toLowerCase().includes(q)) return true;
                if (section.items.some((i: any) => i.name.toLowerCase().includes(q) || i.desc?.toLowerCase().includes(q))) return true;
              }
            }
            return false;
          };

          list = list.filter(matchRestaurant);
          closedList = closedList.filter(matchRestaurant);
        }

        if (args?.filters) {
          const { pureVeg, offers, fast, cuisine, rating, cost } = args.filters;
          
          const applyFilters = (items: any[]) => {
            let filtered = [...items];
            if (pureVeg) filtered = filtered.filter((r) => r.isVeg);
            if (offers) filtered = filtered.filter((r) => r.hasOffer);
            if (fast) filtered = filtered.filter((r) => r.isFast);
            if (rating) filtered = filtered.filter((r) => r.rating >= 4.0);
            if (cost) filtered = filtered.filter((r) => r.costForTwo <= 400);
            if (cuisine && cuisine !== 'all') {
              filtered = filtered.filter((r) => r.tags?.includes(cuisine));
            }
            return filtered;
          };

          list = applyFilters(list);
          closedList = applyFilters(closedList);
        }

        if (args?.sort) {
          const applySort = (items: any[]) => {
            switch (args.sort) {
              case 'rating':
                items.sort((a, b) => b.rating - a.rating);
                break;
              case 'time':
                items.sort((a, b) => a.time - b.time);
                break;
              case 'distance':
                items.sort((a, b) => a.distance - b.distance);
                break;
              case 'cost-low':
                items.sort((a, b) => a.costForTwo - b.costForTwo);
                break;
              case 'cost-high':
                items.sort((a, b) => b.costForTwo - a.costForTwo);
                break;
              default:
                break;
            }
          };
          applySort(list);
          applySort(closedList);
        }

        // Sort closed items by veg/non-veg (veg first)
        closedList.sort((a, b) => {
          if (a.isVeg && !b.isVeg) return -1;
          if (!a.isVeg && b.isVeg) return 1;
          return 0;
        });

        return {
          data: {
            items: list,
            closedItems: closedList,
          },
        };
      },
      providesTags: ['Restaurants'],
      keepUnusedDataFor: 0,
    }),
    getRestaurantDetail: build.query<RestaurantDetail, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        const detail = mockRestaurantDetail[id] ?? mockRestaurantDetail['1'];
        return { data: detail };
      },
      providesTags: (_r, _e, id) => [{ type: 'Restaurants', id }],
    }),
  }),
  overrideExisting: false,
});

export const { useListRestaurantsQuery, useGetRestaurantDetailQuery } = restaurantsApi;

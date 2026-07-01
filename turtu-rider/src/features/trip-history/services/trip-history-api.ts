import { baseApi } from '@/services/api';
import type { GetTripHistoryArgs, GetTripHistoryResponse, TripGroup } from '../types';

export const MOCK_TRIP_GROUPS: TripGroup[] = [
  {
    dateHeader: 'Today · Fri 23 May',
    totalEarningsStr: '₹1,308',
    totalTripsCount: 23,
    items: [
      {
        id: 'trip-1',
        orderId: '#LB28A4F71',
        category: 'food',
        merchantName: 'Meghana Foods',
        earningsStr: '₹68',
        earningsPaise: 6800,
        timeStr: '9:59 AM',
        distanceStr: '4.2 km',
        durationStr: '18 min',
        itemsCountStr: '3',
        status: 'delivered',
        dropAddress: 'Arjun Sharma · Koramangala 1st Blk',
      },
      {
        id: 'trip-2',
        orderId: '#LB89C3F4A',
        category: 'grocery',
        merchantName: 'Turtu Mart · Dark Store',
        earningsStr: '₹82',
        earningsPaise: 8200,
        timeStr: '9:12 AM',
        distanceStr: '5.1 km',
        durationStr: '28 min',
        itemsCountStr: '14',
        status: 'delivered',
        dropAddress: 'Arjun Sharma · Koramangala 1st Blk',
      },
      {
        id: 'trip-3',
        orderId: '#LBP47K2N9',
        category: 'parcel',
        merchantName: 'Sender · Priya M.',
        earningsStr: '₹54',
        earningsPaise: 5400,
        timeStr: '8:40 AM',
        distanceStr: '3.6 km',
        durationStr: '16 min',
        itemsCountStr: '1',
        status: 'delivered',
        dropAddress: 'Rohan K. · Indiranagar',
      },
    ],
  },
  {
    dateHeader: 'Yesterday · Thu 22 May',
    totalEarningsStr: '₹1,420',
    totalTripsCount: 25,
    items: [
      {
        id: 'trip-4',
        orderId: '#LB22D8E10',
        category: 'food',
        merchantName: 'Empire Restaurant',
        earningsStr: '₹72',
        earningsPaise: 7200,
        timeStr: '8:30 PM',
        distanceStr: '3.8 km',
        durationStr: '21 min',
        itemsCountStr: '2',
        status: 'delivered',
        dropAddress: 'Koramangala 4th Block',
      },
      {
        id: 'trip-5',
        orderId: '#LBM4XK29P',
        category: 'parcel',
        merchantName: 'Magnolia Bakery',
        earningsStr: '₹145',
        earningsPaise: 14500,
        timeStr: '6:15 PM',
        distanceStr: '7.4 km',
        durationStr: '42 min',
        itemsCountStr: '3 stores',
        status: 'delivered',
        dropAddress: 'Multi-store · Koramangala',
      },
      {
        id: 'trip-6',
        orderId: '#LB22A1B55',
        category: 'food',
        merchantName: 'Truffles',
        earningsStr: '₹0',
        earningsPaise: 0,
        timeStr: '2:10 PM',
        distanceStr: '—',
        durationStr: '—',
        itemsCountStr: '1',
        status: 'cancelled',
        dropAddress: 'Customer cancelled before pickup',
      },
      {
        id: 'trip-7',
        orderId: '#LB22G7C90',
        category: 'grocery',
        merchantName: 'Turtu Mart',
        earningsStr: '₹64',
        earningsPaise: 6400,
        timeStr: '11:05 AM',
        distanceStr: '2.9 km',
        durationStr: '19 min',
        itemsCountStr: '8',
        status: 'delivered',
        dropAddress: 'HSR Layout Sector 2',
      },
    ],
  },
];

export const tripHistoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTripHistory: build.query<GetTripHistoryResponse, GetTripHistoryArgs | void>({
      queryFn: (args) => {
        const filter = args?.category ?? 'all';
        const filteredGroups = MOCK_TRIP_GROUPS.map((group) => {
          const items =
            filter === 'all'
              ? group.items
              : group.items.filter((item) => item.category === filter);
          if (items.length === 0) return null;
          const totalEarnedPaise = items.reduce((sum, item) => sum + item.earningsPaise, 0);
          const totalEarnedStr = `₹${(totalEarnedPaise / 100).toLocaleString('en-IN')}`;
          return {
            ...group,
            totalEarningsStr: totalEarnedStr,
            totalTripsCount: items.length,
            items,
          };
        }).filter((g): g is TripGroup => g !== null);

        return { data: { groups: filteredGroups } };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.groups.flatMap((g) => g.items.map((i) => ({ type: 'TripHistory' as const, id: i.id }))),
              { type: 'TripHistory', id: 'LIST' },
            ]
          : [{ type: 'TripHistory', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const { useGetTripHistoryQuery } = tripHistoryApi;

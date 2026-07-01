import { baseApi } from '@/services/api';
import type { EarningsResponse, RatingsSummary, WeeklyStatement, WithdrawalState, WithdrawalRequest, WithdrawalResponse } from '../types';

// Mock data to simulate the backend
const MOCK_EARNINGS_RESPONSE: EarningsResponse = {
  hasCompletedFirstTrip: true, // Default to true, we will toggle this in the UI for testing
  availableBalanceInPaise: 130800,
  availableBalanceLabel: '1,308',
  summary: {
    today: {
      amountInPaise: 130800,
      amountLabel: '1,308',
      deltaLabel: '▲ 18% vs yesterday',
      subLabel: 'Across 23 trips · 6h 40m online',
      chartData: [
        { label: '9a', value: 180 },
        { label: '11a', value: 240 },
        { label: '1p', value: 90 },
        { label: '3p', value: 160 },
        { label: '5p', value: 320 },
        { label: 'now', value: 118 },
      ],
      peakIndex: 4,
      todayIndex: 5,
    },
    week: {
      amountInPaise: 130800,
      amountLabel: '1,308',
      deltaLabel: '3 of 7 days',
      subLabel: '23 trips so far · on track for ₹4,400',
      chartData: [
        { label: 'M', value: 0 },
        { label: 'T', value: 0 },
        { label: 'W', value: 0 },
        { label: 'T', value: 420 },
        { label: 'F', value: 510 },
        { label: 'S', value: 378 },
        { label: 'S', value: 0 },
      ],
      peakIndex: 4,
      todayIndex: 4,
    },
    lifetime: {
      amountInPaise: 24000000,
      amountLabel: '2.4L',
      deltaLabel: 'Gold partner',
      subLabel: '1,847 trips · 18 months riding',
      chartData: [
        { label: 'Dec', value: 12 },
        { label: 'Jan', value: 18 },
        { label: 'Feb', value: 22 },
        { label: 'Mar', value: 28 },
        { label: 'Apr', value: 31 },
        { label: 'May', value: 38 },
      ],
      peakIndex: 5,
      todayIndex: 4,
    },
  },
  metrics: {
    today: {
      completedOrders: '23',
      acceptanceRate: '94%',
      onTimeRate: '97%',
      distanceRidden: '48 km',
    },
    week: {
      completedOrders: '23',
      acceptanceRate: '94%',
      onTimeRate: '96%',
      distanceRidden: '112 km',
    },
    lifetime: {
      completedOrders: '1,847',
      acceptanceRate: '93%',
      onTimeRate: '95%',
      distanceRidden: '9,240 km',
    },
  },
};

const MOCK_RATINGS: RatingsSummary = {
  fromCustomers: 4.8,
  fromCustomersCount: 312,
  givenToCustomers: 4.6,
  givenToCustomersCount: 298,
  starDistribution: [
    { stars: '5★', percentage: 82 },
    { stars: '4★', percentage: 13 },
    { stars: '3★', percentage: 3 },
    { stars: '2★', percentage: 1 },
    { stars: '1★', percentage: 1 },
  ],
  topTags: [
    { tag: 'On time', count: 142 },
    { tag: 'Polite', count: 98 },
    { tag: 'Careful handling', count: 76 },
    { tag: 'Friendly', count: 54 },
  ],
};

const MOCK_STATEMENTS: WeeklyStatement[] = [
  { id: '1', weekLabel: '19 May – 25 May', metaLabel: 'This week · 23 trips so far', amountInPaise: 130800, amountLabel: '₹1,308', status: 'current' },
  { id: '2', weekLabel: '12 May – 18 May', metaLabel: '38 trips · 41h online', amountInPaise: 426000, amountLabel: '₹4,260', status: 'paid' },
  { id: '3', weekLabel: '5 May – 11 May', metaLabel: '34 trips · 37h online', amountInPaise: 389000, amountLabel: '₹3,890', status: 'paid' },
  { id: '4', weekLabel: '28 Apr – 4 May', metaLabel: '29 trips · 31h online', amountInPaise: 321000, amountLabel: '₹3,210', status: 'paid' },
];

let MOCK_WITHDRAWAL_STATE: WithdrawalState = {
  balanceInPaise: 130800,
  minAmountInPaise: 50000, // ₹500
  maxAmountInPaise: 130800,
  destinationName: 'HDFC Bank ••••4729',
  destinationAccount: 'UPI · suresh.k@okhdfcbank',
  status: 'ready',//ready, cooldown, or pending
  nextEligibleDateLabel: 'Mon, 26 May',
  pendingAmountLabel: '₹1,000',
};

export const earningsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getEarningsSummary: build.query<EarningsResponse, void>({
      queryFn: async () => {
        // Return mock data directly for now
        return { data: MOCK_EARNINGS_RESPONSE };
      },
      providesTags: ['Earnings'],
    }),
    getRatings: build.query<RatingsSummary, void>({
      queryFn: async () => {
        return { data: MOCK_RATINGS };
      },
      providesTags: ['Ratings'],
    }),
    getStatements: build.query<WeeklyStatement[], void>({
      queryFn: async () => {
        return { data: MOCK_STATEMENTS };
      },
      providesTags: ['Earnings'],
    }),
    getWithdrawalState: build.query<WithdrawalState, void>({
      queryFn: async () => {
        return { data: MOCK_WITHDRAWAL_STATE };
      },
      providesTags: ['Earnings'],
    }),
    requestWithdrawal: build.mutation<WithdrawalResponse, WithdrawalRequest>({
      queryFn: async (req) => {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 600));

        // Update local mock state for demonstration
        MOCK_WITHDRAWAL_STATE = {
          ...MOCK_WITHDRAWAL_STATE,
          status: 'pending',
          pendingAmountLabel: `₹${(req.amountInPaise / 100).toLocaleString('en-IN')}`,
        };

        return {
          data: {
            success: true,
            requestId: `WD-${Math.floor(Math.random() * 9000) + 1000}`,
            amountLabel: `₹${(req.amountInPaise / 100).toLocaleString('en-IN')}`,
          }
        };
      },
      invalidatesTags: ['Earnings'],
    }),
  }),
  overrideExisting: false,
});

export const { 
  useGetEarningsSummaryQuery, 
  useGetRatingsQuery, 
  useGetStatementsQuery,
  useGetWithdrawalStateQuery,
  useRequestWithdrawalMutation,
} = earningsApi;

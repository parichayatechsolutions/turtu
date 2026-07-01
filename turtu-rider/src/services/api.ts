import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// You can add your rider tags here as you build features
export const tagTypes = [
  'Auth',
  'Profile',
  'Rides',
  'Tracking',
  'Notifications',
  'DutyStatus',
  'DutySnapshot',
  'EmergencyStatus',
  'TripHistory',
  'Earnings',
  'Ratings',
  'RateCustomer',
] as const;

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.turtu.com',
    prepareHeaders: (headers, { getState }) => {
      // Access token from store here once auth slice is set up
      // const token = (getState() as RootState).auth.accessToken;
      // if (token) headers.set('Authorization', `Bearer ${token}`);
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  tagTypes: tagTypes,
  endpoints: () => ({}),
});

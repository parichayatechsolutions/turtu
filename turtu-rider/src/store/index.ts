import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { baseApi } from '@/services/api';
import dutyReducer from '@/features/Duty/Store/DutySlice';
import pickupReducer from '@/features/pickup-confirm/store/pickup-slice';
import otpHandoverReducer from '@/features/otp-handover/store/otp-handover-slice';
import { deliveredReducer } from '@/features/delivered/store/delivered-slice';
import { profileReducer } from '@/features/profile-vehicle/store/ProfileSlice';

import authReducer from '@/features/auth/store/auth-slice';
import onboardingReducer from '@/features/onboarding/store/onboarding-slice';
import tripHistoryReducer from '@/features/trip-history/store/trip-history-slice';
import rateCustomerReducer from '@/features/rate-customer/store/rate-customer-slice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    onboarding: onboardingReducer,
    duty: dutyReducer,
    pickup: pickupReducer,
    otpHandover: otpHandoverReducer,
    delivered: deliveredReducer,
    profile: profileReducer,
    tripHistory: tripHistoryReducer,
    rateCustomer: rateCustomerReducer,
  },
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(baseApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// Enables `refetchOnFocus` / `refetchOnReconnect` for all RTK Query hooks.
setupListeners(store.dispatch);

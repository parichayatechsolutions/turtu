/**
 * Root Redux store.
 *
 * To add a new feature slice:
 *  1. Create the slice in `src/features/<feature>/store/<feature>-slice.ts`
 *  2. Add `[slice.name]: sliceReducer` to `reducer` below.
 *
 * RTK Query: feature endpoints use `baseApi.injectEndpoints` — only the
 * `baseApi` reducer/middleware is registered here, no extra wiring needed.
 */
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from '@/features/auth/store/auth-slice';
import restaurantsReducer from '@/features/restaurants/store/restaurants-slice';
import cartReducer from '@/features/restaurants/store/CartSlice';
import homeReducer from '@/features/home-dashboard/store/home-slice';
import cartReviewReducer from '@/features/cart/store/cart-slice';
import groceryCartReducer from '@/features/grocery/grocery-cart/store/grocery-cart-slice';
import groceryCheckoutReducer from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import pickupDropEntryReducer from '@/features/PickAndDrop/PickupDropEntry/store/PickupDropEntrySlice';
import parcelDetailsReducer from '@/features/PickAndDrop/ParcelDetails/store/ParcelDetailsSlice';
import itemTypeValueReducer from '@/features/PickAndDrop/ItemTypeValue/store/ItemTypeValueSlice';
import priceQuoteReducer from '@/features/PickAndDrop/PriceQuote/store/PriceQuoteSlice';
import bookingConfirmedReducer from '@/features/PickAndDrop/BookingConfirmed/store/BookingConfirmedSlice';
import parcelTrackingReducer from '@/features/PickAndDrop/ParcelTracking/store/ParcelTrackingSlice';
import orderHistoryReducer from '@/features/account/OrderHistory/Store/OrderHistorySlice';
import favouritesReducer from '@/features/account/Favourites/Store/FavouritesSlice';
import helpSupportReducer from '@/features/account/HelpSupport/Store/HelpSupportSlice';
import referEarnReducer from '@/features/featuregrowth/Store/ReferEarnSlice';
import rewardsCoinsReducer from '@/features/featuregrowth/Store/RewardsCoinsSlice';
import pushPreferencesReducer from '@/features/featuregrowth/Store/PushPreferencesSlice';
import localStoresReducer from '@/features/local-stores/store/local-stores-slice';
import localStoreCartReducer from '@/features/local-stores/store/local-store-cart-slice';
import localStoreTrackingReducer from '@/features/local-stores/store/local-store-tracking-slice';
import offlineConnectionReducer from '@/features/OfflineConnectionStates/Store/OfflineConnectionStatesSlice';
import { baseApi } from '@/services/api';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    restaurants: restaurantsReducer,
    cart: cartReducer,
    home: homeReducer,
    cartReview: cartReviewReducer,
    groceryCart: groceryCartReducer,
    groceryCheckout: groceryCheckoutReducer,
    pickupDropEntry: pickupDropEntryReducer,
    parcelDetails: parcelDetailsReducer,
    itemTypeValue: itemTypeValueReducer,
    priceQuote: priceQuoteReducer,
    bookingConfirmed: bookingConfirmedReducer,
    parcelTracking: parcelTrackingReducer,
    orderHistory: orderHistoryReducer,
    favourites: favouritesReducer,
    helpSupport: helpSupportReducer,
    referEarn: referEarnReducer,
    rewardsCoins: rewardsCoinsReducer,
    pushPreferences: pushPreferencesReducer,
    localStores: localStoresReducer,
    localStoreCart: localStoreCartReducer,
    localStoreTracking: localStoreTrackingReducer,
    offlineConnection: offlineConnectionReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(baseApi.middleware),
});

// Enables `refetchOnFocus` / `refetchOnReconnect` for all RTK Query hooks.
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

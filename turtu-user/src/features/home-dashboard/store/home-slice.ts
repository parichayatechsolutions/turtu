import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { LocationState, RestaurantSort, HomeState } from '@/features/home-dashboard/types';

const initialLocation: LocationState = {
  status: 'idle',
  area: '',
  subArea: '',
  city: 'Bengaluru',
  pincode: '',
  coordinates: null,
  coverage: 'unknown',
};

const initialState: HomeState = {
  location: initialLocation,
  searchQuery: '',
  searchActive: false,
  selectedStoreFilter: null,
  restaurantSort: null,
};

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    requestGps(state) {
      state.location.status = 'gps-requested';
    },
    gpsGranted(state) {
      state.location.status = 'gps-granted';
    },
    gpsDenied(state) {
      state.location.status = 'gps-denied';
    },
    setLocation(state, action: PayloadAction<Partial<LocationState>>) {
      Object.assign(state.location, action.payload);
    },
    setManualLocation(state, action: PayloadAction<{ area: string; pincode?: string }>) {
      state.location.status = 'manual';
      state.location.area = action.payload.area;
      if (action.payload.pincode) state.location.pincode = action.payload.pincode;
    },
    setCoverage(state, action: PayloadAction<LocationState['coverage']>) {
      state.location.coverage = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setSearchActive(state, action: PayloadAction<boolean>) {
      state.searchActive = action.payload;
    },
    setStoreFilter(state, action: PayloadAction<string | null>) {
      state.selectedStoreFilter = action.payload;
    },
    setRestaurantSort(state, action: PayloadAction<RestaurantSort>) {
      state.restaurantSort = action.payload;
    },
  },
});

export const {
  requestGps,
  gpsGranted,
  gpsDenied,
  setLocation,
  setManualLocation,
  setCoverage,
  setSearchQuery,
  setSearchActive,
  setStoreFilter,
  setRestaurantSort,
} = homeSlice.actions;
export default homeSlice.reducer;

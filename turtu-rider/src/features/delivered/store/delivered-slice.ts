import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DeliveredState, NextJobAllocation, DeliverySummary } from '../types/delivered-types';
import { fetchDeliverySummaryApi, submitRatingApi } from '../services/delivered-api';

const initialState: DeliveredState = {
  summary: null,
  isLoading: false,
  error: null,
  
  rating: 0,
  isRatingSubmitting: false,
  ratingCompleted: false,
  ratingSkipped: false,
  
  nextJob: null,
};

export const fetchDeliverySummary = createAsyncThunk(
  'delivered/fetchSummary',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchDeliverySummaryApi();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch summary');
    }
  }
);

export const submitCustomerRating = createAsyncThunk(
  'delivered/submitRating',
  async (rating: number, { rejectWithValue }) => {
    try {
      const success = await submitRatingApi(rating);
      return success;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to submit rating');
    }
  }
);

const deliveredSlice = createSlice({
  name: 'delivered',
  initialState,
  reducers: {
    setRating: (state, action: PayloadAction<number>) => {
      state.rating = action.payload;
    },
    skipRating: (state) => {
      state.ratingSkipped = true;
    },
    setNextJob: (state, action: PayloadAction<NextJobAllocation>) => {
      state.nextJob = action.payload;
    },
    resetDeliveredState: (state) => {
      return initialState;
    }
  },
  extraReducers: (builder) => {
    // Fetch Summary
    builder.addCase(fetchDeliverySummary.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchDeliverySummary.fulfilled, (state, action: PayloadAction<DeliverySummary>) => {
      state.isLoading = false;
      state.summary = action.payload;
    });
    builder.addCase(fetchDeliverySummary.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    
    // Submit Rating
    builder.addCase(submitCustomerRating.pending, (state) => {
      state.isRatingSubmitting = true;
    });
    builder.addCase(submitCustomerRating.fulfilled, (state) => {
      state.isRatingSubmitting = false;
      state.ratingCompleted = true;
    });
    builder.addCase(submitCustomerRating.rejected, (state, action) => {
      state.isRatingSubmitting = false;
      // Depending on requirements, we might want to show error or silently fail.
    });
  }
});

export const { setRating, skipRating, setNextJob, resetDeliveredState } = deliveredSlice.actions;
export const deliveredReducer = deliveredSlice.reducer;

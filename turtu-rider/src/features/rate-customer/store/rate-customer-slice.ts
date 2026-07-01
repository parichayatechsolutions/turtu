import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type RateCustomerState = {
  rating: number;
  selectedTags: string[];
  note: string;
  isSubmitted: boolean;
  isSkipped: boolean;
  isAlreadyRated: boolean;
};

const initialState: RateCustomerState = {
  rating: 0,
  selectedTags: [],
  note: '',
  isSubmitted: false,
  isSkipped: false,
  isAlreadyRated: false,
};

const rateCustomerSlice = createSlice({
  name: 'rateCustomer',
  initialState,
  reducers: {
    setRatingValue(state, action: PayloadAction<number>) {
      state.rating = action.payload;
    },
    toggleTag(state, action: PayloadAction<string>) {
      const tag = action.payload;
      if (state.selectedTags.includes(tag)) {
        state.selectedTags = state.selectedTags.filter((t) => t !== tag);
      } else {
        state.selectedTags.push(tag);
      }
    },
    setNote(state, action: PayloadAction<string>) {
      state.note = action.payload;
    },
    setSubmittedState(state, action: PayloadAction<boolean>) {
      state.isSubmitted = action.payload;
    },
    setSkippedState(state, action: PayloadAction<boolean>) {
      state.isSkipped = action.payload;
    },
    setAlreadyRatedState(state, action: PayloadAction<boolean>) {
      state.isAlreadyRated = action.payload;
    },
    resetRatingForm(state) {
      state.rating = 0;
      state.selectedTags = [];
      state.note = '';
      state.isSubmitted = false;
      state.isSkipped = false;
      state.isAlreadyRated = false;
    },
  },
});

export const {
  setRatingValue,
  toggleTag,
  setNote,
  setSubmittedState,
  setSkippedState,
  setAlreadyRatedState,
  resetRatingForm,
} = rateCustomerSlice.actions;

export default rateCustomerSlice.reducer;

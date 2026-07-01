import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@/store';

interface PickupState {
  checkedItems: Record<string, boolean>;
  checkedColdChain: Record<string, boolean>;
  enteredOtp: string;
  isSuccess: boolean;
}

const initialState: PickupState = {
  checkedItems: {},
  checkedColdChain: {},
  enteredOtp: '',
  isSuccess: false,
};

export const pickupSlice = createSlice({
  name: 'pickup',
  initialState,
  reducers: {
    toggleItem: (state, action: PayloadAction<string>) => {
      state.checkedItems[action.payload] = !state.checkedItems[action.payload];
    },
    toggleColdChainStep: (state, action: PayloadAction<string>) => {
      state.checkedColdChain[action.payload] = !state.checkedColdChain[action.payload];
    },
    setOtp: (state, action: PayloadAction<string>) => {
      state.enteredOtp = action.payload;
    },
    setSuccess: (state, action: PayloadAction<boolean>) => {
      state.isSuccess = action.payload;
    },
    resetPickup: (state) => {
      state.checkedItems = {};
      state.checkedColdChain = {};
      state.enteredOtp = '';
      state.isSuccess = false;
    },
  },
});

export const { toggleItem, toggleColdChainStep, setOtp, setSuccess, resetPickup } = pickupSlice.actions;

// Selectors
export const selectCheckedItemsMap = (state: RootState) => state.pickup.checkedItems;
export const selectCheckedColdChainMap = (state: RootState) => state.pickup.checkedColdChain;
export const selectEnteredOtp = (state: RootState) => state.pickup.enteredOtp;
export const selectIsSuccess = (state: RootState) => state.pickup.isSuccess;

export const selectCheckedCount = (state: RootState) => Object.values(state.pickup.checkedItems).filter(Boolean).length;
export const selectCheckedColdChainCount = (state: RootState) => Object.values(state.pickup.checkedColdChain).filter(Boolean).length;

export default pickupSlice.reducer;

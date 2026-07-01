/**
 * GroceryCheckoutSlice — client state for the 2-step grocery checkout flow.
 *
 * Persists across Step 1 (address + slot) and Step 2 (payment + substitution).
 * All bill computation lives in selectors, never stored here.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  GroceryCheckoutStep,
  GroceryTimingMode,
  GroceryPaymentMethod,
  SubstitutionPreference } from '@/features/grocery/grocery-checkout/types';

type GroceryCheckoutState = {
  currentStep: GroceryCheckoutStep;
  // Address
  selectedAddressId: string | null;
  // Timing
  timingMode: GroceryTimingMode;
  selectedDateId: string | null;
  selectedSlotId: string | null;
  // Payment
  selectedPayment: GroceryPaymentMethod;
  substitutionPref: SubstitutionPreference;
  // Processing
  isProcessing: boolean;
  paymentFailed: boolean;
  paymentFailMessage: string | null;
  // Edge cases
  slotExpired: boolean;
  couponExpiredCode: string | null;
  storeUnserviceable: boolean;
};

const initialState: GroceryCheckoutState = {
  currentStep: 1,
  selectedAddressId: 'home',
  timingMode: 'instant',
  selectedDateId: 'day-1',       // Tomorrow by default
  selectedSlotId: null,
  selectedPayment: 'upi',
  substitutionPref: 'ask',
  isProcessing: false,
  paymentFailed: false,
  paymentFailMessage: null,
  slotExpired: false,
  couponExpiredCode: null,
  storeUnserviceable: false };

const groceryCheckoutSlice = createSlice({
  name: 'groceryCheckout',
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<GroceryCheckoutStep>) {
      state.currentStep = action.payload;
    },

    selectAddress(state, action: PayloadAction<string>) {
      state.selectedAddressId = action.payload;
    },

    setTimingMode(state, action: PayloadAction<GroceryTimingMode>) {
      state.timingMode = action.payload;
      // Clear slot when switching to instant
      if (action.payload === 'instant') {
        state.selectedSlotId = null;
      }
    },

    selectDate(state, action: PayloadAction<string>) {
      state.selectedDateId = action.payload;
      // Clear slot when date changes — slots may differ
      state.selectedSlotId = null;
    },

    selectSlot(state, action: PayloadAction<string>) {
      state.selectedSlotId = action.payload;
    },

    setPaymentMethod(state, action: PayloadAction<GroceryPaymentMethod>) {
      state.selectedPayment = action.payload;
    },

    setSubstitutionPref(state, action: PayloadAction<SubstitutionPreference>) {
      state.substitutionPref = action.payload;
    },

    setProcessing(state, action: PayloadAction<boolean>) {
      state.isProcessing = action.payload;
    },

    setPaymentFailed(state, action: PayloadAction<string | null>) {
      state.paymentFailed = action.payload !== null;
      state.paymentFailMessage = action.payload;
      state.isProcessing = false;
    },

    clearPaymentFailure(state) {
      state.paymentFailed = false;
      state.paymentFailMessage = null;
    },

    setSlotExpired(state, action: PayloadAction<boolean>) {
      state.slotExpired = action.payload;
    },

    setCouponExpired(state, action: PayloadAction<string | null>) {
      state.couponExpiredCode = action.payload;
    },

    setStoreUnserviceable(state, action: PayloadAction<boolean>) {
      state.storeUnserviceable = action.payload;
    },

    resetGroceryCheckout(state) {
      return {
        ...initialState,
        substitutionPref: state.substitutionPref,
        selectedPayment: state.selectedPayment,
      };
    } } });

export const {
  setStep,
  selectAddress,
  setTimingMode,
  selectDate,
  selectSlot,
  setPaymentMethod,
  setSubstitutionPref,
  setProcessing,
  setPaymentFailed,
  clearPaymentFailure,
  setSlotExpired,
  setCouponExpired,
  setStoreUnserviceable,
  resetGroceryCheckout } = groceryCheckoutSlice.actions;

export default groceryCheckoutSlice.reducer;

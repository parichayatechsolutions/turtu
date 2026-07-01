import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OtpHandoverState {
  step: 'enroute' | 'arrived' | 'contactless' | 'delivered';
  enteredOtp: string;
  isOtpError: boolean;
  proofPhotoUri: string | null;
}

const initialState: OtpHandoverState = {
  step: 'enroute',
  enteredOtp: '',
  isOtpError: false,
  proofPhotoUri: null,
};

const otpHandoverSlice = createSlice({
  name: 'otpHandover',
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<OtpHandoverState['step']>) {
      state.step = action.payload;
    },
    setEnteredOtp(state, action: PayloadAction<string>) {
      state.enteredOtp = action.payload;
      if (state.isOtpError) {
        state.isOtpError = false; // clear error when typing
      }
    },
    setOtpError(state, action: PayloadAction<boolean>) {
      state.isOtpError = action.payload;
      if (action.payload) {
        state.enteredOtp = ''; // clear OTP on error
      }
    },
    setProofPhoto(state, action: PayloadAction<string | null>) {
      state.proofPhotoUri = action.payload;
    },
    resetHandover(state) {
      return initialState;
    },
  },
});

export const { setStep, setEnteredOtp, setOtpError, setProofPhoto, resetHandover } = otpHandoverSlice.actions;
export default otpHandoverSlice.reducer;

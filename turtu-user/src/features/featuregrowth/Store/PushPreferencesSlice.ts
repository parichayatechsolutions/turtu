import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type MatrixToggle = { on: boolean; required?: boolean };

export type MatrixState = {
  orders: { push: MatrixToggle; email: MatrixToggle; sms: MatrixToggle; wa: MatrixToggle };
  offers: { push: MatrixToggle; email: MatrixToggle; sms: MatrixToggle; wa: MatrixToggle };
  wallet: { push: MatrixToggle; email: MatrixToggle; sms: MatrixToggle; wa: MatrixToggle };
  news: { push: MatrixToggle; email: MatrixToggle; sms: MatrixToggle; wa: MatrixToggle };
  security: { push: MatrixToggle; email: MatrixToggle; sms: MatrixToggle; wa: MatrixToggle };
};

export interface PushPreferencesState {
  masterEnabled: boolean;
  matrix: MatrixState;
  quietHours: {
    enabled: boolean;
    startHH: number;
    startMM: number;
    endHH: number;
    endMM: number;
  };
  offerFrequency: number;
}

const initialState: PushPreferencesState = {
  masterEnabled: true,
  matrix: {
    orders:   { push: { on: true }, email: { on: true }, sms: { on: true }, wa: { on: false } },
    offers:   { push: { on: true }, email: { on: false }, sms: { on: false }, wa: { on: false } },
    wallet:   { push: { on: true }, email: { on: true }, sms: { on: false }, wa: { on: false } },
    news:     { push: { on: false }, email: { on: true }, sms: { on: false }, wa: { on: false } },
    security: { push: { on: true, required: true }, email: { on: true, required: true }, sms: { on: true, required: true }, wa: { on: false } },
  },
  quietHours: {
    enabled: true,
    startHH: 22,
    startMM: 0,
    endHH: 7,
    endMM: 0,
  },
  offerFrequency: 3,
};

const pushPreferencesSlice = createSlice({
  name: 'pushPreferences',
  initialState,
  reducers: {
    toggleMasterEnabled(state) {
      state.masterEnabled = !state.masterEnabled;
    },
    setMasterEnabled(state, action: PayloadAction<boolean>) {
      state.masterEnabled = action.payload;
    },
    toggleMatrixCell(
      state,
      action: PayloadAction<{
        rowKey: keyof MatrixState;
        colKey: 'push' | 'email' | 'sms' | 'wa';
      }>
    ) {
      const { rowKey, colKey } = action.payload;
      const cell = state.matrix[rowKey][colKey];
      if (!cell.required) {
        cell.on = !cell.on;
      }
    },
    toggleQuietHours(state) {
      state.quietHours.enabled = !state.quietHours.enabled;
    },
    setQuietHoursTime(
      state,
      action: PayloadAction<{
        type: 'start' | 'end';
        hh: number;
        mm: number;
      }>
    ) {
      const { type, hh, mm } = action.payload;
      if (type === 'start') {
        state.quietHours.startHH = hh;
        state.quietHours.startMM = mm;
      } else {
        state.quietHours.endHH = hh;
        state.quietHours.endMM = mm;
      }
    },
    setOfferFrequency(state, action: PayloadAction<number>) {
      state.offerFrequency = action.payload;
    },
  },
});

export const {
  toggleMasterEnabled,
  setMasterEnabled,
  toggleMatrixCell,
  toggleQuietHours,
  setQuietHoursTime,
  setOfferFrequency,
} = pushPreferencesSlice.actions;

export default pushPreferencesSlice.reducer;

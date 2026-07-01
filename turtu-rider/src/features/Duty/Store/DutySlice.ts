import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DutyStatus } from '@/features/Duty/Types';

type DutyState = {
  /** Local override of duty status — used for optimistic/loading transitions */
  localStatus: DutyStatus | null;
  /** Whether the toggle is debounced/locked to prevent rapid API calls */
  toggleLocked: boolean;
  /** Whether the dispatch system is down (server outage edge case) */
  dispatchOutage: boolean;
};

const initialState: DutyState = {
  localStatus: null,
  toggleLocked: false,
  dispatchOutage: false,
};

const dutySlice = createSlice({
  name: 'duty',
  initialState,
  reducers: {
    setLocalStatus(state, action: PayloadAction<DutyStatus | null>) {
      state.localStatus = action.payload;
    },
    setToggleLocked(state, action: PayloadAction<boolean>) {
      state.toggleLocked = action.payload;
    },
    setDispatchOutage(state, action: PayloadAction<boolean>) {
      state.dispatchOutage = action.payload;
    },
  },
});

export const { setLocalStatus, setToggleLocked, setDispatchOutage } = dutySlice.actions;
export default dutySlice.reducer;

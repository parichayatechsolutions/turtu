import { createSlice, PayloadAction, Dispatch } from '@reduxjs/toolkit';
import type { ParcelTrackingState, TrackingStatus, ContactAddress } from '@/features/PickAndDrop/types';

const initialState: ParcelTrackingState = {
  status: 'assigned',
  waitTimerExpiresAt: null,
  currentDropIndex: 0,
};

const parcelTrackingSlice = createSlice({
  name: 'parcelTracking',
  initialState,
  reducers: {
    setTrackingStatus(state, action: PayloadAction<TrackingStatus>) {
      state.status = action.payload;
    },
    setWaitTimerExpiresAt(state, action: PayloadAction<number | null>) {
      state.waitTimerExpiresAt = action.payload;
    },
    setCurrentDropIndex(state, action: PayloadAction<number>) {
      state.currentDropIndex = action.payload;
    },
    resetTracking(state) {
      state.status = 'assigned';
      state.waitTimerExpiresAt = null;
      state.currentDropIndex = 0;
    }
  },
});

export const { setTrackingStatus, setWaitTimerExpiresAt, setCurrentDropIndex, resetTracking } = parcelTrackingSlice.actions;

let pollingIntervalId: ReturnType<typeof setInterval> | null = null;

export const simulateTrackingFlow = (drops: ContactAddress[], showToast?: (msg: string, type: 'success') => void): any => {
  return (dispatch: Dispatch) => {
    if (pollingIntervalId) clearInterval(pollingIntervalId);

    dispatch(resetTracking());

    const receiverName = drops[0]?.name || '';
    const isPriya = receiverName.toLowerCase().includes('priya');
    const isRohan = receiverName.toLowerCase().includes('rohan mehta') || receiverName.toLowerCase().includes('rohan');

    let sequence: { status: TrackingStatus; dropIndex: number }[] = [];

    if (drops.length > 1) {
      sequence.push({ status: 'assigned', dropIndex: 0 });
      sequence.push({ status: 'picked_up', dropIndex: 0 });
      
      drops.forEach((_, index) => {
        sequence.push({ status: 'in_transit', dropIndex: index });
        sequence.push({ status: 'otp_entry', dropIndex: index });
        sequence.push({ status: 'delivered', dropIndex: index });
      });
    } else {
      if (isPriya) {
        sequence = [
          { status: 'assigned', dropIndex: 0 },
          { status: 'failed_pickup', dropIndex: 0 }
        ];
      } else if (isRohan) {
        sequence = [
          { status: 'assigned', dropIndex: 0 },
          { status: 'picked_up', dropIndex: 0 },
          { status: 'in_transit', dropIndex: 0 },
          { status: 'waiting', dropIndex: 0 }
        ];
      } else {
        sequence = [
          { status: 'assigned', dropIndex: 0 },
          { status: 'picked_up', dropIndex: 0 },
          { status: 'in_transit', dropIndex: 0 },
          { status: 'otp_entry', dropIndex: 0 },
          { status: 'delivered', dropIndex: 0 }
        ];
      }
    }

    let currentIndex = 0;

    pollingIntervalId = setInterval(() => {
      currentIndex++;
      if (currentIndex < sequence.length) {
        const step = sequence[currentIndex];
        dispatch(setTrackingStatus(step.status));
        dispatch(setCurrentDropIndex(step.dropIndex));

        if (step.status === 'delivered' && showToast) {
          const receiver = drops[step.dropIndex]?.name || `Receiver ${step.dropIndex + 1}`;
          setTimeout(() => showToast(`🎉 Delivered to ${receiver} · Photo + OTP confirmed`, 'success'), 300);
        }
      } else {
        if (pollingIntervalId) clearInterval(pollingIntervalId);
      }
    }, 8500);
  };
};

export const clearTrackingSimulation = () => {
  if (pollingIntervalId) clearInterval(pollingIntervalId);
};

export default parcelTrackingSlice.reducer;

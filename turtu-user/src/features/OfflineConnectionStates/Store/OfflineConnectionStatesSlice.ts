import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ConnectionStatus = 'online' | 'weak' | 'lost' | 'offline' | 'reconnecting' | 'syncing' | 'queue' | 'datasaver';

export type QueuedAction = {
  id: string;
  type: 'favourite' | 'cart' | 'otp' | 'other';
  title: string;
  timestamp: string;
  timeAgo: string;
  status: 'pending' | 'synced' | 'failed';
};

interface OfflineConnectionState {
  status: ConnectionStatus;
  isDataSaverEnabled: boolean;
  queuedActions: QueuedAction[];
}

const initialState: OfflineConnectionState = {
  status: 'online',
  isDataSaverEnabled: false,
  queuedActions: [
    { id: '1', type: 'favourite', title: 'Saved "Truffles" to favourites', timestamp: '10:42 AM', timeAgo: '2m ago', status: 'pending' },
    { id: '2', type: 'cart', title: 'Added 2x Burger to cart', timestamp: '10:43 AM', timeAgo: '1m ago', status: 'pending' },
    { id: '3', type: 'otp', title: 'Requested login OTP', timestamp: '10:44 AM', timeAgo: 'Just now', status: 'pending' },
  ],
};

const offlineConnectionSlice = createSlice({
  name: 'offlineConnection',
  initialState,
  reducers: {
    setConnectionStatus: (state, action: PayloadAction<ConnectionStatus>) => {
      state.status = action.payload;
      if (action.payload === 'datasaver') {
        state.isDataSaverEnabled = true;
      }
    },
    toggleDataSaver: (state) => {
      state.isDataSaverEnabled = !state.isDataSaverEnabled;
    },
    queueAction: (state, action: PayloadAction<Omit<QueuedAction, 'id' | 'status'>>) => {
      state.queuedActions.push({
        ...action.payload,
        id: Math.random().toString(36).substring(7),
        status: 'pending',
      });
      if (state.status !== 'queue') {
        state.status = 'queue';
      }
    },
    syncActions: (state) => {
      state.queuedActions = state.queuedActions.map((a) => ({ ...a, status: 'synced' }));
    },
    clearActions: (state) => {
      state.queuedActions = [];
    },
  },
});

export const { setConnectionStatus, toggleDataSaver, queueAction, syncActions, clearActions } = offlineConnectionSlice.actions;

export default offlineConnectionSlice.reducer;

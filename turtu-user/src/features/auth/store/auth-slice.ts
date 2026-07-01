import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { secureStorage, StorageKeys } from '@/lib/secure-storage';
import type { AppDispatch } from '@/store';
import type { AuthStatus, User, AuthState } from '@/features/auth/types';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  status: 'idle',
  hasSeenOnboarding: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<AuthStatus>) {
      state.status = action.payload;
    },
    /**
     * Set credentials after a successful login or token refresh.
     * Persists tokens to secure storage as a side-effect via the
     * `setCredentials` thunk wrapper below — call that instead from UI.
     */
    credentialsSet(
      state,
      action: PayloadAction<{ user: User; accessToken: string; refreshToken?: string }>,
    ) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken ?? null;
      state.status = 'authenticated';
    },
    hydrated(
      state,
      action: PayloadAction<{ accessToken: string | null; refreshToken: string | null; hasSeenOnboarding: boolean }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.hasSeenOnboarding = action.payload.hasSeenOnboarding;
      state.status = action.payload.accessToken ? 'authenticated' : 'unauthenticated';
    },
    markOnboardingSeen(state) {
      state.hasSeenOnboarding = true;
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.status = 'unauthenticated';
      // Fire-and-forget — we don't await inside a reducer.
      void secureStorage.removeItem(StorageKeys.accessToken);
      void secureStorage.removeItem(StorageKeys.refreshToken);
    },
  },
});

export const { setStatus, credentialsSet, hydrated, markOnboardingSeen, logout } = authSlice.actions;
export default authSlice.reducer;

/**
 * Set credentials and persist tokens. Use this from UI/thunks.
 */
export const setCredentials =
  (payload: { user: User; accessToken: string; refreshToken?: string }) =>
    async (dispatch: AppDispatch) => {
      await secureStorage.setItem(StorageKeys.accessToken, payload.accessToken);
      if (payload.refreshToken) {
        await secureStorage.setItem(StorageKeys.refreshToken, payload.refreshToken);
      }
      dispatch(credentialsSet(payload));
    };

/**
 * On app startup, restore tokens from secure storage into Redux.
 */
export const hydrateAuth = () => async (dispatch: AppDispatch) => {
  const [accessToken, refreshToken, hasSeenOnboarding] = await Promise.all([
    secureStorage.getItem(StorageKeys.accessToken),
    secureStorage.getItem(StorageKeys.refreshToken),
    secureStorage.getItem(StorageKeys.hasSeenOnboarding),
  ]);
  dispatch(hydrated({ accessToken, refreshToken, hasSeenOnboarding: hasSeenOnboarding === 'true' }));
};

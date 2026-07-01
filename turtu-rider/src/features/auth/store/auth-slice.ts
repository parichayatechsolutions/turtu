import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { secureStorage, StorageKeys } from '@/lib/secure-storage';
import type { AppDispatch } from '@/store';
import type { AuthStatus, DutyStatus, User, AuthState } from '@/features/auth/types';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  status: 'idle',
  dutyStatus: 'off-duty',
  isForceUpdate: false,
  lockoutUntil: null,
  isSuspended: false,
  hasSeenOnboarding: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<AuthStatus>) {
      state.status = action.payload;
    },
    setDutyStatus(state, action: PayloadAction<DutyStatus>) {
      state.dutyStatus = action.payload;
    },
    setForceUpdate(state, action: PayloadAction<boolean>) {
      state.isForceUpdate = action.payload;
    },
    setLockout(state, action: PayloadAction<number | null>) {
      state.lockoutUntil = action.payload;
    },
    setSuspended(state, action: PayloadAction<boolean>) {
      state.isSuspended = action.payload;
    },
    hasSeenOnboardingSet(state, action: PayloadAction<boolean>) {
      state.hasSeenOnboarding = action.payload;
    },
    credentialsSet(
      state,
      action: PayloadAction<{ user: User; accessToken: string; refreshToken?: string }>,
    ) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken ?? null;
      state.status = 'authenticated';
    },
    loginSuccess(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string; hasSeenOnboarding?: boolean; user?: User }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      if (action.payload.hasSeenOnboarding !== undefined) {
        state.hasSeenOnboarding = action.payload.hasSeenOnboarding;
      }
      if (action.payload.user) {
        state.user = action.payload.user;
      }
      state.status = 'authenticated';
    },
    hydrated(
      state,
      action: PayloadAction<{
        accessToken: string | null;
        refreshToken: string | null;
        isForceUpdate: boolean;
        hasSeenOnboarding: boolean;
        user?: User | null;
      }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isForceUpdate = action.payload.isForceUpdate;
      state.hasSeenOnboarding = action.payload.hasSeenOnboarding;
      if (action.payload.user) {
        state.user = action.payload.user;
      }
      state.status = action.payload.accessToken ? 'authenticated' : 'unauthenticated';
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.status = 'unauthenticated';
      state.dutyStatus = 'off-duty';
      state.hasSeenOnboarding = false;
      void secureStorage.removeItem(StorageKeys.accessToken);
      void secureStorage.removeItem(StorageKeys.refreshToken);
      void secureStorage.removeItem(StorageKeys.hasSeenOnboarding);
      void secureStorage.removeItem(StorageKeys.user);
    },
  },
});

export const {
  setStatus,
  setDutyStatus,
  setForceUpdate,
  credentialsSet,
  hydrated,
  logout,
  loginSuccess,
  setLockout,
  setSuspended,
  hasSeenOnboardingSet,
} = authSlice.actions;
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
    await secureStorage.setItem(StorageKeys.user, JSON.stringify(payload.user));
    dispatch(credentialsSet(payload));
  };

/**
 * Handle successful login and persist all tokens and user info.
 */
export const performLoginSuccess =
  (payload: { accessToken: string; refreshToken: string; hasSeenOnboarding?: boolean; user?: User }) =>
  async (dispatch: AppDispatch) => {
    await secureStorage.setItem(StorageKeys.accessToken, payload.accessToken);
    await secureStorage.setItem(StorageKeys.refreshToken, payload.refreshToken);
    if (payload.hasSeenOnboarding !== undefined) {
      await secureStorage.setItem(StorageKeys.hasSeenOnboarding, payload.hasSeenOnboarding ? 'true' : 'false');
    }
    if (payload.user) {
      await secureStorage.setItem(StorageKeys.user, JSON.stringify(payload.user));
    }
    dispatch(loginSuccess(payload));
  };

/**
 * Save hasSeenOnboarding locally and update state.
 */
export const completeOnboarding = () => async (dispatch: AppDispatch) => {
  await secureStorage.setItem(StorageKeys.hasSeenOnboarding, 'true');
  dispatch(hasSeenOnboardingSet(true));
};

/**
 * On app startup, restore tokens from secure storage into Redux.
 */
export const hydrateAuth = () => async (dispatch: AppDispatch) => {
  const [accessToken, refreshToken, hasSeenOnboardingStr, userStr] = await Promise.all([
    secureStorage.getItem(StorageKeys.accessToken),
    secureStorage.getItem(StorageKeys.refreshToken),
    secureStorage.getItem(StorageKeys.hasSeenOnboarding),
    secureStorage.getItem(StorageKeys.user),
  ]);

  let user: User | null = null;
  if (userStr) {
    try {
      user = JSON.parse(userStr);
    } catch (e) {
      console.error('Failed to parse user from storage', e);
    }
  }

  const isForceUpdate = false;

  dispatch(
    hydrated({
      accessToken: accessToken || null,
      refreshToken: refreshToken || null,
      hasSeenOnboarding: hasSeenOnboardingStr === 'true',
      isForceUpdate,
      user,
    }),
  );
};

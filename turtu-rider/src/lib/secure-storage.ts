/**
 * Cross-platform secure key/value storage.
 *  - Native: expo-secure-store (Keychain on iOS, EncryptedSharedPreferences on Android)
 *  - Web:    localStorage (NOT secure — fine for non-sensitive flags;
 *            for real auth on web, prefer httpOnly cookies set by your API)
 *
 * Use this for tokens, refresh tokens, and any data that must survive an
 * app restart. Do NOT use it for short-lived UI state — that belongs in Redux.
 */
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === 'web') {
      try {
        return globalThis.localStorage?.getItem(key) ?? null;
      } catch {
        return null;
      }
    }
    return SecureStore.getItemAsync(key);
  },

  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === 'web') {
      try {
        globalThis.localStorage?.setItem(key, value);
      } catch {
        /* quota / private-mode — ignore */
      }
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },

  async removeItem(key: string): Promise<void> {
    if (Platform.OS === 'web') {
      try {
        globalThis.localStorage?.removeItem(key);
      } catch {
        /* ignore */
      }
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};

export const StorageKeys = {
  accessToken: 'auth.accessToken',
  refreshToken: 'auth.refreshToken',
  hasSeenOnboarding: 'hasSeenOnboarding',
  approvalStatus: 'onboarding.approvalStatus',
  user: 'auth.user',
} as const;


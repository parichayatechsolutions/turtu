/**
 * Environment-driven config. Override with EXPO_PUBLIC_* env vars
 * (set in .env or in the EAS build profile).
 *
 *   EXPO_PUBLIC_API_URL=https://api.example.com
 */
const fallbackApiUrl = 'https://api.example.com';

export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? fallbackApiUrl,
  appName: 'Turtu',
  isDev: __DEV__,
} as const;

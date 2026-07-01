# Architecture

One Expo project, three platforms: **Android, iOS, Web** — all rendered by React Native + `react-native-web`. File-based routing via `expo-router`.

## Folder layout

```
turtu-user/
├── app/                          File-based routes. ONLY thin route files here.
│   ├── _layout.tsx               Providers, fonts, splash, auth gate
│   ├── (auth)/                   Logged-out routes
│   │   ├── _layout.tsx
│   │   └── login.tsx
│   └── (app)/                    Logged-in routes
│       ├── _layout.tsx
│       ├── modal.tsx
│       └── (tabs)/
│           ├── _layout.tsx       Bottom-tab nav
│           ├── index.tsx
│           ├── orders.tsx
│           └── profile.tsx
│
├── src/
│   ├── theme/                    Design tokens (colours, spacing, typography, shadows, radii)
│   ├── components/
│   │   ├── themed/               ThemedText, ThemedView
│   │   ├── ui/                   Reusable UI (Button, TextInput, …)
│   │   └── layout/               Screen, Stack, Row, Card, Divider
│   ├── icons/                    lucide-react-native wrapper + curated exports
│   ├── store/                    Redux root store + typed hooks
│   ├── services/                 Shared RTK Query baseApi
│   ├── hooks/                    Cross-feature hooks
│   ├── lib/                      Cross-feature utilities (e.g. secure-storage)
│   ├── constants/                env, routes, app-wide constants
│   ├── types/                    Global types
│   └── features/                 Feature modules — see ADDING_A_FEATURE.md
│       └── auth/
│           ├── components/
│           ├── screens/
│           ├── store/            Slice + selectors
│           ├── services/         RTK Query endpoints (injectEndpoints)
│           └── types/
│
├── assets/                       Images, fonts (loaded via expo-font)
├── docs/                         You are here
├── app.json                      Expo config
└── tsconfig.json                 Path aliases: @/* → src/*, @app/*, @assets/*
```

## Path aliases

| Alias        | Resolves to     |
|--------------|-----------------|
| `@/*`        | `src/*`         |
| `@app/*`     | `app/*`         |
| `@assets/*`  | `assets/*`      |

Always import via aliases — never relative paths like `../../../theme`.

## The boot sequence

When the app starts, [app/_layout.tsx](../app/_layout.tsx) runs in this order:

1. **Splash screen held** (`SplashScreen.preventAutoHideAsync`)
2. **Providers mount** — `GestureHandlerRootView` → `SafeAreaProvider` → Redux `Provider`
3. **Fonts load** — `useAppFonts()` fetches Fraunces + DM Sans variants
4. **Auth hydrates** — `hydrateAuth()` reads tokens from `expo-secure-store` into Redux
5. **Splash hides** once fonts ready *and* auth status ≠ `idle`
6. **Auth gate runs** — `useSegments` + `router.replace` puts the user into `(auth)` or `(app)`

## Data flow

```
   UI                     RTK Query                Redux store
 ─────                   ───────────              ───────────────
 useLoginMutation() ─►   POST /auth/login  ─►     baseApi cache
                                                    │
                         setCredentials(...)  ◄──── dispatched by UI
                                                    │
                                                    ▼
                                                 auth slice
                                                    │  (state.auth.accessToken)
                                                    ▼
                         prepareHeaders   ─────►   Authorization: Bearer …
```

- **Server state → RTK Query**: anything that came over the network. Cache keys are tags (`Auth`, `Profile`); invalidate them to refetch.
- **Client state → Redux slices**: UI state that needs to persist across screens (auth, cart, filters). Keep slices small and feature-scoped.
- **Ephemeral state → `useState`**: form fields, open/closed toggles, anything tied to a single component.
- **Cross-platform persistence → `secureStorage`**: tokens and other long-lived secrets. Keychain on iOS, EncryptedSharedPreferences on Android, `localStorage` on web (web is not encrypted — use httpOnly cookies for production).

## The shared baseApi

There is exactly **one** RTK Query api in the project ([src/services/api.ts](../src/services/api.ts)). Features add endpoints via `baseApi.injectEndpoints(...)` — see [src/features/auth/services/auth-api.ts](../src/features/auth/services/auth-api.ts).

Why: one cache, one middleware to register, one place to handle 401, one set of tag types.

## Auth gating

Done once in [app/_layout.tsx](../app/_layout.tsx):

- `status === 'authenticated'` + currently inside `(auth)` → `replace('/(app)/(tabs)')`
- `status === 'unauthenticated'` + outside `(auth)` → `replace('/(auth)/login')`

Individual screens never check auth — the gate guarantees they only render in the correct context.

## What lives where — quick rules

| Question | Answer |
|---|---|
| Reused across 2+ features? | `src/components/` or `src/hooks/` or `src/lib/` |
| Used by exactly one feature? | Inside that `src/features/<name>/` |
| Touches the network? | RTK Query endpoint in `services/`, never `fetch()` directly |
| Touches AsyncStorage / Keychain? | `secureStorage` from `@/lib/secure-storage` |
| Hex colour or pixel value in a component? | Wrong — use `useTheme()` tokens |

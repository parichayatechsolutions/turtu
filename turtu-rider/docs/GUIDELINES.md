# Developer guidelines

Conventions every contributor follows. Short rules with the *why* attached — when you hit an edge case the rule doesn't cover, reach for the why.

---

## 1. Design tokens, always

```tsx
//  Wrong
<View style={{ padding: 16, backgroundColor: '#008D67' }} />

//  Right
<View style={{ padding: theme.spacing.lg, backgroundColor: theme.colors.primary }} />
```

**Why:** dark mode, rebranding, and accessibility passes are one-file changes when everything routes through tokens. A hardcoded hex is a future bug.

Tokens live in [src/theme/](../src/theme/):
- `theme.colors` — semantic (`primary`, `surface`, `textSecondary`, `danger`, …)
- `theme.palette` — raw brand colours (use only inside `theme/` itself)
- `theme.spacing` — 4pt grid (`xs`/`sm`/`md`/`lg`/`xl`/…)
- `theme.radii` — `sm`/`md`/`card`/`cardLg`/`hero`/`sheet`/`pill`
- `theme.shadows` — `card`/`cardMd`/`lg`/`green`/`amber`/`sheet`
- `theme.typography` — `display`/`h1`/`h2`/`h3`/`body`/`bodyStrong`/`small`/`caption`/`label`/`link`

---

## 2. One Amber per screen

The accent colour (Amber) is reserved for the single most critical CTA. Two Amber buttons on one screen and neither stands out.

Forest is for everything else primary.

---

## 3. Use the layout primitives — don't reach for raw `View` + StyleSheet

```tsx
//  Wrong — reinventing flex
<View style={{ flexDirection: 'column', gap: 16, padding: 24 }}>…</View>

//  Right
<Screen padding="2xl">
  <Stack gap="lg">…</Stack>
</Screen>
```

Available primitives in [@/components/layout](../src/components/layout/):

| Component | Use for |
|---|---|
| `Screen` | Top-level wrapper. Safe-area insets + themed background + padding token. |
| `Stack` / `Row` | Vertical / horizontal flex with `gap`, `align`, `justify`. |
| `Card` | Boxed content. Variants `surface` / `ink` / `forest` / `frost` / `amber` / `steel`. |
| `Divider` | Themed 1px line, horizontal or vertical. |

---

## 4. Text goes through `<ThemedText>`

```tsx
//  Wrong
<Text style={{ fontSize: 16, color: '#333', fontFamily: 'DM Sans' }}>Hi</Text>

//  Right
<ThemedText variant="body">Hi</ThemedText>
<ThemedText variant="display" color="primary">Welcome</ThemedText>
```

Never set `fontFamily` or `fontWeight` manually. The variant already picks the right font + weight (e.g. `h1` → Fraunces 500, `bodyStrong` → DM Sans 600).

---

## 5. Icons come from `@/icons`

```tsx
//  Wrong
import { Home } from 'lucide-react-native';
<Home size={24} color="#008D67" />

//  Right
import { Icon, Home } from '@/icons';
<Icon icon={Home} size="lg" color="primary" />
```

If you need an icon that isn't in `src/icons/index.ts`, add it there once. Don't import directly from `lucide-react-native` in feature code.

---

## 6. Files use kebab-case, components use PascalCase

- File: `login-screen.tsx`, `text-input.tsx`, `auth-slice.ts`
- Component export: `export function LoginScreen()`
- Slice file: `<feature>-slice.ts`, api file: `<feature>-api.ts`

---

## 7. Path aliases — never `../../`

```tsx
//  Wrong
import { Button } from '../../../components/ui/button';

//  Right
import { Button } from '@/components/ui/button';
```

Refactors (moving files) become safe when imports don't encode location.

---

## 8. State belongs in the smallest scope that needs it

| State | Where it lives |
|---|---|
| Form input value | `useState` in the component |
| Toggle, hover, focus | `useState` in the component |
| Server response | RTK Query (`useXyzQuery`) — never copy into Redux |
| Logged-in user | `auth` slice |
| Cart / filters shared across screens | A feature slice |
| Tokens, persisted across restarts | `secureStorage` (mirrored into Redux at boot) |

**Don't** put server data into Redux slices manually. RTK Query is the cache.

---

## 9. RTK Query is the only network layer

```tsx
//  Wrong
const data = await fetch(`${env.apiUrl}/products`).then(r => r.json());

//  Right — endpoint in src/features/products/services/products-api.ts
const { data, isLoading } = useGetProductsQuery();
```

Why: automatic caching, retry, focus-refetch, loading states, tag invalidation — all free when you go through RTK Query.

Adding endpoints: see [ADDING_A_FEATURE.md](./ADDING_A_FEATURE.md).

---

## 10. Redux: typed hooks only

```tsx
//  Wrong
import { useDispatch, useSelector } from 'react-redux';

//  Right
import { useAppDispatch, useAppSelector } from '@/store/hooks';
```

The typed hooks know your store shape — autocomplete + safety on every selector.

---

## 11. Selectors live next to the slice

Don't reach into `state.auth.user` from a component. Use `selectUser` from `<feature>/store/selectors.ts`. Shape changes stay local to the slice.

---

## 12. Auth-gated routes need no per-screen checks

Auth gating happens once in [app/_layout.tsx](../app/_layout.tsx). A screen inside `(app)` can assume there's a logged-in user. A screen inside `(auth)` can assume there isn't. **Don't** add `if (!user) return <Redirect />` inside individual screens.

---

## 13. New screens go through `<Screen>`

```tsx
export default function MyScreen() {
  return (
    <Screen padding="lg">
      …
    </Screen>
  );
}
```

This wires up safe-area insets, themed background, and a padding token in one line.

---

## 14. Comments: only when the *why* is non-obvious

Don't restate code in English. Do explain hidden constraints, workarounds, or things a future reader would otherwise wonder about ("we use 1.75 stroke because lucide's default of 2 looks heavy at 24px"). If a comment would just say what the next line does, delete it.

---

## 15. No documentation files unless asked

Don't generate README/CHANGELOG/MIGRATION notes as a side effect of a task. If we need them, they'll be requested explicitly.

---

## 16. Be platform-aware

```tsx
// When behaviour genuinely diverges
import { Platform } from 'react-native';
if (Platform.OS === 'web') { … }

// When the file diverges entirely
my-component.tsx           // shared
my-component.ios.tsx       // iOS-only override
my-component.web.tsx       // web-only override
```

Most components are platform-agnostic. Reach for `.ios.tsx` / `.web.tsx` only when the difference is large enough that conditional logic would obscure the file.

---

## 17. Test on web before merging

Even mobile-first features must build on web (`npm run web`). It catches platform leaks early — `Platform.OS === 'web'` checks, missing safe-area handling, missing keyboard avoidance, etc.

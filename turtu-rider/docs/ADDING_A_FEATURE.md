# Adding a new feature

A worked example: adding a **Products** feature with a list screen and a detail screen.

The same shape works for any feature — cart, addresses, search, etc. Substitute names accordingly.

---

## 1. Scaffold the folder

```
src/features/products/
├── components/         Feature-specific components (not reused elsewhere)
├── screens/            Top-level screens — one .tsx per route
├── store/              Redux slice + selectors (only if you need client state)
├── services/           RTK Query endpoints (almost always needed)
└── types/              TypeScript types for this feature
```

Rule of thumb: if it's used by **two or more** features, it belongs in `src/components`, `src/hooks`, or `src/lib` — not inside a feature.

---

## 2. Types first

[src/features/products/types/index.ts](../src/features/products/types/index.ts)

```ts
export type Product = {
  id: string;
  name: string;
  priceInPaise: number;
  imageUrl: string;
  rating: number;
};

export type ListProductsArgs = {
  query?: string;
  cursor?: string;
};

export type ListProductsResponse = {
  items: Product[];
  nextCursor: string | null;
};
```

Why first: the api, slice, and screens all reference these. Defining them once prevents drift.

---

## 3. RTK Query endpoints

[src/features/products/services/products-api.ts](../src/features/products/services/products-api.ts)

```ts
import { baseApi } from '@/services/api';
import type { ListProductsArgs, ListProductsResponse, Product } from '../types';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listProducts: build.query<ListProductsResponse, ListProductsArgs | void>({
      query: (args) => ({ url: '/products', params: args ?? undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map((p) => ({ type: 'Products' as const, id: p.id })),
              { type: 'Products', id: 'LIST' },
            ]
          : [{ type: 'Products', id: 'LIST' }],
    }),
    getProduct: build.query<Product, string>({
      query: (id) => `/products/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Products', id }],
    }),
  }),
  overrideExisting: false,
});

export const { useListProductsQuery, useGetProductQuery } = productsApi;
```

Then **register the new tag type** in [src/services/api.ts](../src/services/api.ts):

```ts
export const tagTypes = ['Auth', 'Profile', 'Products'] as const;
```

Why tags: any mutation that changes products (e.g. an admin tool creating one) invalidates `Products`, and all `useListProductsQuery` / `useGetProductQuery` consumers refetch automatically.

---

## 4. (Optional) Redux slice

Skip this step if all your state is server data — RTK Query already caches it. Add a slice only when you have **client** state that needs to persist across screens (filter selections, draft form data, cart items, …).

[src/features/products/store/products-slice.ts](../src/features/products/store/products-slice.ts)

```ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ProductsState = {
  searchQuery: string;
  selectedCategory: string | null;
};

const initialState: ProductsState = { searchQuery: '', selectedCategory: null };

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCategory(state, action: PayloadAction<string | null>) {
      state.selectedCategory = action.payload;
    },
  },
});

export const { setSearchQuery, setCategory } = productsSlice.actions;
export default productsSlice.reducer;
```

And register it in [src/store/index.ts](../src/store/index.ts):

```ts
import productsReducer from '@/features/products/store/products-slice';

reducer: {
  auth: authReducer,
  products: productsReducer,        // ← add
  [baseApi.reducerPath]: baseApi.reducer,
},
```

[src/features/products/store/selectors.ts](../src/features/products/store/selectors.ts)

```ts
import type { RootState } from '@/store';
export const selectProductsSearch = (s: RootState) => s.products.searchQuery;
export const selectProductsCategory = (s: RootState) => s.products.selectedCategory;
```

---

## 5. Build the screen

[src/features/products/screens/products-list-screen.tsx](../src/features/products/screens/products-list-screen.tsx)

```tsx
import { FlatList } from 'react-native';
import { Card, Row, Screen, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';
import { useListProductsQuery } from '../services/products-api';

export function ProductsListScreen() {
  const { data, isLoading, refetch, isFetching } = useListProductsQuery();

  if (isLoading) {
    return (
      <Screen>
        <ThemedText variant="body" color="textMuted">Loading…</ThemedText>
      </Screen>
    );
  }

  return (
    <Screen padding="lg">
      <Stack gap="lg">
        <ThemedText variant="h1">Products</ThemedText>
        <FlatList
          data={data?.items ?? []}
          keyExtractor={(p) => p.id}
          onRefresh={refetch}
          refreshing={isFetching}
          renderItem={({ item }) => (
            <Card style={{ marginBottom: 12 }}>
              <Row align="center" gap="md">
                <Stack gap="xs" style={{ flex: 1 }}>
                  <ThemedText variant="bodyStrong">{item.name}</ThemedText>
                  <ThemedText variant="small" color="textSecondary">
                    ₹{(item.priceInPaise / 100).toFixed(2)}
                  </ThemedText>
                </Stack>
                <Row align="center" gap="xs">
                  <Icon icon={Star} color="warning" size="sm" />
                  <ThemedText variant="small">{item.rating.toFixed(1)}</ThemedText>
                </Row>
              </Row>
            </Card>
          )}
        />
      </Stack>
    </Screen>
  );
}
```

---

## 6. Wire it into a route

For a tab, add a new file under `app/(app)/(tabs)/` and register it in [(tabs)/_layout.tsx](../app/(app)/(tabs)/_layout.tsx).

For a pushed screen, add `app/(app)/products/index.tsx`:

```tsx
import { ProductsListScreen } from '@/features/products/screens/products-list-screen';

export default function ProductsRoute() {
  return <ProductsListScreen />;
}
```

For a dynamic detail page: `app/(app)/products/[id].tsx`:

```tsx
import { useLocalSearchParams } from 'expo-router';
import { ProductDetailScreen } from '@/features/products/screens/product-detail-screen';

export default function ProductDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ProductDetailScreen id={id} />;
}
```

Route files stay thin — they pull params from the URL and hand them to a feature screen. Business logic and UI live in the feature.

---

## Checklist before opening a PR

- [ ] Types defined in `<feature>/types/`
- [ ] Endpoints in `<feature>/services/` via `baseApi.injectEndpoints` (no raw `fetch`)
- [ ] New cache tag added to `tagTypes` in `src/services/api.ts` (if applicable)
- [ ] Slice + selectors added only if there's client state
- [ ] Slice reducer registered in `src/store/index.ts`
- [ ] Route file is a thin wrapper — screen lives in `<feature>/screens/`
- [ ] All colours / spacing via `useTheme()` tokens
- [ ] All icons via `@/icons`
- [ ] Text via `<ThemedText variant="…">`
- [ ] Imports use `@/` aliases, not relative paths
- [ ] Builds on web (`npm run web`) as well as native

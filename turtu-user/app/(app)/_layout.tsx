import { Stack, Redirect } from 'expo-router';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated, selectHasSeenOnboarding } from '@/features/auth/store/selectors';

export default function AppLayout() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const hasSeenOnboarding = useAppSelector(selectHasSeenOnboarding);

  if (!hasSeenOnboarding) {
    return <Redirect href="/(auth)/onboarding" />;
  }

  if (!isAuthenticated) {
    // Eject unauthenticated users immediately back to the login screen
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* ── Tab shell ─────────────────────────────────────────────── */}
      <Stack.Screen name="(tabs)" />

      {/* ── Restaurant detail ─────────────────────────────────────── */}
      <Stack.Screen name="restaurant/[id]" />

      {/* ── Ordering funnel: cart → checkout → order-confirmed ────── */}
      <Stack.Screen name="cart/index" />
      <Stack.Screen name="checkout" />
      <Stack.Screen
        name="order-confirmed"
        options={{
          // Prevent back-swipe / hardware-back to checkout after ordering
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="local-store-order-confirmed"
        options={{
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="local-store-tracking"
        options={{
          gestureEnabled: false,
        }}
      />

      {/* ── Order History ─────────────────────────────────────────── */}
      <Stack.Screen name="order-history" />

      {/* ── Misc ──────────────────────────────────────────────────── */}
      <Stack.Screen name="notifications" />
      <Stack.Screen name="food" />
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="grocery-cart" />
      <Stack.Screen name="help-support" />
      <Stack.Screen
        name="modal"
        options={{ presentation: 'modal' }}
      />
    </Stack>
  );
}
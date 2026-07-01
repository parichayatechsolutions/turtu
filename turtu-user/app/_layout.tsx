import { useEffect, useState } from 'react';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';

import { store } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hydrateAuth } from '@/features/auth/store/auth-slice';
import { selectHasSeenOnboarding, selectIsAuthenticated } from '@/features/auth/store/selectors';
import { useAppFonts } from '@/theme/use-app-fonts';
import { SplashScreenComponent } from '@/features/auth/screens/splash-screen';

SplashScreen.preventAutoHideAsync().catch(() => {
  /* may already be hidden during fast refresh */
});

// Removed deprecated unstable_settings
import { ToastProvider } from '@/components/ui/toast';
import { NetworkListener } from '@/features/OfflineConnectionStates/Components/NetworkListener';

/**
 * Root layout. Composes the provider tree, loads fonts, hydrates auth from
 * secure storage, then renders the route tree once everything is ready.
 *
 * Provider order matters:
 *   GestureHandlerRootView → SafeAreaProvider → Redux Provider → routes
 */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <ToastProvider>
            <RootNavigator />
            <StatusBar style="auto" />
          </ToastProvider>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  const fontsReady = useAppFonts();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const hasSeenOnboarding = useAppSelector(selectHasSeenOnboarding);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [splashAnimationComplete, setSplashAnimationComplete] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    dispatch(hydrateAuth()).then(() => setIsHydrated(true));
  }, [dispatch]);

  const appReady = fontsReady && splashAnimationComplete && isHydrated;

  useEffect(() => {
    if (!appReady) return;
    if (!hasSeenOnboarding) {
      router.replace('/(auth)/onboarding');
    } else if (!isAuthenticated) {
      router.replace('/(auth)/login');
    } else {
      router.replace('/(app)/(tabs)');
    }
  }, [appReady, hasSeenOnboarding, isAuthenticated, router]);

  // Hold the native splash screen until custom typography/fonts are ready to mount
  if (!fontsReady) return null;

  // Render the gorgeous custom animated splash screen until all animations are completed and data is ready
  if (!appReady) {
    return <SplashScreenComponent onFinish={() => setSplashAnimationComplete(true)} />;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(app)" />
        <Stack.Screen name="(auth)" />
      </Stack>
      <NetworkListener />
    </>
  );
}
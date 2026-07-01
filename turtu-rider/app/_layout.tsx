import { useEffect, useState } from 'react';
import { Slot, Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';

import { store } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hydrateAuth } from '@/features/auth/store/auth-slice';
import { selectAuthStatus, selectIsForceUpdate, selectHasSeenOnboarding } from '@/features/auth/store/selectors';
import { hydrateApproval } from '@/features/onboarding/store/onboarding-slice';
import { selectApprovalStatus } from '@/features/onboarding/store/selectors';
import { useAppFonts } from '@/theme/use-app-fonts';
import { SplashScreenComponent } from '@/features/auth/screens/SplashScreen';
import { ToastProvider } from '@/components/ui/toast';
import { useGetEmergencyStatusQuery } from '@/features/EmergencySos/Services/EmergencyApi';

SplashScreen.preventAutoHideAsync().catch(() => {
  /* may already be hidden during fast refresh */
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <ToastProvider>
            <RootNavigator />
            <StatusBar style="light" />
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

  const authStatus = useAppSelector(selectAuthStatus);
  const isForceUpdate = useAppSelector(selectIsForceUpdate);
  const hasSeenOnboarding = useAppSelector(selectHasSeenOnboarding);
  const approvalStatus = useAppSelector(selectApprovalStatus);

  const [splashAnimationComplete, setSplashAnimationComplete] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    Promise.all([
      dispatch(hydrateAuth()),
      dispatch(hydrateApproval()),
    ]).then(() => setIsHydrated(true));
  }, [dispatch]);

  const { data: emergencyData, isLoading: emergencyLoading } = useGetEmergencyStatusQuery(undefined, {
    skip: authStatus !== 'authenticated',
  });

  const appReady = fontsReady && splashAnimationComplete && isHydrated && (!emergencyLoading || authStatus !== 'authenticated');

  useEffect(() => {
    if (!appReady) return;
    
    if (isForceUpdate) {
      // Stay on Splash Screen, the Gate overlay will handle the UI
      return;
    }

    if (authStatus === 'unauthenticated') {
      // @ts-ignore - Route will be created later
      router.replace('/(auth)/login');
    } else if (authStatus === 'pending') {
      // @ts-ignore - Route will be created later
      router.replace('/(app)/pending');
    } else if (
      approvalStatus === 'pending' ||
      approvalStatus === 'rejected' ||
      approvalStatus === 'approved'
    ) {
      // @ts-ignore
      router.replace('/(auth)/approval-pending');
    } else if (!hasSeenOnboarding) {
      // @ts-ignore
      router.replace('/(auth)/onboarding');
    } else {
      if (emergencyData?.status === 'active') {
        router.replace('/(app)/emergency-sos' as any);
      } else {
        router.replace('/(app)/(tabs)');
      }
    }
  }, [appReady, authStatus, isForceUpdate, hasSeenOnboarding, approvalStatus, emergencyData, router]);

  // Hold the native splash screen until custom typography/fonts are ready to mount
  if (!fontsReady) return null;

  // Render the custom animated splash screen until all animations are completed and data is ready
  if (!appReady || isForceUpdate) {
    return <SplashScreenComponent onFinish={() => setSplashAnimationComplete(true)} />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(app)" />
      <Stack.Screen name="(auth)" />
    </Stack>
  );
}


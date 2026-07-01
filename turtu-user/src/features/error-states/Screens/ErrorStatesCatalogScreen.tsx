/**
 * Error States Catalog — Showcase Screen
 * Browse all 8 error/failure state scenarios from one place.
 * Accessible via the /(app)/error-states route.
 */
import { useState, useCallback } from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft } from '@/icons';

import { PaymentDeclinedScreen } from './PaymentDeclinedScreen';
import { OrderTimeoutScreen } from './OrderTimeoutScreen';
import { NetworkOfflineScreen } from './NetworkOfflineScreen';
import { NoAgentScreen } from './NoAgentScreen';
import { LocationDeniedScreen } from './LocationDeniedScreen';
import { OtpFailedScreen } from './OtpFailedScreen';
import { ItemsOosScreen } from './ItemsOosScreen';
import { BadAddressScreen } from './BadAddressScreen';

import { Image } from 'react-native';

type ScenarioKey = 'payment' | 'timeout' | 'network' | 'agent' | 'location' | 'otp' | 'oos' | 'address';

const SCENARIOS: { key: ScenarioKey; label: string; emoji: any; title: string; subtitle: string }[] = [
  { key: 'payment', label: 'Payment Failed', emoji: require('@assets/images/emojis/payment.png'), title: 'Payment Declined', subtitle: 'Step 4 of 4 · Final review' },
  { key: 'timeout', label: 'Order Timeout', emoji: require('@assets/images/emojis/timeout.png'), title: 'Placing order', subtitle: 'Step 4 of 4 · Confirming' },
  { key: 'network', label: 'Network Error', emoji: require('@assets/images/emojis/network.png'), title: 'Connection issue', subtitle: 'Last sync · 2 min ago' },
  { key: 'agent', label: 'No Agent', emoji: require('@assets/images/emojis/agent.png'), title: 'Order placed', subtitle: '#LB28A4F71 · Awaiting agent' },
  { key: 'location', label: 'Location Denied', emoji: require('@assets/images/emojis/address.png'), title: 'Set delivery location', subtitle: 'We need your location' },
  { key: 'otp', label: 'OTP Failed', emoji: require('@assets/images/emojis/otp.png'), title: 'Verify phone', subtitle: 'OTP sent to +91 9876543210' },
  { key: 'oos', label: 'Items OOS', emoji: require('@assets/images/emojis/oos.png'), title: 'Cart updated', subtitle: '2 items need attention' },
  { key: 'address', label: 'Bad Address', emoji: require('@assets/images/emojis/home.png'), title: 'Delivery address', subtitle: "We don't deliver here" },
];

export function ErrorStatesCatalogScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [activeScenario, setActiveScenario] = useState<ScenarioKey>('payment');
  const scenario = SCENARIOS.find((s) => s.key === activeScenario)!;

  const renderActiveScreen = useCallback(() => {
    switch (activeScenario) {
      case 'payment':
        return <PaymentDeclinedScreen />;
      case 'timeout':
        return <OrderTimeoutScreen />;
      case 'network':
        return <NetworkOfflineScreen />;
      case 'agent':
        return <NoAgentScreen />;
      case 'location':
        return <LocationDeniedScreen />;
      case 'otp':
        return <OtpFailedScreen />;
      case 'oos':
        return <ItemsOosScreen />;
      case 'address':
        return <BadAddressScreen />;
    }
  }, [activeScenario]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Top Header Navigation */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingTop: insets.top + theme.spacing.md,
          paddingBottom: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 38,
            height: 38,
            borderRadius: theme.radii.card,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h2" style={{ lineHeight: 24 }}>
            {scenario.title}
          </ThemedText>
          <ThemedText variant="caption" color="textMuted">
            {scenario.subtitle}
          </ThemedText>
        </View>
      </View>

      {/* Scenario Pills Selector */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingVertical: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg }}
        >
          {SCENARIOS.map((s) => {
            const isActive = activeScenario === s.key;
            let activeColor: string = theme.palette.forest;
            if (s.key === 'payment' || s.key === 'timeout' || s.key === 'agent' || s.key === 'oos' || s.key === 'address') {
              activeColor = theme.palette.gold;
            } else if (s.key === 'otp') {
              activeColor = theme.colors.danger;
            } else {
              activeColor = theme.palette.midnight;
            }

            return (
              <Pressable
                key={s.key}
                onPress={() => setActiveScenario(s.key)}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  backgroundColor: isActive ? activeColor : theme.colors.surface,
                  borderWidth: 1,
                  borderColor: isActive ? activeColor : theme.colors.border,
                  borderRadius: theme.radii.md,
                  paddingVertical: theme.spacing.sm - 1,
                  paddingHorizontal: theme.spacing.md,
                  opacity: pressed ? 0.85 : 1,
                })}
              >
                {typeof s.emoji === 'string' ? (
                  <ThemedText style={{ fontSize: 12 }}>{s.emoji}</ThemedText>
                ) : (
                  <Image source={s.emoji} style={{ width: 14, height: 14 }} resizeMode="contain" />
                )}
                <ThemedText
                  variant="caption"
                  style={{
                    color: isActive ? (s.key === 'payment' || s.key === 'timeout' || s.key === 'agent' || s.key === 'oos' || s.key === 'address' ? theme.palette.midnight : theme.colors.textOnDark) : theme.colors.text,
                    fontWeight: '600',
                  }}
                >
                  {s.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Active Screen rendering */}
      <View style={{ flex: 1 }}>{renderActiveScreen()}</View>
    </View>
  );
}

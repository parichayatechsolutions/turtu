import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertTriangle, Zap } from '@/icons';
import { Row } from '@/components/layout';

export type DeliveryState = 'normal' | 'surge' | 'no_coverage';

interface GroceryDeliveryCardProps {
  state: DeliveryState;
  etaRange?: string; // e.g. "20-25 min"
  locationName?: string;
}

export function GroceryDeliveryCard({ state, etaRange, locationName }: GroceryDeliveryCardProps) {
  const theme = useTheme();
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    ).start();
  }, [pulseAnim]);

  if (state === 'no_coverage') {
    return (
      <View style={{ padding: theme.spacing.xl, alignItems: 'center', backgroundColor: theme.colors.surface }}>
        {/* Decorative elements */}
        <View style={{ position: 'absolute', top: -30, right: -20, width: 90, height: 90, borderRadius: 45, borderWidth: 2, borderColor: theme.colors.accent, borderStyle: 'dashed', opacity: 0.3 }} />
        <View style={{ position: 'absolute', bottom: -20, left: '40%', width: 60, height: 60, borderRadius: 30, backgroundColor: theme.colors.accent, opacity: 0.1 }} />
        <View style={{ width: 96, height: 96, borderRadius: 26, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
          <Icon icon={AlertTriangle} size="xl" color="textSecondary" />
        </View>
        <ThemedText variant="h2" style={{ textAlign: 'center', marginBottom: 10 }}>Delivery unavailable</ThemedText>
        <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center' }}>
          We don't deliver to this area yet.
        </ThemedText>
      </View>
    );
  }

  const isSurge = state === 'surge';

  return (
    <View style={{ marginHorizontal: theme.spacing.md, marginTop: theme.spacing.sm, borderRadius: 16, overflow: 'hidden' }}>
      <BlurView
        intensity={20}
        tint="light"
        style={{
          padding: 14,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          backgroundColor: isSurge ? theme.colors.warningSurface : theme.colors.overlayTrack,
          borderWidth: 1,
          borderColor: isSurge ? theme.colors.warningBorder : theme.colors.textOverlayMuted,
          borderRadius: 16,
        }}
      >
        <View style={{ position: 'relative' }}>
          <Animated.View
            style={{
              position: 'absolute',
              top: -4,
              left: -4,
              right: -4,
              bottom: -4,
              borderWidth: 2,
              borderColor: theme.colors.warningBorder,
              borderRadius: 16,
              opacity: pulseAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0],
              }),
              transform: [
                {
                  scale: pulseAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.3],
                  }),
                },
              ],
            }}
          />
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: theme.radii.md,
              backgroundColor: isSurge ? theme.colors.surface : theme.colors.warning,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: theme.colors.warning,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 4,
            }}
          >
            <Icon 
              icon={Zap} 
              color={isSurge ? 'warning' : 'text'} 
              size="md" 
              fill={isSurge ? theme.colors.warning : theme.colors.text} 
            />
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <ThemedText variant="label" color="textOnDark" style={{ opacity: 0.7, marginBottom: 2 }}>
            Delivery In
          </ThemedText>
          <ThemedText variant="h3" style={{ color: theme.colors.warning, lineHeight: 22, marginBottom: 2 }}>
            {etaRange}
          </ThemedText>
          {locationName && (
            <ThemedText variant="caption" color="textOnDark" style={{ opacity: 0.7 }} numberOfLines={1}>
              {locationName.split('·')[0]}· <ThemedText variant="captionStrong" color="textOnDark">{locationName.split('·')[1]?.trim()}</ThemedText>
            </ThemedText>
          )}
        </View>
      </BlurView>
    </View>
  );
}

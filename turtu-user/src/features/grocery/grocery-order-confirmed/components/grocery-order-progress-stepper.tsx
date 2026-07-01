/**
 * GroceryOrderProgressStepper
 *
 * 4-step horizontal stepper: Confirmed → Packing → Out for Delivery → Delivered.
 * When step >= 'packing', the help link text changes to a support message.
 */
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Package, Truck, Home } from '@/icons';
import { Card } from '@/components/layout';
import { useTheme, spacing } from '@/theme';

export type OrderStep = 'confirmed' | 'packing' | 'out_for_delivery' | 'delivered';

const STEPS: { id: OrderStep; label: string; shortLabel: string; icon: any }[] = [
  { id: 'confirmed',        label: 'Confirmed',        shortLabel: 'Confirmed', icon: Check },
  { id: 'packing',          label: 'Packing',          shortLabel: 'Packing',   icon: Package },
  { id: 'out_for_delivery', label: 'Out for delivery', shortLabel: 'On way',    icon: Truck },
  { id: 'delivered',        label: 'Delivered',        shortLabel: 'Delivered', icon: Home },
];

const ORDER: OrderStep[] = ['confirmed', 'packing', 'out_for_delivery', 'delivered'];

type Props = {
  currentStep: OrderStep;
};

export function GroceryOrderProgressStepper({ currentStep }: Props) {
  const theme = useTheme();
  const currentIdx = ORDER.indexOf(currentStep);
  const isLocked = currentIdx >= 1; // packing or beyond
  const animatedIdx = useRef(new Animated.Value(currentIdx)).current;

  useEffect(() => {
    Animated.timing(animatedIdx, {
      toValue: currentIdx,
      duration: 600,
      useNativeDriver: false }).start();
  }, [currentIdx, animatedIdx]);

  const fillWidth = animatedIdx.interpolate({
    inputRange: [0, 1, 2, 3],
    outputRange: ['0%', '25.33%', '50.66%', '76%'] });

  return (
    <Card shadow="cardMd" style={styles.card}>
      <ThemedText variant="bodyStrong" style={{ marginBottom: spacing.lg }}>
        What happens next
      </ThemedText>

      {/* Stepper row */}
      <View style={styles.stepperRow}>
        {/* Background track */}
        <View style={[styles.track, { backgroundColor: theme.colors.border }]} />
        {/* Filled track */}
        <Animated.View style={[
          styles.trackFill,
          {
            backgroundColor: theme.colors.primary,
            width: fillWidth },
        ]} />

        {STEPS.map((step, idx) => {
          const isComplete = idx < currentIdx;
          const isActive = idx === currentIdx;

          return (
            <View key={step.id} style={styles.stepItem}>
              <View style={[
                styles.dot,

                {
                  backgroundColor: isComplete
                    ? theme.colors.primary
                    : isActive
                    ? theme.colors.surfaceInverse
                    : theme.colors.surface,
                  borderColor: isComplete || isActive
                    ? isComplete ? theme.colors.primary : theme.colors.surfaceInverse
                    : theme.colors.border },
              ]}>
                {isActive && <ActiveRing />}
                <Icon
                  icon={step.icon}
                  size={12}
                  color={
                    isComplete || isActive
                      ? theme.colors.textOnDark
                      : theme.colors.textMuted
                  }
                  strokeWidth={2.5}
                />
              </View>
              <ThemedText style={[
                styles.stepLabel,
                { color: isComplete || isActive ? theme.colors.text : theme.colors.textMuted },
              ]}>
                {step.shortLabel}
              </ThemedText>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

function ActiveRing() {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const theme = useTheme();
  
  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 2.2, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.activeRing,
        { 
          borderColor: theme.colors.surfaceInverse,
          opacity, 
          transform: [{ scale }] 
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  stepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.xs },
  track: {
    position: 'absolute',
    top: 14, left: '12%', right: '12%',
    height: 2 },
  trackFill: {
    position: 'absolute',
    top: 14, left: '12%',
    height: 2 },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    zIndex: 1 },
  dot: {
    width: 28, height: 28,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 6 },
  stepLabel: {
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    lineHeight: 12 },
  activeRing: {
    borderRadius: 14,
    borderWidth: 2,
    position: 'absolute',
    top: -2, left: -2, right: -2, bottom: -2 } });

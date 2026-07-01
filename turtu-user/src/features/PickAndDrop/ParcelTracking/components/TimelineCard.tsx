import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Check, ClipboardList, Package, User, Navigation } from 'lucide-react-native';
import Animated from 'react-native-reanimated';
import { usePulseRingAnimation } from '@/theme/animations';
import type { TrackingStatus } from '@/features/PickAndDrop/types';

interface TimelineCardProps {
  status: TrackingStatus;
}

export function TimelineCard({ status }: TimelineCardProps) {
  const { animatedStyle: ringStyle } = usePulseRingAnimation(1800);

  // Define steps
  const steps = [
    { id: 'confirmed', title: 'Booking confirmed', time: '9:41 AM', icon: ClipboardList },
    { id: 'assigned', title: 'Partner assigned', time: '9:43 AM', icon: User },
    { id: 'picked_up', title: 'Picked up', time: '9:54 AM', icon: Package },
    { id: 'in_transit', title: 'Out for delivery', time: '10:01 AM', icon: Navigation },
    { id: 'delivered', title: 'Delivered (OTP confirmed)', time: '10:18 AM', icon: Check },
  ];

  // Helper to determine step status
  const getStepStatus = (index: number) => {
    let currentStepIndex = 1; // default to assigned
    if (status === 'assigned' || status === 'failed_pickup') currentStepIndex = 1;
    if (status === 'picked_up') currentStepIndex = 2;
    if (status === 'in_transit' || status === 'otp_entry' || status === 'waiting') currentStepIndex = 3;
    if (status === 'delivered') currentStepIndex = 4;

    if (index < currentStepIndex) return 'complete';
    if (index === currentStepIndex) return 'active';
    return 'pending';
  };

  return (
    <View style={styles.card}>
      {steps.map((step, index) => {
        const stepStatus = getStepStatus(index);
        const isLast = index === steps.length - 1;

        return (
          <View key={step.id} style={styles.stepRow}>
            {/* Connecting Line */}
            {!isLast && (
              <View style={[styles.line, (stepStatus === 'complete' || stepStatus === 'active') && styles.lineActive]} />
            )}
            
            {/* Dot */}
            <View style={styles.dotContainer}>
              {stepStatus === 'active' && (
                <Animated.View style={[styles.activeRing, ringStyle]} />
              )}
              <View style={[
                styles.dot,
                stepStatus === 'complete' && styles.dotComplete,
                stepStatus === 'active' && styles.dotActive
              ]}>
                <step.icon 
                  size={14} 
                  strokeWidth={stepStatus === 'active' || stepStatus === 'complete' ? 3 : 2} 
                  color={stepStatus === 'pending' ? palette.slate : palette.white} 
                />
              </View>
            </View>

            {/* Content */}
            <View style={[styles.content, isLast && { paddingBottom: 0 }]}>
              <Text style={[
                styles.title, 
                (stepStatus === 'active' || stepStatus === 'complete') && styles.titleActive
              ]}>
                {step.title}
              </Text>
              {(stepStatus === 'complete' || stepStatus === 'active') && (
                <Text style={[styles.time, stepStatus === 'active' && styles.timeActive]}>
                  {step.time}
                  {step.id === 'confirmed' ? ' · Booking #LBP47K2N9' : ''}
                  {step.id === 'delivered' && stepStatus === 'complete' ? ' · OTP 4827 ✓' : ''}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    ...shadows.card,
  },
  stepRow: {
    flexDirection: 'row',
    position: 'relative',
  },
  line: {
    position: 'absolute',
    left: 13,
    top: 28,
    bottom: -4,
    width: 2,
    backgroundColor: palette.mist,
    zIndex: 1,
  },
  lineActive: {
    backgroundColor: palette.forest,
  },
  dotContainer: {
    position: 'relative',
    width: 28,
    height: 28,
    alignItems: 'center',
    marginRight: spacing.md,
    zIndex: 2,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: palette.white,
    borderWidth: 2,
    borderColor: palette.mist,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  dotComplete: {
    backgroundColor: palette.forest,
    borderColor: palette.forest,
  },
  dotActive: {
    backgroundColor: palette.midnight,
    borderColor: palette.midnight,
  },
  activeRing: {
    position: 'absolute',
    inset: -3,
    borderWidth: 2,
    borderColor: palette.midnight,
    borderRadius: radii.pill,
    opacity: 0.3,
    zIndex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 2,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.smallStrong,
    color: palette.slate,
    fontSize: 13,
  },
  titleActive: {
    color: palette.midnight,
  },
  time: {
    ...typography.caption,
    fontSize: 10,
    color: palette.slate,
    marginTop: 2,
  },
  timeActive: {
    color: palette.forest,
    fontWeight: '700',
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Clock, MapPin, ArrowRight, Shield } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export type OrderStatus = 'confirmed' | 'finding' | 'assigned' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';

interface ProgressCardProps {
  progressRingStyle: any;
  status: OrderStatus;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({ progressRingStyle, status }) => {
  const getProgressWidth = () => {
    switch(status) {
      case 'confirmed': return '12%';
      case 'finding': return '12%';
      case 'assigned': return '12%';
      case 'picked_up': return '38%';
      case 'in_transit': return '64%';
      case 'delivered': return '100%';
      default: return '12%';
    }
  };

  const isComplete = (stepIndex: number) => {
    const statuses = ['confirmed', 'picked_up', 'in_transit', 'delivered'];
    const normStatus = (status === 'finding' || status === 'assigned') ? 'confirmed' : status;
    const currentIdx = statuses.indexOf(normStatus);
    return currentIdx > stepIndex;
  };

  const isActive = (stepIndex: number) => {
    const statuses = ['confirmed', 'picked_up', 'in_transit', 'delivered'];
    const normStatus = (status === 'finding' || status === 'assigned') ? 'confirmed' : status;
    const currentIdx = statuses.indexOf(normStatus);
    return currentIdx === stepIndex;
  };
  return (
    <View style={styles.progressCard}>
      <Text style={styles.cardTitle}>What happens next</Text>
      <View style={styles.progressSteps}>
        <View style={styles.progressLine}>
          <View style={[styles.progressLineFill, { width: getProgressWidth() }]} />
        </View>

        <View style={styles.progressStep}>
          <View style={[styles.progressDot, (isActive(0) || isComplete(0)) && styles.progressDotActive]}>
            {isActive(0) && <Animated.View style={[styles.progressDotRing, progressRingStyle]} />}
            <Clock color={isActive(0) || isComplete(0) ? "white" : palette.slate} size={12} strokeWidth={3} />
          </View>
          <Text style={[styles.progressLabel, (isActive(0) || isComplete(0)) && styles.progressLabelActive]}>Confirmed</Text>
        </View>

        <View style={styles.progressStep}>
          <View style={[styles.progressDot, (isActive(1) || isComplete(1)) && styles.progressDotActive]}>
            {isActive(1) && <Animated.View style={[styles.progressDotRing, progressRingStyle]} />}
            <MapPin color={isActive(1) || isComplete(1) ? "white" : palette.slate} size={12} strokeWidth={2.4} />
          </View>
          <Text style={[styles.progressLabel, (isActive(1) || isComplete(1)) && styles.progressLabelActive]}>Picked up</Text>
        </View>

        <View style={styles.progressStep}>
          <View style={[styles.progressDot, (isActive(2) || isComplete(2)) && styles.progressDotActive]}>
            {isActive(2) && <Animated.View style={[styles.progressDotRing, progressRingStyle]} />}
            <ArrowRight color={isActive(2) || isComplete(2) ? "white" : palette.slate} size={12} strokeWidth={2.4} />
          </View>
          <Text style={[styles.progressLabel, (isActive(2) || isComplete(2)) && styles.progressLabelActive]}>In transit</Text>
        </View>

        <View style={styles.progressStep}>
          <View style={[styles.progressDot, (isActive(3) || isComplete(3)) && styles.progressDotActive]}>
            {isActive(3) && <Animated.View style={[styles.progressDotRing, progressRingStyle]} />}
            <Shield color={isActive(3) || isComplete(3) ? "white" : palette.slate} size={12} strokeWidth={2.4} />
          </View>
          <Text style={[styles.progressLabel, (isActive(3) || isComplete(3)) && styles.progressLabelActive]}>Delivered</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  progressCard: {
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: 16,
    paddingHorizontal: 14,
    marginBottom: spacing[3],
    ...shadows.card,
  },
  cardTitle: {
    ...typography.smallStrong,
    color: palette.midnight,
    marginBottom: 10,
  },
  progressSteps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  progressLine: {
    position: 'absolute',
    top: 14,
    left: '12%',
    right: '12%',
    height: 2,
    backgroundColor: palette.mist,
    zIndex: 0,
  },
  progressLineFill: {
    height: '100%',
    backgroundColor: palette.forest,
    width: '6%',
  },
  progressStep: {
    flex: 1,
    alignItems: 'center',
    zIndex: 1,
  },
  progressDot: {
    width: 28,
    height: 28,
    backgroundColor: palette.white,
    borderWidth: 2,
    borderColor: palette.mist,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  progressDotActive: {
    backgroundColor: palette.midnight,
    borderColor: palette.midnight,
  },
  progressDotRing: {
    position: 'absolute',
    top: -5,
    left: -5,
    right: -5,
    bottom: -5,
    borderWidth: 2,
    borderColor: palette.midnight,
    borderRadius: 18,
  },
  progressLabel: {
    fontSize: 10,
    color: palette.slate,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  progressLabelActive: {
    color: palette.midnight,
    fontWeight: '700',
  },
});

import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { spacing, radii } from '@/theme';

interface ConfirmSosOverlayProps {
  theme: any;
  overlayHoldProgress: number;
  handleOverlayPressIn: () => void;
  handleOverlayPressOut: () => void;
  setShowTriggerOverlay: (show: boolean) => void;
  triggerToast: (msg: string) => void;
}

const RING_CIRCUMFERENCE = 339.3;

export function ConfirmSosOverlay({
  theme,
  overlayHoldProgress,
  handleOverlayPressIn,
  handleOverlayPressOut,
  setShowTriggerOverlay,
  triggerToast,
}: ConfirmSosOverlayProps) {
  return (
    <View style={[styles.overlayContainer, { backgroundColor: theme.colors.backdrop }]}>
      <View style={[styles.overlayCard, { backgroundColor: theme.colors.surface }]}>
        <Text variant="h2" color="text" style={styles.overlayTitle}>
          Trigger SOS?
        </Text>
        <Text variant="body" color="textSecondary" style={styles.overlaySub}>
          This shares your live location with the Turtu safety team and your fleet manager, and opens emergency call options.
        </Text>

        {/* Circular Hold Touch Target with Progress Ring */}
        <View style={styles.overlayHoldBtnWrap}>
          <TouchableOpacity
            testID="sos-overlay-btn"
            activeOpacity={1}
            onPressIn={handleOverlayPressIn}
            onPressOut={handleOverlayPressOut}
            style={[styles.overlayHoldBtn, { backgroundColor: theme.colors.danger }]}
          >
            <Svg style={styles.overlayHoldRing} viewBox="0 0 120 120">
              {/* Background Circle */}
              <Circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={theme.colors.overlayTrack}
                strokeWidth="4"
              />
              {/* Animated Filled Progress Circle */}
              <Circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={theme.colors.textOnDark}
                strokeWidth="5"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE * (1 - overlayHoldProgress / 100)}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </Svg>
            <Text variant="bodyStrong" color="textOnDark" style={styles.overlayHoldText}>
              {overlayHoldProgress >= 100 ? 'SENT' : 'HOLD'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Cancel shortcut link */}
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => {
            handleOverlayPressOut();
            setShowTriggerOverlay(false);
            triggerToast('SOS cancelled');
          }}
          activeOpacity={0.7}
        >
          <Text variant="bodyStrong" color="textSecondary" style={styles.cancelBtnText}>
            Cancel
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing[6],
    zIndex: 1000,
  },
  overlayCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: radii.sheet,
    padding: spacing[5],
    alignItems: 'center',
    shadowOffset: { width: 0, height: spacing[2] },
    shadowOpacity: 0.25,
    shadowRadius: spacing[5],
    elevation: 10,
  },
  overlayTitle: {
    textAlign: 'center',
    marginBottom: spacing[2],
  },
  overlaySub: {
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: spacing[5],
  },
  overlayHoldBtnWrap: {
    marginVertical: spacing[2],
  },
  overlayHoldBtn: {
    width: 120,
    height: 120,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  overlayHoldRing: {
    position: 'absolute',
    width: 120,
    height: 120,
  },
  overlayHoldText: {
  },
  cancelBtn: {
    marginTop: spacing[4],
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[5],
  },
  cancelBtnText: {
  },
});

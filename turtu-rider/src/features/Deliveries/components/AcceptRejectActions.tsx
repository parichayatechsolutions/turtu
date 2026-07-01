import React from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { palette } from '@/theme';

interface AcceptRejectActionsProps {
  onReject: () => void;
  onAccept: () => void;
  isProcessing: boolean;
  acceptFillAnim: Animated.Value;
  grossEarnings: number;
}

export function AcceptRejectActions({
  onReject,
  onAccept,
  isProcessing,
  acceptFillAnim,
  grossEarnings,
}: AcceptRejectActionsProps) {
  return (
    <View style={styles.actionZone}>
      <Text variant="caption" style={styles.acceptHint}>
        Swipe-fast riders earn more — accept to start
      </Text>
      <View style={styles.btnRow}>
        {/* Manual Rejection Button */}
        <TouchableOpacity style={styles.rejectBtn} onPress={onReject} disabled={isProcessing}>
          <Text variant="bodyStrong" style={styles.rejectBtnText}>
            Reject
          </Text>
        </TouchableOpacity>

        {/* Click-to-Accept Button */}
        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={onAccept}
          disabled={isProcessing}
          activeOpacity={0.9}
        >
          {/* Animated Background Fill */}
          <Animated.View
            style={[
              styles.acceptFill,
              {
                width: acceptFillAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
          <Text variant="bodyStrong" style={styles.acceptBtnText}>
            Accept · ₹{grossEarnings}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionZone: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  acceptHint: {
    color: palette.slate,
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 11,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rejectBtn: {
    width: 90,
    height: 54,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: palette.mist,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectBtnText: {
    color: palette.slate,
  },
  acceptBtn: {
    flex: 1,
    height: 54,
    borderRadius: 14,
    backgroundColor: palette.forest,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  acceptBtnText: {
    color: palette.white,
    fontSize: 16,
    zIndex: 2,
  },
  acceptFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: palette.whiteOverlayMedium,
    zIndex: 1,
  },
});

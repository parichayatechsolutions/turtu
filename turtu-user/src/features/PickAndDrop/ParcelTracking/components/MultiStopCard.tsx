import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Check } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, withSequence } from 'react-native-reanimated';
import { useAppSelector } from '@/store/hooks';
import { selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectCurrentDropIndex, selectTrackingStatus } from '@/features/PickAndDrop/ParcelTracking/store/selectors';

export function MultiStopCard() {
  const pulseAnim = useSharedValue(0.3);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 900, easing: Easing.out(Easing.ease) }),
        withTiming(0.3, { duration: 900, easing: Easing.in(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const animatedRingStyle = useAnimatedStyle(() => {
    return {
      opacity: pulseAnim.value,
      transform: [{ scale: 1 + (1 - pulseAnim.value) * 0.3 }], // Slight expansion as it fades
    };
  });

  const drops = useAppSelector(selectDrops);
  const currentDropIndex = useAppSelector(selectCurrentDropIndex);
  const status = useAppSelector(selectTrackingStatus);

  let currentStage = -1;
  if (status === 'assigned' || status === 'picked_up' || status === 'failed_pickup') {
    currentStage = -1;
  } else if (status === 'delivered') {
    currentStage = currentDropIndex + 1;
  } else {
    currentStage = currentDropIndex;
  }

  // How many delivered
  const deliveredCount = Math.max(0, currentStage);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Stops & OTPs</Text>
        <View style={styles.progressBadge}>
          <Text style={styles.progressText}>{deliveredCount} OF {drops.length} DELIVERED</Text>
        </View>
      </View>

      <View style={styles.list}>
        {drops.map((drop, index) => {
          const otp = drop.otp || '0000';
          const dropNum = index + 1;
          const name = drop.name || `Drop ${dropNum}`;
          const place = drop.placeRaw?.split(',')[0] || 'Destination';

          let pinStyle: any = styles.pinPending;
          let pinContent = <Text style={styles.pinTextPending}>{dropNum}</Text>;
          let statusText = 'Pending';
          let statusStyle: any = styles.statusPending;
          let otpStyle: any = styles.otpPending;

          if (index < currentStage) {
            pinStyle = styles.pinDone;
            pinContent = <Check color={palette.white} size={14} strokeWidth={3} />;
            statusText = '✓ Delivered';
            statusStyle = styles.statusDone;
            otpStyle = styles.otpDone;
          } else if (index === currentStage) {
            pinStyle = styles.pinActive;
            pinContent = <Text style={styles.pinTextActive}>{dropNum}</Text>;
            statusText = status === 'otp_entry' ? '🔑 Enter OTP' : '⚡ In transit';
            statusStyle = styles.statusActive;
            otpStyle = styles.otpActive;
          }

          return (
            <View key={`drop-${index}`} style={styles.row}>
              <View style={styles.pinContainer}>
                {index === currentStage && (
                  <Animated.View style={[styles.activeRing, animatedRingStyle]} />
                )}
                <View style={[styles.pin, pinStyle]}>
                  {pinContent}
                </View>
              </View>

              <View style={styles.content}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.place}>{place}</Text>
                <Text style={[styles.status, statusStyle]}>{statusText}</Text>
              </View>

              <View style={[styles.otpBox, otpStyle]}>
                <Text style={[styles.otpText, index < currentStage && { color: palette.pine }]}>{otp}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    backgroundColor: palette.white,
    borderRadius: radii.lg,
    padding: spacing[4],
    ...shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing[3],
  },
  title: {
    ...typography.bodyStrong,
    color: palette.midnight,
  },
  progressBadge: {
    backgroundColor: palette.frost,
    paddingVertical: pickAndDropSize.pillPaddingV,
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    borderRadius: radii.pill,
  },
  progressText: {
    ...typography.captionStrong,
    color: palette.pine,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  list: {
    gap: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[3],
    paddingVertical: spacing.md,
    borderBottomWidth: pickAndDropSize.borderWidthThin,
    borderStyle: 'dashed',
    borderBottomColor: palette.mist,
  },
  pinContainer: {
    position: 'relative',
    width: pickAndDropSize.iconMd,
    height: pickAndDropSize.iconMd,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pin: {
    width: pickAndDropSize.iconMd,
    height: pickAndDropSize.iconMd,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  pinPending: {
    backgroundColor: palette.mist,
  },
  pinDone: {
    backgroundColor: palette.forest,
  },
  pinActive: {
    backgroundColor: palette.midnight,
  },
  pinTextPending: {
    ...typography.smallStrong,
    color: palette.slate,
  },
  pinTextActive: {
    ...typography.smallStrong,
    color: palette.white,
  },
  activeRing: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: radii.pill,
    borderWidth: pickAndDropSize.borderWidthBadge,
    borderColor: palette.midnight,
    zIndex: 1,
  },
  content: {
    flex: 1,
  },
  name: {
    ...typography.smallStrong,
    color: palette.midnight,
  },
  place: {
    ...typography.caption,
    color: palette.slate,
    marginTop: 1,
  },
  status: {
    ...typography.captionStrong,
    fontSize: 10,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  statusPending: {
    color: palette.slate,
  },
  statusDone: {
    color: palette.forest,
  },
  statusActive: {
    color: palette.midnight,
  },
  otpBox: {
    backgroundColor: palette.paper,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderColor: palette.mist,
    borderRadius: radii.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  otpPending: {
    opacity: 0.45,
  },
  otpActive: {
    opacity: 1,
  },
  otpDone: {
    backgroundColor: palette.frost,
    borderColor: palette.sage,
  },
  otpText: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 13,
    color: palette.midnight,
    letterSpacing: 1.5,
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Check, Zap } from 'lucide-react-native';
import type { TrackingStatus } from '@/features/PickAndDrop/types';

interface HeroEtaProps {
  status: TrackingStatus;
  ringStyle?: any; // Reanimated style
  etaValue: string; // e.g. "Arriving in 12-15 min"
  etaSub: string;   // e.g. "On the way to Manyata Tech Park"
}

export function HeroEta({ status, ringStyle, etaValue, etaSub }: HeroEtaProps) {
  const isWarn = status === 'waiting';
  const isDanger = status === 'failed_pickup';
  const isDelivered = status === 'delivered';

  // Determine colors based on status
  let gradientColors: readonly [string, string] = [palette.forest, palette.deepForest];
  if (isWarn) gradientColors = [palette.gold, palette.darkGold];
  if (isDanger) gradientColors = [palette.danger, palette.darkRed];

  // Render the large Delivered check if delivered
  if (isDelivered) {
    return (
      <View style={styles.deliveredWrap}>
        <LinearGradient colors={gradientColors} style={StyleSheet.absoluteFillObject} />
        <View style={styles.deliveredContent}>
          <View style={styles.deliveredCheck}>
            <Check color={palette.midnight} size={32} strokeWidth={3} />
          </View>
          <Text style={styles.deliveredTitle}>Booking complete</Text>
          <Text style={styles.deliveredSub}>Package safely delivered</Text>
        </View>
      </View>
    );
  }

  // Label text based on status
  let labelText = 'PARTNER ETA';
  if (status === 'assigned') labelText = 'PARTNER EN ROUTE TO PICKUP';
  else if (status === 'picked_up') labelText = 'PICKED UP · HEADING TO DROP';
  else if (status === 'in_transit') labelText = 'OUT FOR DELIVERY';
  else if (status === 'otp_entry') labelText = 'AT DROP · OTP REQUIRED';
  else if (status === 'waiting') labelText = 'WAITING FOR RECEIVER';
  else if (status === 'failed_pickup') labelText = 'PICKUP FAILED';

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradientColors} style={StyleSheet.absoluteFillObject} />

      {/* Decorative blurred blobs */}
      {!isWarn && !isDanger && (
        <>
          <View style={[styles.blobTopRight, { backgroundColor: palette.sageAlpha40 }]} />
          <View style={[styles.blobBottomLeft, { backgroundColor: palette.amberAlpha25 }]} />
        </>
      )}

      <View style={styles.row}>
        <View style={styles.boltWrap}>
          {ringStyle && !isDanger && (
            <Animated.View style={[styles.boltRing, ringStyle, isWarn && { borderColor: palette.inkOverlayMid }]} />
          )}
          <View style={[
            styles.bolt,
            isWarn && { backgroundColor: palette.midnight },
            isDanger && { backgroundColor: palette.white }
          ]}>
            <Zap
              color={isWarn ? palette.amber : (isDanger ? palette.danger : palette.midnight)}
              fill={isWarn ? palette.amber : (isDanger ? palette.danger : palette.midnight)}
              size={30}
            />
          </View>
        </View>

        <View style={styles.textWrap}>
          <Text style={[styles.label, isWarn && { color: palette.inkOverlayMid }, isDanger && { color: palette.whiteOverlay85 }]}>
            {labelText}
          </Text>
          <Text style={[styles.value, isWarn && { color: palette.midnight }]} numberOfLines={1} adjustsFontSizeToFit>
            {etaValue}
          </Text>
          <Text style={[styles.sub, isWarn && { color: palette.inkOverlayMid }]} numberOfLines={1}>
            {etaSub}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing[6],
    paddingBottom: spacing[6],
    paddingHorizontal: spacing[5],
    position: 'relative',
    overflow: 'hidden',
  },
  blobTopRight: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    opacity: 0.8,
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    zIndex: 2,
  },
  boltWrap: {
    position: 'relative',
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bolt: {
    width: 60,
    height: 60,
    backgroundColor: palette.amber,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.cardMd,
    zIndex: 2,
  },
  boltRing: {
    position: 'absolute',
    inset: -5,
    borderWidth: 2,
    borderColor: palette.amberAlpha50,
    borderRadius: 20,
    zIndex: 1,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    ...typography.caption,
    color: palette.whiteOverlayHeavy,
    letterSpacing: 0.8,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.h2,
    color: palette.white,
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  sub: {
    ...typography.small,
    color: palette.whiteOverlay85,
    marginTop: spacing.xs,
  },
  deliveredWrap: {
    paddingTop: spacing[6],
    paddingBottom: spacing[6],
    paddingHorizontal: spacing[5],
    alignItems: 'center',
    position: 'relative',
  },
  deliveredContent: {
    alignItems: 'center',
    zIndex: 2,
  },
  deliveredCheck: {
    width: 64,
    height: 64,
    backgroundColor: palette.amber,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadows.amber,
  },
  deliveredTitle: {
    ...typography.h2,
    color: palette.white,
    letterSpacing: -0.5,
  },
  deliveredSub: {
    ...typography.small,
    color: palette.whiteOverlay85,
    marginTop: spacing.xs,
  },
});

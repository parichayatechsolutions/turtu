import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Image, Text } from 'react-native';
import { palette } from '@/theme/colors';
import { liveTrackingSize, radii, spacing, shadows } from '@/theme/spacing';
import { animation } from '@/theme/animations';
import type { TrackingPhase } from '@/features/live-tracking/types';

const MAP_H = liveTrackingSize.mapHeight;
const MAP_W = 390;

const POINTS = {
  START:  { x: 100, y: 82 },
  MIDDLE: { x: 220, y: 190 },
  END:    { x: 313, y: 294 },
};
const PATH_D = `M ${POINTS.START.x} ${POINTS.START.y} L ${POINTS.MIDDLE.x} ${POINTS.MIDDLE.y} L ${POINTS.END.x} ${POINTS.END.y}`;
const ROUTE_PATH_LEN = 301;

const COURIER_POSITIONS: Record<string, { top: number; left: number }> = {
  'picked-up':    { top: POINTS.START.y, left: POINTS.START.x },
  'on-way':       { top: POINTS.MIDDLE.y, left: POINTS.MIDDLE.x },
  'delivered':    { top: POINTS.END.y, left: POINTS.END.x },
  'not-received': { top: POINTS.END.y, left: POINTS.END.x },
  'delayed':      { top: POINTS.MIDDLE.y, left: POINTS.MIDDLE.x },
};

const ROUTE_PROGRESS: Record<string, number> = {
  confirmed: 0, preparing: 0, 'picked-up': 0,
  'on-way': 0.5364, delivered: 1, 'not-received': 1, delayed: 0.5364, cancelled: 0,
};

const AnimatedPath = Animated.createAnimatedComponent(Path);

type Props = { phase: TrackingPhase };

export function LiveMap({ phase }: Props) {
  const courierVisible = !['confirmed', 'preparing', 'cancelled'].includes(phase);
  const pos = COURIER_POSITIONS[phase];

  const courierTop  = useRef(new Animated.Value(pos ? pos.top : POINTS.START.y)).current;
  const courierLeft = useRef(new Animated.Value(pos ? pos.left : POINTS.START.x)).current;
  const completedOffset = useRef(new Animated.Value(ROUTE_PATH_LEN)).current;

  useEffect(() => {
    const targetOffset = ROUTE_PATH_LEN - ROUTE_PATH_LEN * (ROUTE_PROGRESS[phase] ?? 0);
    
    Animated.parallel([
      ...(pos ? [
        Animated.timing(courierTop,  { toValue: pos.top, duration: animation.liveTracking.courierMoveDuration, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
        Animated.timing(courierLeft, { toValue: pos.left, duration: animation.liveTracking.courierMoveDuration, easing: Easing.out(Easing.cubic), useNativeDriver: false })
      ] : []),
      Animated.timing(completedOffset, { toValue: targetOffset, duration: animation.liveTracking.courierMoveDuration, easing: Easing.out(Easing.cubic), useNativeDriver: false })
    ]).start();
  }, [phase]);

  const pulse = useRef(new Animated.Value(0.8)).current;
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.8, duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.8, duration: animation.liveTracking.pulseDuration, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  const courierHalf = liveTrackingSize.courierSize / 2;

  return (
    <View style={styles.mapWrap}>
      <View style={styles.mapBase}>
        <View style={styles.gridH1} />
        <View style={styles.gridH2} />
        <View style={styles.gridH3} />
        <View style={styles.gridV1} />
        <View style={styles.gridV2} />
        <View style={[styles.block, { top: spacing['6'],  left: spacing['10'],  width: spacing['20'], height: spacing['15'] }]} />
        <View style={[styles.block, { top: spacing['10'], right: spacing['6'],  width: spacing['23'], height: spacing['12'] }]} />
        <View style={[styles.block, { bottom: spacing['15'], left: spacing['6'],  width: spacing['23'], height: spacing['16'] }]} />
        <View style={[styles.block, { bottom: spacing['23'], right: spacing['12'], width: spacing['16'], height: spacing['12'] }]} />
        <View style={[styles.road, styles.roadH1]} />
        <View style={[styles.road, styles.roadH2]} />
        <View style={[styles.road, styles.roadH3]} />
        <View style={[styles.road, styles.roadV1]} />
        <View style={[styles.road, styles.roadV2]} />
      </View>

      <Svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={StyleSheet.absoluteFill} pointerEvents="none">
        <Path d={PATH_D} stroke={palette.midnight} strokeWidth={liveTrackingSize.routeStrokeWidth} strokeLinecap="round" fill="none" strokeDasharray="8 8" />
        <AnimatedPath d={PATH_D} stroke={palette.forest} strokeWidth={liveTrackingSize.routeCompletedStrokeWidth} strokeLinecap="round" fill="none" strokeDasharray={`${ROUTE_PATH_LEN}`} strokeDashoffset={completedOffset} />
      </Svg>

      <View style={[styles.pin, { top: POINTS.START.y, left: POINTS.START.x }]}>
        <Image source={require('@assets/images/pickup-pin.png')} style={[styles.pinImage, { transform: [{ translateX: -22 }, { translateY: -44 }] }]} />
        <View style={[styles.pinLabel, { position: 'absolute', top: -75, left: -40 }]}>
          <Text style={styles.pinLabelText}>Meghana</Text>
        </View>
      </View>

      <View style={[styles.pin, { top: POINTS.END.y, left: POINTS.END.x }]}>
        <Image source={require('@assets/images/drop-pin.png')} style={[styles.pinImage, { transform: [{ translateX: -22 }, { translateY: -44 }] }]} />
        <View style={[styles.pinLabel, { position: 'absolute', top: 5, left: -45 }]}>
          <Text style={styles.pinLabelText}>Your Home</Text>
        </View>
      </View>

      {courierVisible && (
        <Animated.View style={[styles.courier, { top: courierTop, left: courierLeft, transform: [{ translateX: -courierHalf }, { translateY: -courierHalf }] }]}>
          <Animated.View style={[styles.courierRing, { transform: [{ scale: pulse }] }]} />
          <Image source={require('@assets/images/rider-bike.png')} style={styles.courierImage} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mapWrap:  { height: liveTrackingSize.mapHeight, overflow: 'hidden', position: 'relative' },
  mapBase:  { ...StyleSheet.absoluteFillObject, backgroundColor: palette.mapBase },
  gridH1:   { position: 'absolute', top: '20%', left: 0, right: 0, height: spacing['3'], backgroundColor: palette.mapGridLine, transform: [{ rotate: '-3deg' }] },
  gridH2:   { position: 'absolute', top: '60%', left: 0, right: 0, height: spacing['2'] + 2, backgroundColor: palette.mapGridLine, transform: [{ rotate: '2deg' }] },
  gridH3:   { position: 'absolute', bottom: '12%', left: 0, right: 0, height: spacing['2'], backgroundColor: palette.mapGridLine, transform: [{ rotate: '-2deg' }] },
  gridV1:   { position: 'absolute', top: 0, bottom: 0, left: '25%', width: spacing['2'] + 2, backgroundColor: palette.mapGridLine, transform: [{ rotate: '3deg' }] },
  gridV2:   { position: 'absolute', top: 0, bottom: 0, right: '25%', width: spacing['3'], backgroundColor: palette.mapGridLine, transform: [{ rotate: '-3deg' }] },
  road:     { position: 'absolute', backgroundColor: palette.white },
  roadH1:   { top: '20%', left: '-10%', right: '-10%', height: spacing['3'], transform: [{ rotate: '-3deg' }] },
  roadH2:   { top: '60%', left: '-10%', right: '-10%', height: spacing['2'] + 2, transform: [{ rotate: '2deg' }] },
  roadH3:   { bottom: '12%', left: '-10%', right: '-10%', height: spacing['2'], transform: [{ rotate: '-2deg' }] },
  roadV1:   { top: 0, bottom: 0, left: '25%', width: spacing['2'] + 2, transform: [{ rotate: '3deg' }] },
  roadV2:   { top: 0, bottom: 0, right: '25%', width: spacing['3'], transform: [{ rotate: '-3deg' }] },
  block:    { position: 'absolute', backgroundColor: palette.mapBlockFill, borderRadius: radii.xs },
  pin:      { position: 'absolute', zIndex: 5 },
  pinImage: { position: 'absolute', width: 44, height: 44, resizeMode: 'contain' },
  pinLabel: { backgroundColor: palette.white, paddingHorizontal: spacing.sm, paddingVertical: liveTrackingSize.pinLabelPaddingV, borderRadius: radii.sm, ...shadows.card },
  pinLabelText: { fontFamily: 'DMSans_700Bold', fontSize: liveTrackingSize.pinLabelFontSize, color: palette.midnight, letterSpacing: liveTrackingSize.pinLabelLetterSpacing, textTransform: 'uppercase' },
  courier:     { position: 'absolute', width: liveTrackingSize.courierSize, height: liveTrackingSize.courierSize, zIndex: 6, alignItems: 'center', justifyContent: 'center' },
  courierRing: { ...StyleSheet.absoluteFillObject, backgroundColor: palette.mapCourierRing, borderRadius: liveTrackingSize.courierRingRadius },
  courierImage: { width: liveTrackingSize.courierSize * 0.8, height: liveTrackingSize.courierSize * 0.8, resizeMode: 'contain' },
});

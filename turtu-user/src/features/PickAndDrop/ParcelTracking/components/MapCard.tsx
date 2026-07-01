import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, Easing, useAnimatedProps, SharedValue } from 'react-native-reanimated';
import Svg, { Line, Path, Defs, Pattern, Rect } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Navigation } from 'lucide-react-native';
import type { TrackingStatus } from '@/features/PickAndDrop/types';
import { useAppSelector } from '@/store/hooks';
import { selectDrops, selectPickup } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectCurrentDropIndex } from '@/features/PickAndDrop/ParcelTracking/store/selectors';

const { width } = Dimensions.get('window');
const MAP_WIDTH = width - spacing[4] * 2;
const MAP_HEIGHT = 170;

const RIDER_START = { x: MAP_WIDTH * 0.15, y: MAP_HEIGHT * 0.10 };

// Bezier calculation for quadratic curves
function getQuadraticPoint(t: number, p0: number, p1: number, p2: number) {
  'worklet';
  const u = 1 - t;
  return Math.pow(u, 2) * p0 + 2 * u * t * p1 + Math.pow(t, 2) * p2;
}

function calculateQuadraticLength(p0: {x: number, y: number}, p1: {x: number, y: number}, p2: {x: number, y: number}) {
  let length = 0;
  let prevX = p0.x;
  let prevY = p0.y;
  for (let i = 1; i <= 20; i++) {
    const t = i / 20;
    const x = getQuadraticPoint(t, p0.x, p1.x, p2.x);
    const y = getQuadraticPoint(t, p0.y, p1.y, p2.y);
    const dx = x - prevX;
    const dy = y - prevY;
    length += Math.sqrt(dx * dx + dy * dy);
    prevX = x;
    prevY = y;
  }
  return length;
}

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface MapCardProps {
  status: TrackingStatus;
}

export function MapCard({ status }: MapCardProps) {
  const drops = useAppSelector(selectDrops);
  const pickup = useAppSelector(selectPickup);
  const currentDropIndex = useAppSelector(selectCurrentDropIndex);

  const segments = useMemo(() => {
    const numDrops = drops.length;
    const numPoints = numDrops + 1;
    
    const pts = [];
    for (let i = 0; i < numPoints; i++) {
      const x = MAP_WIDTH * (0.15 + (0.7 * (i / Math.max(1, numPoints - 1))));
      const y = MAP_HEIGHT * 0.55;
      pts.push({ x, y });
    }

    const segs = [];
    for (let i = 0; i < numDrops; i++) {
      const p0 = pts[i];
      const p2 = pts[i + 1];
      const p1 = {
        x: (p0.x + p2.x) / 2,
        y: ((p0.y + p2.y) / 2) + (i % 2 === 0 ? -40 : 40)
      };
      
      const length = calculateQuadraticLength(p0, p1, p2);
      segs.push({ p0, p1, p2, length });
    }
    return { points: pts, segments: segs };
  }, [drops.length]);

  const partnerOpacity = useSharedValue(0);
  
  const pickupProgress = useSharedValue(0);
  const dropProgress = useSharedValue(0);

  const [distanceText, setDistanceText] = useState('');

  useEffect(() => {
    if (status === 'assigned') {
      partnerOpacity.value = withTiming(1, { duration: 300 });
      setDistanceText('Partner assigned');
      pickupProgress.value = 0;
      dropProgress.value = 0;

      pickupProgress.value = withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) });

    } else if (status === 'picked_up' || status === 'failed_pickup') {
      partnerOpacity.value = 1;
      setDistanceText('At pickup point');
      pickupProgress.value = 1;
      dropProgress.value = 0;

    } else if (status === 'in_transit') {
      partnerOpacity.value = 1;
      pickupProgress.value = 1;
      
      dropProgress.value = 0;
      setDistanceText(`Heading to Drop ${currentDropIndex + 1}`);
      dropProgress.value = withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.ease) });

    } else if (status === 'otp_entry' || status === 'waiting') {
      partnerOpacity.value = 1;
      setDistanceText(`At Drop ${currentDropIndex + 1}`);
      pickupProgress.value = 1;
      dropProgress.value = 1;

    } else if (status === 'delivered') {
      // If we are fully delivered on the last drop
      if (currentDropIndex === drops.length - 1) {
        partnerOpacity.value = withTiming(0, { duration: 500 });
      } else {
        partnerOpacity.value = 1;
        pickupProgress.value = 1;
        dropProgress.value = 1; // End of this specific segment
      }
    }
  }, [status, currentDropIndex]);

  const animatedPartnerStyle = useAnimatedStyle(() => {
    // If we haven't reached pickup yet or status is assigned
    if (pickupProgress.value < 1 && status === 'assigned') {
      return {
        left: RIDER_START.x,
        top: RIDER_START.y + (segments.points[0].y - RIDER_START.y) * pickupProgress.value,
        opacity: partnerOpacity.value,
      };
    }
    
    // Animate along the current segment
    const segment = segments.segments[currentDropIndex];
    if (!segment) {
      return { opacity: 0 };
    }

    const t = dropProgress.value;
    return {
      left: getQuadraticPoint(t, segment.p0.x, segment.p1.x, segment.p2.x),
      top: getQuadraticPoint(t, segment.p0.y, segment.p1.y, segment.p2.y),
      opacity: partnerOpacity.value,
    };
  });

  const pickupLineProps = useAnimatedProps(() => {
    const totalLength = segments.points[0].y - RIDER_START.y;
    return {
      strokeDashoffset: totalLength - (totalLength * pickupProgress.value),
    };
  });

  // We need to render the filled paths for ALL segments that are completed,
  // and partially filled for the CURRENT segment, and empty for FUTURE segments.
  const isDelivered = status === 'delivered' && currentDropIndex === drops.length - 1;

  return (
    <View style={[styles.container, isDelivered ? styles.disabledContainer : undefined]}>
      <LinearGradient colors={[palette.mapBase, palette.frost]} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={StyleSheet.absoluteFillObject} />
      
      <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <Pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <Path d="M 30 0 L 0 0 0 30" fill="none" stroke={palette.forestAlpha15} strokeWidth="1"/>
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#grid)" />

          {/* Pickup Line Behind */}
          <Line x1={RIDER_START.x} y1={RIDER_START.y} x2={segments.points[0].x} y2={segments.points[0].y} stroke={palette.forestAlpha30} strokeWidth={3} strokeDasharray="6 6" strokeLinecap="round" />
          
          <AnimatedPath 
            d={`M${RIDER_START.x},${RIDER_START.y} L${segments.points[0].x},${segments.points[0].y}`} 
            stroke={palette.midnight} 
            strokeWidth={3} 
            strokeLinecap="round" 
            strokeDasharray={segments.points[0].y - RIDER_START.y} 
            animatedProps={pickupLineProps} 
          />

          {/* Render all segment backgrounds */}
          {segments.segments.map((seg, i) => (
            <Path 
              key={`bg-${i}`}
              d={`M${seg.p0.x},${seg.p0.y} Q${seg.p1.x},${seg.p1.y} ${seg.p2.x},${seg.p2.y}`} 
              stroke={palette.forestAlpha40} 
              strokeWidth={3} 
              strokeDasharray="6 6" 
              strokeLinecap="round" 
              fill="none" 
            />
          ))}
          
          {/* Render active paths */}
          {segments.segments.map((seg, i) => {
            // Determine if this segment is fully drawn, partially drawn, or not drawn
            let segProgress = 0;
            if (i < currentDropIndex) segProgress = 1; // Past segments fully drawn
            else if (i === currentDropIndex) {
              // We must use useAnimatedProps for the current animating one!
              // But we can't map hooks in a loop conditionally. 
              // Instead, we will extract this to a sub-component, OR use the shared value directly if we can.
            }
            // For simplicity, we just render static completed lines here, and one animated line below
            if (i < currentDropIndex) {
              return (
                <Path 
                  key={`fill-${i}`}
                  d={`M${seg.p0.x},${seg.p0.y} Q${seg.p1.x},${seg.p1.y} ${seg.p2.x},${seg.p2.y}`} 
                  stroke={palette.forest} 
                  strokeWidth={3} 
                  strokeLinecap="round" 
                  fill="none" 
                />
              );
            }
            return null;
          })}

          {/* Render the Currently Animating Segment */}
          {segments.segments[currentDropIndex] && (
            <CurrentSegmentPath segment={segments.segments[currentDropIndex]} dropProgress={dropProgress} />
          )}

        </Svg>
      </View>

      {/* Static Pins */}
      {segments.points.map((pt, i) => {
        const isPickup = i === 0;
        const placeName = isPickup 
          ? (pickup?.placeRaw?.split(',')[0] || 'Pickup') 
          : (drops[i-1]?.placeRaw?.split(',')[0] || `Drop ${i}`);

        return (
          <View key={`pin-${i}`} style={[styles.pin, { left: pt.x, top: pt.y }]}>
            <Image 
              source={isPickup ? require('@assets/images/pickup-pin.png') : require('@assets/images/drop-pin.png')} 
              style={styles.pinImage} 
              resizeMode="contain" 
            />
            <View style={styles.pinLabelWrap}>
              <Text style={styles.pinLabel as any} numberOfLines={1}>{placeName}</Text>
            </View>
          </View>
        );
      })}

      {/* Animated Partner */}
      <Animated.View style={[styles.partnerWrap, animatedPartnerStyle]}>
        <View style={styles.partnerBubble}>
          <Text style={styles.partnerBubbleText as any}>Vinay R.</Text>
        </View>
        <View style={styles.partnerIconWrap}>
          <Image source={require('@assets/images/rider-bike.png')} style={styles.riderImage} resizeMode="contain" />
        </View>
      </Animated.View>

      {/* Distance Overlay */}
      {!isDelivered && (
        <View style={styles.distanceBadge}>
          <Navigation color={palette.forest} size={12} fill={palette.forest} style={{ transform: [{ rotate: '45deg' }] }} />
          <Text style={styles.distanceText as any}>{distanceText}</Text>
        </View>
      )}

      {/* Delivered Overlay */}
      {isDelivered && (
        <View style={styles.deliveredOverlay}>
          <Text style={styles.deliveredText as any}>Map tracking ended</Text>
        </View>
      )}
    </View>
  );
}

// Subcomponent to handle the animated prop for the active segment
function CurrentSegmentPath({ segment, dropProgress }: { segment: any, dropProgress: SharedValue<number> }) {
  const animatedProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: segment.length - (segment.length * dropProgress.value),
    };
  });

  return (
    <AnimatedPath 
      d={`M${segment.p0.x},${segment.p0.y} Q${segment.p1.x},${segment.p1.y} ${segment.p2.x},${segment.p2.y}`} 
      stroke={palette.forest} 
      strokeWidth={3} 
      strokeLinecap="round" 
      fill="none"
      strokeDasharray={segment.length} 
      animatedProps={animatedProps} 
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: palette.mapBase,
    height: 180,
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    borderRadius: radii.cardLg,
    overflow: 'hidden',
    ...shadows.card,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderColor: 'rgba(0,141,103,0.1)',
  },
  disabledContainer: {
    opacity: 0.6,
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -12 }, { translateY: -24 }],
    zIndex: 10,
  },
  pinImage: {
    width: 24,
    height: 24,
  },
  pinLabelWrap: {
    backgroundColor: palette.white,
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    paddingVertical: pickAndDropSize.pillPaddingV,
    borderRadius: radii.sm,
    marginTop: 2,
    ...shadows.card,
    maxWidth: 60,
  },
  pinLabel: {
    ...typography.captionStrong,
    fontSize: 9,
    color: palette.midnight,
  } as any,
  partnerWrap: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -20 }, { translateY: -20 }],
    zIndex: 20,
  },
  partnerIconWrap: {
    width: spacing['10'],
    height: spacing['10'],
    backgroundColor: palette.white,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.cardMd,
    borderWidth: pickAndDropSize.borderWidthBadge,
    borderColor: palette.midnight,
  },
  riderImage: {
    width: 24,
    height: 24,
  },
  partnerBubble: {
    backgroundColor: palette.midnight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radii.pill,
    marginBottom: spacing.xs,
  },
  partnerBubbleText: {
    ...typography.captionStrong,
    color: palette.white,
    fontSize: 9,
  } as any,
  distanceBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: palette.white,
    paddingHorizontal: pickAndDropSize.chipPaddingH,
    paddingVertical: pickAndDropSize.chipPaddingV,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapSm,
    ...shadows.card,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderColor: palette.forestAlpha15,
  },
  distanceText: {
    ...typography.smallStrong,
    color: palette.forest,
  } as any,
  deliveredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  deliveredText: {
    ...typography.labelStrong,
    color: palette.pine,
    backgroundColor: palette.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    ...shadows.card,
  } as any,
});

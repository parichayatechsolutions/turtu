import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Defs, Pattern, Rect, G, Image as SvgImage } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing, SharedValue, useAnimatedReaction, runOnJS } from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { useAppSelector } from '@/store/hooks';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedG = Animated.createAnimatedComponent(G);

// 5 Cubic Bezier templates ending at Home (178, 95)
const ROUTE_TEMPLATES = [
  // Top-Left
  {
    p0: { x: 50, y: 45 },
    p1: { x: 120, y: 25 },
    p2: { x: 110, y: 115 },
    p3: { x: 178, y: 95 },
    d: 'M 50 45 C 120 25, 110 115, 178 95',
    color: '#B85450',
    length: 145
  },
  // Bottom-Right
  {
    p0: { x: 290, y: 145 },
    p1: { x: 230, y: 165 },
    p2: { x: 240, y: 75 },
    p3: { x: 178, y: 95 },
    d: 'M 290 145 C 230 165, 240 75, 178 95',
    color: '#DE980D',
    length: 125
  },
  // Bottom-Left
  {
    p0: { x: 100, y: 155 },
    p1: { x: 80, y: 115 },
    p2: { x: 160, y: 125 },
    p3: { x: 178, y: 95 },
    d: 'M 100 155 C 80 115, 160 125, 178 95',
    color: '#6E5BC5',
    length: 108
  },
  // Top-Right
  {
    p0: { x: 300, y: 45 },
    p1: { x: 240, y: 25 },
    p2: { x: 220, y: 115 },
    p3: { x: 178, y: 95 },
    d: 'M 300 45 C 240 25, 220 115, 178 95',
    color: '#008D67',
    length: 138
  },
  // Top-Center
  {
    p0: { x: 170, y: 25 },
    p1: { x: 130, y: 45 },
    p2: { x: 220, y: 65 },
    p3: { x: 178, y: 95 },
    d: 'M 170 25 C 130 45, 220 65, 178 95',
    color: '#33617E',
    length: 80
  }
];

// Helper to get point on Cubic Bezier curve
function getCubicBezierPoint(
  t: number, 
  p0: {x: number, y: number}, 
  p1: {x: number, y: number}, 
  p2: {x: number, y: number}, 
  p3: {x: number, y: number}
) {
  'worklet';
  const mt = 1 - t;
  const mt2 = mt * mt;
  const mt3 = mt2 * mt;
  const t2 = t * t;
  const t3 = t2 * t;

  const x = mt3 * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t3 * p3.x;
  const y = mt3 * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t3 * p3.y;
  return { x, y };
}

// Approximate max path length for Cubic curves to use with strokeDashoffset
const PATH_LENGTH = 300;

interface LiveTrackingMapProps {
  onExpandToggle: () => void;
  isExpanded: boolean;
  liveCount: number;
  onProgressUpdate: (storeId: string, progress: number) => void;
  scale: SharedValue<number>;
  translateX: SharedValue<number>;
  translateY: SharedValue<number>;
}

export function LiveTrackingMap({ 
  onExpandToggle, 
  isExpanded, 
  liveCount, 
  onProgressUpdate,
  scale,
  translateX,
  translateY
}: LiveTrackingMapProps) {
  const theme = useTheme();
  const trackingStores = useAppSelector(state => state.localStoreTracking.stores);

  // Dynamically map active stores in the order to our templates
  const routes = useMemo(() => {
    return trackingStores.map((store, index) => {
      const template = ROUTE_TEMPLATES[index % ROUTE_TEMPLATES.length];
      
      // Dynamic duration based on index: 10s, 15s, 20s, 25s, ...
      const duration = 10000 + index * 5000;
      
      return {
        id: store.storeId,
        name: store.name,
        p0: template.p0,
        p1: template.p1,
        p2: template.p2,
        p3: template.p3,
        color: template.color,
        d: template.d,
        length: template.length,
        duration
      };
    });
  }, [trackingStores]);

  // Map scaling and translations
  const mapGroupProps = useAnimatedProps(() => {
    return {
      transform: [
        { translateX: 179 + translateX.value },
        { translateY: 90 + translateY.value },
        { scale: scale.value },
        { translateX: -179 },
        { translateY: -90 }
      ]
    };
  });

  // Home Pin remains at constant size on screen (using nested transforms to prevent ordering drift)
  const homeTranslateProps = useAnimatedProps(() => {
    return {
      transform: [
        { translateX: 178 },
        { translateY: 80 }
      ]
    };
  });

  const inverseScaleProps = useAnimatedProps(() => {
    return {
      transform: [
        { scale: 1 / scale.value }
      ]
    };
  });

  return (
    <View style={styles.container}>
      <Svg viewBox="0 0 358 180" style={[StyleSheet.absoluteFill, { overflow: 'visible', backgroundColor: '#E8F0F2' }]} preserveAspectRatio="xMidYMid meet">
        <Defs>
          <Pattern id="gridP" width="20" height="20" patternUnits="userSpaceOnUse">
            <Path d="M 20 0 L 0 0 0 20" fill="none" stroke={theme.colors.border} strokeWidth="0.5" />
          </Pattern>
        </Defs>
        
        {/* Everything inside this group zooms and pans */}
        <AnimatedG animatedProps={mapGroupProps as any}>
          {/* Background grid - extends infinitely to fill empty space when panning or zooming out */}
          <Rect x="-1000" y="-1000" width="2358" height="2180" fill="url(#gridP)" />

          {/* Static Background Roads - extend infinitely to fill background */}
          <Path d="M -1000 90 Q 100 70, 178 90 T 2358 90" stroke="white" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.9" />
          <Path d="M -1000 90 Q 100 70, 178 90 T 2358 90" stroke={theme.colors.border} strokeWidth="13" fill="none" strokeLinecap="round" opacity="0.6" />
          <Path d="M 178 -1000 Q 200 90, 178 2180" stroke="white" strokeWidth="11" fill="none" strokeLinecap="round" opacity="0.9" />
          <Path d="M 178 -1000 Q 200 90, 178 2180" stroke={theme.colors.border} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.5" />

          {/* Draw Routes (Dotted lines & Pickup Pins) */}
          {routes.map((route) => (
            <RoutePath key={`route-path-${route.id}`} route={route} scale={scale} />
          ))}

          {/* Home Pin (nested to prevent transform ordering drift) */}
          <AnimatedG animatedProps={homeTranslateProps as any}>
            <AnimatedG animatedProps={inverseScaleProps as any}>
              <SvgImage 
                href={require('@assets/images/drop-pin.png')} 
                x="-16" 
                y="-16" 
                width="32" 
                height="32" 
              />
            </AnimatedG>
          </AnimatedG>

          {/* Animated Riders */}
          {routes.map((route) => (
            <RiderIcon 
              key={`rider-${route.id}`} 
              route={route} 
              scale={scale} 
              onProgressUpdate={onProgressUpdate} 
            />
          ))}
        </AnimatedG>
      </Svg>
    </View>
  );
}

function RoutePath({ route, scale }: { route: any; scale: SharedValue<number> }) {
  const translateProps = useAnimatedProps(() => {
    return {
      transform: [
        { translateX: route.p0.x },
        { translateY: route.p0.y }
      ]
    };
  });

  const scaleProps = useAnimatedProps(() => {
    return {
      transform: [
        { scale: 1 / scale.value }
      ]
    };
  });

  const pathProps = useAnimatedProps(() => {
    const s = scale.value;
    return {
      strokeWidth: 3 / s,
      strokeDasharray: `${4 / s} ${4 / s}`
    };
  });

  return (
    <G>
      {/* Guidance route path line (Dotted) */}
      <AnimatedPath 
        d={route.d} 
        stroke={route.color} 
        fill="none" 
        animatedProps={pathProps}
        opacity="0.4"
      />
      {/* Pickup pin (nested to prevent drift) */}
      <AnimatedG animatedProps={translateProps as any}>
        <AnimatedG animatedProps={scaleProps as any}>
          <SvgImage 
            href={require('@assets/images/pickup-pin.png')} 
            x="-12" 
            y="-12" 
            width="24" 
            height="24" 
          />
        </AnimatedG>
      </AnimatedG>
    </G>
  );
}

function RiderIcon({ 
  route, 
  scale, 
  onProgressUpdate 
}: { 
  route: any; 
  scale: SharedValue<number>; 
  onProgressUpdate: (storeId: string, p: number) => void;
}) {
  const progress = useSharedValue(0);
  const lastDispatched = useSharedValue(-1);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, { 
      duration: route.duration, 
      easing: Easing.linear 
    });
  }, [route.duration]);

  useAnimatedReaction(
    () => progress.value,
    (current) => {
      if (current - lastDispatched.value > 0.05 || (current === 1 && lastDispatched.value !== 1)) {
        lastDispatched.value = current;
        runOnJS(onProgressUpdate)(route.id, current);
      }
    }
  );

  const pathProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: Math.max(0, route.length - (progress.value * route.length)),
      strokeWidth: 3.5 / scale.value
    };
  });

  const translateProps = useAnimatedProps(() => {
    const p = getCubicBezierPoint(progress.value, route.p0, route.p1, route.p2, route.p3);
    return {
      transform: [
        { translateX: p.x },
        { translateY: p.y }
      ]
    };
  });

  const scaleProps = useAnimatedProps(() => {
    return {
      transform: [
        { scale: 1 / scale.value }
      ]
    };
  });

  return (
    <G>
      {/* Solid path drawn behind rider */}
      <AnimatedPath 
        d={route.d} 
        stroke={route.color} 
        fill="none" 
        strokeDasharray={route.length} 
        animatedProps={pathProps}
      />
      
      {/* Rider Icon (nested to prevent transform ordering drift) */}
      <AnimatedG animatedProps={translateProps as any}>
        <AnimatedG animatedProps={scaleProps as any}>
          <SvgImage 
            href={require('@assets/images/rider-bike.png')} 
            x="-16" 
            y="-16" 
            width="32" 
            height="32" 
          />
        </AnimatedG>
      </AnimatedG>
    </G>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8F0F2',
  }
});

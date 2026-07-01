import { useEffect } from 'react';
import { View, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedProps,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Path, Defs, Pattern, Rect, LinearGradient, Stop, RadialGradient } from 'react-native-svg';
import type { PathProps } from 'react-native-svg';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const ROAD_HEIGHT_WIDE = 14;
const ROAD_HEIGHT_NARROW = 10;
const PICKUP_PIN = { top: 60, left: 40 };
const DROP_PIN = { bottom: 50, right: 30 };
const LABEL_FONT_SIZE = 10;
const BOX_SIZE = 122;
const PIN_BOUNCE_AMPLITUDE = 6;
const PIN_BOUNCE_DURATION = 1300;
const DROP_PIN_DELAY = 600;
const BOX_BOB_AMPLITUDE = 6;
const BOX_BOB_DURATION = 1500;
const DASH_DURATION = 1200;
const DASH_STEP = -28;

export function Hero2Illustration() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
      <Svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <Defs>
          <LinearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.palette.frost} />
            <Stop offset="50%" stopColor={theme.palette.sage} />
            <Stop offset="100%" stopColor={theme.palette.forest} />
          </LinearGradient>
          <RadialGradient id="light1" cx="70%" cy="30%" r="40%">
            <Stop
              offset="0%"
              stopColor={theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface}
              stopOpacity="0.4"
            />
            <Stop
              offset="100%"
              stopColor={theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface}
              stopOpacity="0"
            />
          </RadialGradient>
          <RadialGradient id="light2" cx="20%" cy="70%" r="35%">
            <Stop offset="0%" stopColor={theme.palette.midnight} stopOpacity="0.08" />
            <Stop offset="100%" stopColor={theme.palette.midnight} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#bgGrad)" />
        <Rect width="100%" height="100%" fill="url(#light1)" />
        <Rect width="100%" height="100%" fill="url(#light2)" />
      </Svg>

      <BackgroundGrid theme={theme} />
      <BackgroundStripes theme={theme} />
      <DeliveryPath theme={theme} />
      <PickupMarker theme={theme} />
      <DropMarker theme={theme} />
      <AnimatedBox theme={theme} />
    </View>
  );
}

function BackgroundGrid({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <Svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.5 }}>
      <Defs>
        <Pattern id="grid" width={theme.spacing['10']} height={theme.spacing['10']} patternUnits="userSpaceOnUse">
          <Path
            d={`M ${theme.spacing['10']} 0 L 0 0 0 ${theme.spacing['10']}`}
            fill="none"
            stroke={theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface}
            strokeWidth="1.2"
          />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#grid)" />
    </Svg>
  );
}

function BackgroundStripes({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const base = {
    position: 'absolute' as const,
    backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
    opacity: 0.2,
    borderRadius: theme.radii.md,
  };
  return (
    <>
      <View style={{ ...base, top: '30%', left: '-10%', right: '-10%', height: ROAD_HEIGHT_WIDE, transform: [{ rotate: '-8deg' }] }} />
      <View style={{ ...base, top: '65%', left: '-10%', right: '-10%', height: ROAD_HEIGHT_NARROW, transform: [{ rotate: '6deg' }] }} />
      <View style={{ ...base, left: '20%', top: 0, bottom: 0, width: theme.spacing['3'], transform: [{ rotate: '-2deg' }] }} />
    </>
  );
}

function DeliveryPath({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const dashOffset = useSharedValue(0);

  useEffect(() => {
    dashOffset.value = withRepeat(
      withTiming(DASH_STEP, { duration: DASH_DURATION, easing: Easing.linear }),
      -1,
      false,
    );
  }, [dashOffset]);

  const pathProps = useAnimatedProps<Partial<PathProps>>(() => ({
    strokeDashoffset: dashOffset.value,
  }));

  return (
    <Svg viewBox="0 0 390 460" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} preserveAspectRatio="none">
      <AnimatedPath
        animatedProps={pathProps}
        d="M 80 100 Q 200 180, 195 230 Q 190 280, 310 360"
        stroke={theme.palette.midnight}
        strokeWidth={3}
        strokeDasharray="6 8"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

function PickupMarker({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const sway = useSharedValue(0);

  useEffect(() => {
    sway.value = withRepeat(
      withTiming(-PIN_BOUNCE_AMPLITUDE, { duration: PIN_BOUNCE_DURATION, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [sway]);

  const pinStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sway.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: PICKUP_PIN.top,
          left: PICKUP_PIN.left,
          width: 112,
          height: 112,
          zIndex: 4,
          ...theme.shadows.cardMd,
        },
        pinStyle,
      ]}
    >
      <Image
        source={require('@assets/images/pickup-pin.png')}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />
      <View
        style={{
          position: 'absolute',
          top: 5,
          left: -10,
          alignSelf: 'center',
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          paddingHorizontal: theme.spacing['2'],
          paddingVertical: theme.spacing['1'],
          borderRadius: theme.radii.sm,
          ...theme.shadows.card,
        }}
      >
        <ThemedText variant="label" style={{ fontSize: LABEL_FONT_SIZE, color: theme.palette.midnight, fontWeight: '700' }}>
          PICKUP
        </ThemedText>
      </View>
    </Animated.View>
  );
}

function DropMarker({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const sway = useSharedValue(0);

  useEffect(() => {
    sway.value = withDelay(
      DROP_PIN_DELAY,
      withRepeat(
        withTiming(PIN_BOUNCE_AMPLITUDE, { duration: PIN_BOUNCE_DURATION, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
  }, [sway]);

  const pinStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sway.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          bottom: DROP_PIN.bottom,
          right: DROP_PIN.right,
          width: 112,
          height: 112,
          zIndex: 4,
          ...theme.shadows.cardMd,
        },
        pinStyle,
      ]}
    >
      <Image
        source={require('@assets/images/drop-pin.png')}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />
      <View
        style={{
          position: 'absolute',
          top: 0,
          right: 55,
          alignSelf: 'center',
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          paddingHorizontal: theme.spacing['2'],
          paddingVertical: theme.spacing['1'],
          borderRadius: theme.radii.sm,
          ...theme.shadows.card,
        }}
      >
        <ThemedText variant="label" style={{ fontSize: LABEL_FONT_SIZE, color: theme.palette.midnight, fontWeight: '700' }}>
          DROP
        </ThemedText>
      </View>
    </Animated.View>
  );
}

function AnimatedBox({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const boxY = useSharedValue(0);
  const boxRotate = useSharedValue(-4);

  useEffect(() => {
    const easing = Easing.inOut(Easing.ease);
    boxY.value = withRepeat(
      withTiming(-BOX_BOB_AMPLITUDE, { duration: BOX_BOB_DURATION, easing }),
      -1,
      true,
    );
    boxRotate.value = withRepeat(
      withTiming(4, { duration: BOX_BOB_DURATION, easing }),
      -1,
      true,
    );
  }, [boxY, boxRotate]);

  const boxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: boxY.value }, { rotate: `${boxRotate.value}deg` }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: BOX_SIZE,
          height: BOX_SIZE,
          zIndex: 5,
        },
        boxStyle,
      ]}
    >
      <Image
        source={require('@assets/images/delivery-box.png')}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />
    </Animated.View>
  );
}

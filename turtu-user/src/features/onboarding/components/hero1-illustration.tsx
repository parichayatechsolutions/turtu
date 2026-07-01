import React, { useEffect } from 'react';
import { View, Image, type ImageSourcePropType } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';

const PLATE_RING_BORDER = 1.5;
const DOT_SIZE = 6;
const FLOAT_ITEM_SIZE = 65;
const FLOAT_POSITIONS = [
  { top: 20, left: 15 },
  { top: 55, right: 10 },
  { bottom: 60, left: 10 },
  { bottom: 60, right: 10 },
] as const;
const FLOAT_DELAYS = [0, 200, 400, 600] as const;
const FLOAT_DURATIONS = [4000, 4500, 5000, 4200] as const;
const FLOAT_DISTANCES = [8, 12, 6, 9] as const;
const PLATE_IMAGE_SIZE = 240;
const STEAM_OFFSETS = [-40, 0, 0] as const;
const STEAM_DELAYS = [0, 600, 800] as const;
const STEAM_TRAVEL = 30;
const STEAM_DURATION = 2400;
const STEAM_RISE_DURATION = 480;
const STEAM_FALL_DURATION = 1920;
const STEAM_MAX_SCALE = 1.6;
const PULSE_DURATION = 700;
const PULSE_MIN_OPACITY = 0.5;
const PULSE_MIN_SCALE = 0.7;

export function Hero1Illustration() {
  const theme = useTheme();

  const floatSources: ImageSourcePropType[] = [
    require('@assets/images/milk.png'),
    require('@assets/images/bun.png'),
    require('@assets/images/tomato.png'),
    require('@assets/images/banana.png'),
  ];

  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <HeroGradient theme={theme} />
      {floatSources.map((src, i) => (
        <FloatingItem
          key={i}
          src={src}
          position={FLOAT_POSITIONS[i]}
          size={FLOAT_ITEM_SIZE}
          delay={FLOAT_DELAYS[i]}
          duration={FLOAT_DURATIONS[i]}
          dist={FLOAT_DISTANCES[i]}
          theme={theme}
        />
      ))}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View>
          <PlateCircle theme={theme}>
            <Image
              source={require('@assets/images/biryani.png')}
              style={{ width: PLATE_IMAGE_SIZE, height: PLATE_IMAGE_SIZE }}
              resizeMode="contain"
            />
          </PlateCircle>
          <View
            style={{
              position: 'absolute',
              bottom: -theme.spacing.xl + 2,
              left: 0,
              right: 0,
              alignItems: 'center',
              zIndex: 5,
            }}
          >
            <DeliveryBadge theme={theme} />
          </View>
        </View>
      </View>
      <SteamDots theme={theme} />
    </View>
  );
}

function HeroGradient({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <Svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <Defs>
        <RadialGradient id="h1Bg" cx="20%" cy="80%" r="60%">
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
        <RadialGradient id="h1Tint" cx="80%" cy="20%" r="40%">
          <Stop offset="0%" stopColor={theme.palette.forest} stopOpacity="0.15" />
          <Stop offset="100%" stopColor={theme.palette.forest} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={theme.palette.amber} />
      <Rect width="100%" height="100%" fill="url(#h1Bg)" />
      <Rect width="100%" height="100%" fill="url(#h1Tint)" />
    </Svg>
  );
}

interface FloatingItemProps {
  src: ImageSourcePropType;
  position: Record<string, number>;
  size: number;
  delay: number;
  duration: number;
  dist: number;
  theme: ReturnType<typeof useTheme>;
}

function FloatingItem({ src, position, size, delay, duration, dist, theme }: FloatingItemProps) {
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(-4);

  useEffect(() => {
    const easing = Easing.inOut(Easing.ease);
    const timeoutId = setTimeout(() => {
      translateY.value = withRepeat(
        withTiming(-dist, { duration: duration / 2, easing }),
        -1,
        true,
      );
      rotate.value = withRepeat(
        withTiming(4, { duration: duration / 2, easing }),
        -1,
        true,
      );
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [delay, dist, duration, rotate, translateY]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { rotate: `${rotate.value}deg` }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: theme.radii.cardLg,
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          justifyContent: 'center',
          alignItems: 'center',
          ...theme.shadows.card,
        },
        position,
        animStyle,
      ]}
    >
      <Image source={src} style={{ width: size * 0.99, height: size * 0.99 }} resizeMode="contain" />
    </Animated.View>
  );
}

function PlateCircle({ children, theme }: { children: React.ReactNode; theme: ReturnType<typeof useTheme> }) {
  return (
    <View
      style={{
        width: theme.spacing['55'],
        height: theme.spacing['55'],
        borderRadius: theme.radii.pill,
        backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        ...theme.shadows.lg,
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: theme.spacing.md,
          bottom: theme.spacing.md,
          left: theme.spacing.md,
          right: theme.spacing.md,
          borderRadius: theme.radii.pill,
          borderWidth: PLATE_RING_BORDER,
          borderStyle: 'dashed',
          borderColor: theme.colors.border,
          opacity: 0.4,
        }}
      />
      {children}
    </View>
  );
}

function SteamDots({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <>
      {STEAM_OFFSETS.map((offsetX: number, i: number) => (
        <SteamDot key={i} offsetX={offsetX} delay={STEAM_DELAYS[i]} theme={theme} />
      ))}
    </>
  );
}

function SteamDot({
  offsetX,
  delay,
  theme,
}: {
  offsetX: number;
  delay: number;
  theme: ReturnType<typeof useTheme>;
}) {
  const translateY = useSharedValue(0);
  const opacityVal = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    const easing = Easing.out(Easing.ease);
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-STEAM_TRAVEL, { duration: STEAM_DURATION, easing }),
          withTiming(0, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
    opacityVal.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(0.7, { duration: STEAM_RISE_DURATION, easing }),
          withTiming(0, { duration: STEAM_FALL_DURATION, easing }),
        ),
        -1,
        false,
      ),
    );
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(STEAM_MAX_SCALE, { duration: STEAM_DURATION, easing }),
          withTiming(1, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
  }, [delay, opacityVal, scale, translateY]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacityVal.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: '28%',
          alignSelf: 'center',
          marginLeft: offsetX,
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: theme.radii.sm,
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          opacity: 0.8,
        },
        animStyle,
      ]}
    />
  );
}

function DeliveryBadge({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <View
      style={{
        backgroundColor: theme.palette.midnight,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.radii.pill,
        ...theme.shadows.cardMd,
      }}
    >
      <Row align="center" gap="sm">
        <PulseDot theme={theme} />
        <ThemedText variant="label" style={{ color: theme.palette.white }}>
          30 min delivery
        </ThemedText>
      </Row>
    </View>
  );
}

function PulseDot({ theme }: { theme: ReturnType<typeof useTheme> }) {
  const scale = useSharedValue(1);
  const opacityVal = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(PULSE_MIN_SCALE, { duration: PULSE_DURATION }),
        withTiming(1, { duration: PULSE_DURATION }),
      ),
      -1,
      false,
    );
    opacityVal.value = withRepeat(
      withSequence(
        withTiming(PULSE_MIN_OPACITY, { duration: PULSE_DURATION }),
        withTiming(1, { duration: PULSE_DURATION }),
      ),
      -1,
      false,
    );
  }, [scale, opacityVal]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacityVal.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: DOT_SIZE,
          height: DOT_SIZE,
          borderRadius: theme.radii.pill,
          backgroundColor: theme.palette.amber,
        },
        animStyle,
      ]}
    />
  );
}

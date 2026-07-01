import { useEffect } from 'react';
import { View, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Rect } from 'react-native-svg';
import { useTheme } from '@/theme';

const CENTER_DOT_BORDER = 4;

const PULSE_RING_OFFSET = -18;
const PULSE_RING_MAX_SCALE = 1.5;
const PULSE_RING_DURATION = 2000;
const PULSE_RING_DELAY = 600;
const SHOP_HOVER_AMPLITUDE = 4;
const SHOP_HOVER_DURATION = 2500;
const SHOP_HOVER_DELAYS = [0, 1000, 2000, 1500] as const;
const SHOP_SIZES = [
  { width: 95, height: 100 },
  { width: 95, height: 100 },
  { width: 95, height: 100 },
  { width: 95, height: 100 },
] as const;
const SHOP_POSITIONS = [
  { top: 80, left: 60 },
  { top: 90, right: 60 },
  { bottom: 90, left: 60 },
  { bottom: 90, right: 60 },
] as const;

export function Hero3Illustration() {
  const theme = useTheme();

  const shopSources = [
    require('@assets/images/trends-im.png'),
    require('@assets/images/books-im.png'),
    require('@assets/images/jewels-im.png'),
    require('@assets/images/arts-im.png'),
  ];

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
      <HeroGradient theme={theme} />
      <CrosshairLines theme={theme} />
      {shopSources.map((source, i) => (
        <ShopCard key={i} source={source} index={i} theme={theme} />
      ))}
      <CenterDot theme={theme} />
    </View>
  );
}

function HeroGradient({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <Svg style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <Defs>
        <LinearGradient id="h3Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={theme.colors.infoSurface} />
          <Stop offset="50%" stopColor={theme.colors.infoBorder} />
          <Stop offset="100%" stopColor={theme.palette.steel} />
        </LinearGradient>
        <RadialGradient id="h3Light" cx="50%" cy="100%" r="50%">
          <Stop
            offset="0%"
            stopColor={theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface}
            stopOpacity="0.5"
          />
          <Stop
            offset="100%"
            stopColor={theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface}
            stopOpacity="0"
          />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#h3Bg)" />
      <Rect width="100%" height="100%" fill="url(#h3Light)" />
    </Svg>
  );
}

function CrosshairLines({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <>
      <View
        style={{
          position: 'absolute',
          left: '14%',
          right: '14%',
          height: theme.spacing['2'],
          top: '50%',
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          opacity: 0.5,
          borderRadius: theme.radii.sm,
          marginTop: -theme.spacing.xs,
        }}
      />
      <View
        style={{
          position: 'absolute',
          top: '16%',
          bottom: '16%',
          width: theme.spacing['2'],
          left: '50%',
          backgroundColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
          opacity: 0.5,
          borderRadius: theme.radii.sm,
          marginLeft: -theme.spacing.xs,
        }}
      />
    </>
  );
}

function CenterDot({ theme }: { theme: ReturnType<typeof useTheme> }) {
  return (
    <View
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -theme.spacing['3'],
        marginTop: -theme.spacing['3'],
        zIndex: 5,
      }}
    >
      <PulseRing delay={0} theme={theme} />
      <PulseRing delay={PULSE_RING_DELAY} theme={theme} />
        <View
          style={{
            width: theme.spacing['6'],
            height: theme.spacing['6'],
            borderRadius: theme.radii.pill,
            backgroundColor: theme.palette.amber,
            borderWidth: CENTER_DOT_BORDER,
            borderColor: theme.mode === 'dark' ? theme.colors.surfaceInverse : theme.colors.surface,
            ...theme.shadows.amber,
          }}
        />
    </View>
  );
}

function PulseRing({ delay, theme }: { delay: number; theme: ReturnType<typeof useTheme> }) {
  const scale = useSharedValue(0.5);
  const opacityVal = useSharedValue(0.4);

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(PULSE_RING_MAX_SCALE, { duration: PULSE_RING_DURATION, easing: Easing.out(Easing.ease) }),
          withTiming(0.5, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
    opacityVal.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(0, { duration: PULSE_RING_DURATION, easing: Easing.out(Easing.ease) }),
          withTiming(0.4, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
  }, [delay, scale, opacityVal]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacityVal.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: PULSE_RING_OFFSET,
          left: PULSE_RING_OFFSET,
          width: theme.spacing['15'],
          height: theme.spacing['15'],
          borderRadius: theme.radii.pill,
          backgroundColor: theme.palette.amber,
        },
        animStyle,
      ]}
    />
  );
}

function ShopCard({
  source,
  index,
  theme,
}: {
  source: any;
  index: number;
  theme: ReturnType<typeof useTheme>;
}) {
  const hoverY = useSharedValue(0);
  const size = SHOP_SIZES[index];
  const pos = SHOP_POSITIONS[index];

  useEffect(() => {
    const easing = Easing.inOut(Easing.ease);
    hoverY.value = withDelay(
      SHOP_HOVER_DELAYS[index],
      withRepeat(
        withSequence(
          withTiming(-SHOP_HOVER_AMPLITUDE, { duration: SHOP_HOVER_DURATION, easing }),
          withTiming(0, { duration: SHOP_HOVER_DURATION, easing }),
        ),
        -1,
        false,
      ),
    );
  }, [index, hoverY]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: hoverY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: size.width,
          height: size.height,
          borderRadius: theme.radii.card,
          overflow: 'hidden',
          backgroundColor: theme.colors.infoSurface,
          borderWidth: 1,
          borderColor: theme.colors.infoBorder,
        },
        pos,
        animStyle,
      ]}
    >
      <Image
        source={source}
        style={{ width: '100%', height: '100%' }}
        resizeMode="cover"
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: theme.colors.infoBorder,
          opacity: 0.08,
        }}
      />
    </Animated.View>
  );
}

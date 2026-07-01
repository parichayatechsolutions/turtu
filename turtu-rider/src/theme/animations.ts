import { useEffect } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
  interpolateColor,
} from 'react-native-reanimated';
import { palette } from './colors';


// Orb float animations

export function useOrb1Animation(translateXAmount: number) {
  const t = useSharedValue(0);

  function start() {
    t.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: -t.value * translateXAmount }, // 0 → -20px
      { translateY: t.value * 30 },                // 0 → +30px
      { scale: 1 + t.value * 0.05 },               // 1 → 1.05
    ],
  }));

  return { start, animatedStyle };
}

/** Returns animated-style for orb 2 and starts the infinite float loop. */
export function useOrb2Animation(translateYAmount: number) {
  const t = useSharedValue(0);

  function start() {
    t.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 5000, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: t.value * 30 },               // 0 → +30px
      { translateY: -t.value * translateYAmount }, // 0 → -20px
      { scale: 1 + t.value * 0.08 },              // 1 → 1.08
    ],
  }));

  return { start, animatedStyle };
}

/** Returns animated-style for orb 3 and starts the infinite float loop. */
export function useOrb3Animation(translateXAmount: number) {
  const t = useSharedValue(0);

  function start() {
    t.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 3500, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.4 - t.value * 0.1,              // 0.4 → 0.3
    transform: [
      { translateX: t.value * translateXAmount }, // 0 → +20px
      { translateY: -t.value * 10 },              // 0 → -10px
      { scale: 1 - t.value * 0.05 },              // 1 → 0.95
    ],
  }));

  return { start, animatedStyle };
}

// Logo entrance animation

export function useLogoAnimation(initialTranslateY: number) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(initialTranslateY);

  function start() {
    opacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.back(1.5)) });
    translateY.value = withTiming(0, { duration: 800, easing: Easing.out(Easing.back(1.5)) });
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return { start, animatedStyle };
}

// Bottom section fade-in animation

export function useBottomAnimation() {
  const opacity = useSharedValue(0);

  function start() {
    opacity.value = withDelay(400, withTiming(1, { duration: 600 }));
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return { start, animatedStyle };
}

// Progress bar animation

export function useProgressAnimation(onFinish: () => void) {
  const progress = useSharedValue(0);

  function start() {
    progress.value = withTiming(
      1,
      { duration: 1500, easing: Easing.bezier(0.4, 0, 0.2, 1) },
      (finished) => {
        if (finished) runOnJS(onFinish)();
      },
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%` as unknown as number,
  }));

  return { start, animatedStyle };
}


export interface SplashAnimationConfig {
  spacingXl: number;
  onFinish: () => void;
}

/**
 * Composes every splash-screen animation into a single hook.w
 * Call `startAll()` inside a `useEffect` to kick everything off simultaneously.
 */
export function useSplashAnimations({ spacingXl, onFinish }: SplashAnimationConfig) {
  const orb1 = useOrb1Animation(spacingXl);
  const orb2 = useOrb2Animation(spacingXl);
  const orb3 = useOrb3Animation(spacingXl);
  const logo = useLogoAnimation(spacingXl);
  const bottom = useBottomAnimation();
  const progressBar = useProgressAnimation(onFinish);

  function startAll() {
    orb1.start();
    orb2.start();
    orb3.start();
    logo.start();
    bottom.start();
    progressBar.start();
  }

  return {
    startAll,
    orb1Style: orb1.animatedStyle,
    orb2Style: orb2.animatedStyle,
    orb3Style: orb3.animatedStyle,
    logoAnimatedStyle: logo.animatedStyle,
    bottomAnimatedStyle: bottom.animatedStyle,
    progressBarStyle: progressBar.animatedStyle,
  };
}

/**
 * Horizontal shake animation for the OTP input row.

 */
export function useOtpShakeAnimation() {
  const translateX = useSharedValue(0);

  function shake() {
    // Decaying left-right oscillation — feels like the boxes physically reject the wrong code.
    translateX.value = withSequence(
      withTiming(-10, { duration: 45, easing: Easing.out(Easing.ease) }),
      withTiming(10, { duration: 45, easing: Easing.inOut(Easing.ease) }),
      withTiming(-8, { duration: 45, easing: Easing.inOut(Easing.ease) }),
      withTiming(8, { duration: 45, easing: Easing.inOut(Easing.ease) }),
      withTiming(-5, { duration: 45, easing: Easing.inOut(Easing.ease) }),
      withTiming(0, { duration: 45, easing: Easing.out(Easing.ease) }),
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return { shake, animatedStyle };
}

/**
 * Sequential flash highlight animation for OTP digits.
 * Replicates the "flashOtpDigits" yellow highlight fade in HTML.
 */
export function useOtpFlashAnimation(digitIndex: number, delayMs = 120) {
  const progress = useSharedValue(0);

  function flash() {
    progress.value = withDelay(
      digitIndex * delayMs,
      withSequence(
        withTiming(1, { duration: 120, easing: Easing.out(Easing.ease) }),
        withTiming(0, { duration: 280, easing: Easing.in(Easing.ease) })
      )
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + progress.value * 0.05 }],
    backgroundColor: `rgba(255, 192, 31, ${progress.value * 0.25})`,
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [palette.whiteOverlayBorder, palette.amber] // mist -> amber
    ),
  }));

  return { flash, animatedStyle };
}


/**
 * Checkmark scale and stroke animation.
 * Also handles the expanding ring effect.
 */
export function useCheckmarkAnimation() {
  const scale = useSharedValue(0);
  const strokeDashoffset = useSharedValue(50); // Assuming dasharray is 50
  
  const ringScale = useSharedValue(1);
  const ringOpacity = useSharedValue(0);
  
  const ring2Scale = useSharedValue(1);
  const ring2Opacity = useSharedValue(0);

  const ring3Scale = useSharedValue(1);
  const ring3Opacity = useSharedValue(0);

  function createRipple(scaleVal: any, opacityVal: any, delay: number) {
    setTimeout(() => {
      opacityVal.value = 0.5;
      scaleVal.value = withRepeat(
        withTiming(2.2, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
      opacityVal.value = withRepeat(
        withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false
      );
    }, delay);
  }

  function start() {
    // Circle scale up
    scale.value = withDelay(
      200,
      withTiming(1, { duration: 600, easing: Easing.bezier(0.34, 1.56, 0.64, 1) })
    );

    // SVG stroke draw
    strokeDashoffset.value = withDelay(
      600,
      withTiming(0, { duration: 500, easing: Easing.bezier(0.65, 0, 0.45, 1) })
    );

    createRipple(ringScale, ringOpacity, 700);
    createRipple(ring2Scale, ring2Opacity, 1300);
    createRipple(ring3Scale, ring3Opacity, 1900);
  }

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale.value }],
    opacity: ringOpacity.value,
  }));
  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: ring2Opacity.value,
  }));
  const ring3Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring3Scale.value }],
    opacity: ring3Opacity.value,
  }));

  return { start, circleStyle, ringStyle, ring2Style, ring3Style, strokeDashoffset };
}

/**
 * Fade up animation for text and elements.
 */
export function useFadeUpAnimation(delayMs = 0) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(8);

  function start() {
    opacity.value = withDelay(delayMs, withTiming(1, { duration: 500, easing: Easing.out(Easing.ease) }));
    translateY.value = withDelay(delayMs, withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) }));
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return { start, animatedStyle };
}

/**
 * Infinite expanding pulse ring.
 */
export function usePulseRingAnimation(duration = 2000) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.7);

  function start() {
    scale.value = withRepeat(withTiming(1.4, { duration, easing: Easing.out(Easing.ease) }), -1, false);
    opacity.value = withRepeat(withTiming(0, { duration, easing: Easing.out(Easing.ease) }), -1, false);
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return { start, animatedStyle };
}

/**
 * Animation hook for a newly joined friend entering the list.
 */
export function useNewJoinAnimation() {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(-10);
  const scale = useSharedValue(0.95);

  function start() {
    opacity.value = withTiming(1, { duration: 600, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
    translateY.value = withTiming(0, { duration: 600, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
    scale.value = withTiming(1, { duration: 600, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return { start, animatedStyle };
}

/**
 * Falling confetti piece animation.
 */
export function useConfettiAnimation(delay: number) {
  const translateY = useSharedValue(-20);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withTiming(750, { duration: 1500, easing: Easing.out(Easing.quad) })
    );
    rotate.value = withDelay(
      delay,
      withTiming(720, { duration: 1500, easing: Easing.out(Easing.ease) })
    );
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: translateY.value > 650 ? 0 : 1,
  }));

  return animatedStyle;
}

/**
 * Floating coin animation for the HeroCard.
 */
export function useCoinFloatAnimation(delay = 0) {
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-10, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      )
    );
    rotate.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(20, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      )
    );
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  return animatedStyle;
}

/**
 * Pulse animation for highlighting tiles.
 */
export function useHighlightPulseAnimation() {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  function trigger() {
    scale.value = withSequence(
      withTiming(1.03, { duration: 400, easing: Easing.out(Easing.ease) }),
      withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) })
    );
    glowOpacity.value = withSequence(
      withTiming(1, { duration: 400, easing: Easing.out(Easing.ease) }),
      withTiming(0, { duration: 1200, easing: Easing.inOut(Easing.ease) })
    );
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return { trigger, animatedStyle, glowStyle };
}


export const animation = {
  carouselInterval: 3500,
  carouselScrollDuration: 400,
  buttonLoading: 600,
  buttonSuccess: 800,
  durations: {
    fast: 150,
    normal: 300,
    slow: 500,
    layout: 400,
  },
  easings: {
    standard: Easing.bezier(0.4, 0.0, 0.2, 1),
    decelerate: Easing.bezier(0.0, 0.0, 0.2, 1),
    accelerate: Easing.bezier(0.4, 0.0, 1, 1),
  },
  liveTracking: {
    phaseAutoAdvanceMs: 10_000,
    courierMoveDuration: 700,
    pulseDuration: 700,
    liveDotBlinkDuration: 600,
    bodyEnterDuration: 500,
    bodyEnterDelay: 200,
    bodyEnterInitialY: 20,
    stepperFillDuration: 600,
    etaGlowDuration: 800,
    routeProgressDuration: 600,
  },
};

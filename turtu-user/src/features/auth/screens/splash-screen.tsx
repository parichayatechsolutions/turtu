import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions, Image } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';

import { useTheme, hairline, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useSplashAnimations } from '@/theme/animations';
import type { SplashScreenProps } from '@/features/auth/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

function makeStyles(theme: Theme) {
  const { colors, spacing, radii, shadows, typography } = theme;

  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceInverse,
    },

    gridOverlay: {
      ...StyleSheet.absoluteFillObject,
    },
    gridLine: {
      position: 'absolute',
      backgroundColor: colors.overlayGrid,
    },
    gridLineH: {
      left: 0,
      right: 0,
      height: StyleSheet.hairlineWidth,
    },
    gridLineV: {
      top: 0,
      bottom: 0,
      width: StyleSheet.hairlineWidth,
    },

    orb: {
      position: 'absolute',
    },
    orb1: {
      width: spacing['70'],
      height: spacing['70'],
      opacity: 0.4,
      top: -spacing['7xl'],
      right: -(spacing['4xl'] + spacing.md),
    },
    orb2: {
      width: spacing['90'],
      height: spacing['90'],
      opacity: 0.4,
      bottom: -(spacing['5xl'] + spacing['3xl']),
      left: -(spacing['5xl'] + spacing['3xl']),
    },
    orb3: {
      width: spacing['55'],
      height: spacing['55'],
      top: '40%',
      left: '10%',
    },

    logoStack: {
      alignItems: 'center',
      zIndex: 10,
    },
    logoMarkContainer: {
      width: spacing['30'],
      height: spacing['30'],
      borderRadius: radii.sheet,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing['2xl'],
      ...shadows.amber,
    },
    logoIcon: {
      width: spacing['40'],
      height: spacing['40'],
    },

    brandName: {
      fontFamily: typography.display.fontFamily,
      fontWeight: typography.display.fontWeight,
      fontSize: 42,
      lineHeight: 42,
      color: colors.textOnDark,
      letterSpacing: -0.84,
      marginBottom: spacing.md,
      textAlign: 'center',
    },
    brandNameAccent: {
      fontFamily: typography.displayItalic.fontFamily,
      fontStyle: typography.displayItalic.fontStyle,
      color: colors.accent,
    },

    taglineRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    taglineText: {
      color: colors.textOverlaySecondary,
    },
    taglineDot: {
      width: spacing.xs,
      height: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.accent,
      marginHorizontal: spacing.sm,
    },

    splashBottom: {
      position: 'absolute',
      bottom: spacing['7xl'],
      alignItems: 'center',
      zIndex: 10,
    },
    loaderTrack: {
      width: spacing['30'],
      height: hairline,
      backgroundColor: colors.overlayTrack,
      borderRadius: radii.pill,
      overflow: 'hidden',
      marginBottom: spacing.lg,
    },
    loaderFill: {
      height: '100%',
      width: 0,
      borderRadius: radii.pill,
      overflow: 'hidden',
    },
    locationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    locationBullet: {
      color: colors.accent,
    },
    locationText: {
      fontSize: 10,
      letterSpacing: 1.6,    // 0.16em × 10px
      color: colors.textOverlayMuted,  // rgba(255,255,255,0.40)
    },
  });
}

export function SplashScreenComponent({ onFinish }: SplashScreenProps) {
  const theme = useTheme();
  const { colors, spacing } = theme;
  const styles = makeStyles(theme);

  const {
    startAll,
    orb1Style,
    orb2Style,
    orb3Style,
    logoAnimatedStyle,
    bottomAnimatedStyle,
    progressBarStyle,
  } = useSplashAnimations({ spacingXl: spacing.xl, onFinish });

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => { });
    startAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const horizontalLines = Array.from({ length: Math.ceil(SCREEN_HEIGHT / spacing['4xl']) });
  const verticalLines = Array.from({ length: Math.ceil(SCREEN_WIDTH / spacing['4xl']) });

  const orb1Size = spacing['70'];  // 280
  const orb2Size = spacing['90'];  // 360
  const orb3Size = spacing['55'];  // 220

  return (
    <View style={styles.container}>

      <LinearGradient
        colors={[theme.palette.midnight, theme.palette.deepForest, theme.palette.forest]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.gridOverlay} pointerEvents="none">
        {horizontalLines.map((_, index) => (
          <View
            key={`h-${index}`}
            style={[styles.gridLine, styles.gridLineH, { top: index * spacing['4xl'] }]}
          />
        ))}
        {verticalLines.map((_, index) => (
          <View
            key={`v-${index}`}
            style={[styles.gridLine, styles.gridLineV, { left: index * spacing['4xl'] }]}
          />
        ))}
      </View>

      <Animated.View style={[styles.orb, styles.orb1, orb1Style]} pointerEvents="none">
        <Svg width={orb1Size} height={orb1Size}>
          <Defs>
            <RadialGradient id="orb1g" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={theme.palette.amber} stopOpacity={0.8} />
              <Stop offset="50%" stopColor={theme.palette.amber} stopOpacity={0.35} />
              <Stop offset="100%" stopColor={theme.palette.amber} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={orb1Size / 2} cy={orb1Size / 2} r={orb1Size / 2} fill="url(#orb1g)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.orb, styles.orb2, orb2Style]} pointerEvents="none">
        <Svg width={orb2Size} height={orb2Size}>
          <Defs>
            <RadialGradient id="orb2g" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={theme.palette.forest} stopOpacity={0.95} />
              <Stop offset="50%" stopColor={theme.palette.forest} stopOpacity={0.4} />
              <Stop offset="100%" stopColor={theme.palette.forest} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={orb2Size / 2} cy={orb2Size / 2} r={orb2Size / 2} fill="url(#orb2g)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.orb, styles.orb3, orb3Style]} pointerEvents="none">
        <Svg width={orb3Size} height={orb3Size}>
          <Defs>
            <RadialGradient id="orb3g" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={theme.palette.sage} stopOpacity={0.8} />
              <Stop offset="60%" stopColor={theme.palette.sage} stopOpacity={0.25} />
              <Stop offset="100%" stopColor={theme.palette.sage} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={orb3Size / 2} cy={orb3Size / 2} r={orb3Size / 2} fill="url(#orb3g)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.logoStack, logoAnimatedStyle]}>
        <View style={styles.logoMarkContainer}>
          <Image
            source={require('@assets/images/splash-logo.png')}
            style={styles.logoIcon}
            resizeMode="cover"
          />
        </View>

        <ThemedText variant="display" style={styles.brandName}>
          {'Local'}
          <ThemedText
            variant="display"
            style={[styles.brandName, styles.brandNameAccent]}
          >
            {'Bites'}
          </ThemedText>
        </ThemedText>

        <View style={styles.taglineRow}>
          <ThemedText variant="body" style={styles.taglineText}>
            {'Your neighbourhood'}
          </ThemedText>
          <View style={styles.taglineDot} />
          <ThemedText variant="body" style={styles.taglineText}>
            {'One app'}
          </ThemedText>
        </View>
      </Animated.View>

      <Animated.View style={[styles.splashBottom, bottomAnimatedStyle]}>
        <View style={styles.loaderTrack}>
          <Animated.View style={[styles.loaderFill, progressBarStyle]}>
            <LinearGradient
              colors={[colors.accent, colors.accentHover]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFillObject}
            />
          </Animated.View>
        </View>

        <View style={styles.locationContainer}>
          <ThemedText variant="caption" style={styles.locationBullet}>
            {'●'}
          </ThemedText>
          <ThemedText variant="label" style={styles.locationText}>
            {'Bengaluru, India'}
          </ThemedText>
        </View>
      </Animated.View>
    </View>
  );
}

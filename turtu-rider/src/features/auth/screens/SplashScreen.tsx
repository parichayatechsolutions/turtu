import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Dimensions, Image } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp, FadeOut } from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Stop, Circle, Path, Rect } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

import { useTheme, hairline, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useSplashAnimations, usePulseRingAnimation } from '@/theme/animations';
import type { SplashScreenProps } from '@/features/auth/types';
import { useAppSelector } from '@/store/hooks';
import { selectAuthStatus, selectDutyStatus, selectIsForceUpdate } from '@/features/auth/store/selectors';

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
    orb: {
      position: 'absolute',
    },
    orb1: {
      width: spacing['70'],
      height: spacing['70'],
      top: -spacing['4xl'],
      right: -spacing['4xl'],
    },
    orb2: {
      width: spacing['70'],
      height: spacing['70'],
      bottom: spacing['4xl'],
      left: -spacing['4xl'],
    },
    splashCenter: {
      ...StyleSheet.absoluteFillObject,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 3,
    },
    logoMark: {
      width: 96,
      height: 96,
      backgroundColor: theme.palette.amber,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      ...shadows.amber,
      marginBottom: spacing.lg,
    },
    logoRing: {
      position: 'absolute',
      top: -8,
      left: -8,
      right: -8,
      bottom: -8,
      borderWidth: 2,
      borderColor: theme.palette.amberAlpha45,
      borderRadius: 34,
    },
    brandName: {
      ...typography.display,
      fontSize: 38,
      color: theme.palette.white,
      marginTop: spacing.md,
      letterSpacing: -0.38,
    },
    riderTag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      marginTop: spacing.sm,
      backgroundColor: theme.colors.overlayTrack,
      borderWidth: 1,
      borderColor: theme.palette.whiteOverlayMedium,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
      borderRadius: radii.pill,
    },
    riderTagText: {
      ...typography.labelStrong,
      color: theme.palette.white,
    },
    brandSub: {
      ...typography.small,
      color: theme.colors.textOverlaySecondary,
      marginTop: spacing.md,
    },
    splashFoot: {
      position: 'absolute',
      bottom: spacing['5xl'],
      left: 0,
      right: 0,
      alignItems: 'center',
      zIndex: 3,
      gap: spacing.sm,
    },
    loaderTrack: {
      width: spacing['30'],
      height: spacing.xs,
      backgroundColor: theme.palette.whiteOverlayMedium,
      borderRadius: radii.pill,
      overflow: 'hidden',
    },
    loaderFill: {
      height: '100%',
      width: '40%',
      backgroundColor: theme.palette.amber,
      borderRadius: radii.pill,
    },
    routeStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    dot: {
      width: spacing.sm,
      height: spacing.sm,
      borderRadius: radii.pill,
      backgroundColor: theme.palette.amber,
    },
    routeText: {
      ...typography.bodySmall,
      color: theme.palette.whiteOverlay85,
    },
    versionStr: {
      position: 'absolute',
      bottom: spacing.lg,
      left: 0,
      right: 0,
      textAlign: 'center',
      ...typography.caption,
      color: theme.colors.textOverlayMuted,
      zIndex: 3,
    },
    gate: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.colors.backdrop,
      zIndex: 60,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
    },
    gateCard: {
      backgroundColor: theme.palette.white,
      borderRadius: radii.cardLg,
      padding: spacing.xl,
      width: '100%',
      alignItems: 'center',
      ...shadows.lg,
    },
    gateIcon: {
      width: 60,
      height: 60,
      borderRadius: radii.card,
      backgroundColor: theme.palette.frost,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.md,
    },
    gateTitle: {
      fontFamily: typography.h2.fontFamily,
      fontSize: 21,
      fontWeight: '600',
      marginBottom: spacing.xs,
      color: theme.palette.midnight,
    },
    gateSub: {
      fontSize: 13,
      color: theme.palette.slate,
      textAlign: 'center',
      lineHeight: 19.5,
      marginBottom: spacing.lg,
    },
    gateBtn: {
      width: '100%',
      height: 50,
      borderRadius: radii.card,
      backgroundColor: theme.palette.forest,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gateBtnText: {
      color: theme.palette.white,
      fontSize: 15,
      fontWeight: '700',
    },
  });
}

export function SplashScreenComponent({ onFinish }: SplashScreenProps) {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const [routeText, setRouteText] = useState('Starting up...');
  
  const authStatus = useAppSelector(selectAuthStatus);
  const dutyStatus = useAppSelector(selectDutyStatus);

  const isForceUpdate = useAppSelector(selectIsForceUpdate);

  const {
    startAll,
    orb1Style,
    orb2Style,
    logoAnimatedStyle,
    bottomAnimatedStyle,
    progressBarStyle,
  } = useSplashAnimations({ spacingXl: theme.spacing.xl, onFinish: onFinish ?? (() => {}) });

  const pulseRing = usePulseRingAnimation(2200);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => { });
    startAll();
    pulseRing.start();

    // Sequence the text based on current Redux state
    const seq: number[] = [];
    
    if (isForceUpdate) {
      seq.push(window.setTimeout(() => setRouteText('Checking app version…'), 700));
      seq.push(window.setTimeout(() => setRouteText('Update required'), 1500));
    } else if (authStatus === 'unauthenticated') {
      seq.push(window.setTimeout(() => setRouteText('Session token expired'), 700));
      seq.push(window.setTimeout(() => setRouteText('Routing to login 🔑'), 1500));
    } else if (authStatus === 'pending') {
      seq.push(window.setTimeout(() => setRouteText('Profile submitted · under review'), 700));
      seq.push(window.setTimeout(() => setRouteText('Routing to approval pending ⏳'), 1500));
    } else {
      seq.push(window.setTimeout(() => setRouteText('Verified rider · session OK'), 700));
      seq.push(window.setTimeout(() => setRouteText(`Last shift: ${dutyStatus === 'on-duty' ? 'ON' : 'OFF'}`), 1400));
      seq.push(window.setTimeout(() => setRouteText(`Routing to Home → ${dutyStatus === 'on-duty' ? 'online 🟢' : 'offline ⚪'}`), 2100));
    }

    return () => seq.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const orb1Size = theme.spacing['70'];
  const orb2Size = theme.spacing['70'];

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <Svg height="100%" width="100%" style={StyleSheet.absoluteFillObject}>
        <Defs>
          <RadialGradient id="bg" cx="50%" cy="38%" r="62%">
            <Stop offset="0%" stopColor={theme.palette.forest} />
            <Stop offset="55%" stopColor={theme.palette.deepForest} />
            <Stop offset="100%" stopColor={theme.palette.midnight} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#bg)" />
      </Svg>

      {/* Blurred Blobs */}
      <Animated.View style={[styles.orb, styles.orb1, orb1Style]} pointerEvents="none">
        <Svg width={orb1Size} height={orb1Size}>
          <Defs>
            <RadialGradient id="orb1g" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={theme.palette.sage} stopOpacity={0.35} />
              <Stop offset="100%" stopColor={theme.palette.sage} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={orb1Size / 2} cy={orb1Size / 2} r={orb1Size / 2} fill="url(#orb1g)" />
        </Svg>
      </Animated.View>

      <Animated.View style={[styles.orb, styles.orb2, orb2Style]} pointerEvents="none">
        <Svg width={orb2Size} height={orb2Size}>
          <Defs>
            <RadialGradient id="orb2g" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={theme.palette.amber} stopOpacity={0.22} />
              <Stop offset="100%" stopColor={theme.palette.amber} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={orb2Size / 2} cy={orb2Size / 2} r={orb2Size / 2} fill="url(#orb2g)" />
        </Svg>
      </Animated.View>

      {/* Center Content */}
      <Animated.View style={[styles.splashCenter, logoAnimatedStyle]}>
        <View style={styles.logoMark}>
          <Animated.View style={[styles.logoRing, pulseRing.animatedStyle]} />
          <Image
            source={require('@/assets/images/ridersplashlogo.png')}
            style={{ width: 96, height: 96, borderRadius: 28 }}
            resizeMode="contain"
          />
        </View>

        <Animated.Text entering={FadeInUp.delay(300).duration(600)} style={styles.brandName}>
          Turtu
        </Animated.Text>
        
        <Animated.View entering={FadeInUp.delay(420).duration(600)} style={styles.riderTag}>
          <Ionicons name="star" size={11} color={theme.palette.white} />
          <ThemedText style={styles.riderTagText}>Rider Partner</ThemedText>
        </Animated.View>

        <Animated.Text entering={FadeInUp.delay(500).duration(600)} style={styles.brandSub}>
          Your neighbourhood. You deliver it.
        </Animated.Text>
      </Animated.View>

      {/* Loading & Status Row */}
      <Animated.View style={[styles.splashFoot, bottomAnimatedStyle]}>
        <View style={styles.loaderTrack}>
          <Animated.View style={[styles.loaderFill, progressBarStyle]} />
        </View>
        <View style={styles.routeStatus}>
          <Animated.View style={[styles.dot, pulseRing.animatedStyle]} />
          <ThemedText style={styles.routeText}>{routeText}</ThemedText>
        </View>
      </Animated.View>

      <ThemedText style={styles.versionStr}>Turtu Rider · v2.4.0</ThemedText>

      {/* Force Update Gate */}
      {isForceUpdate && (
        <Animated.View entering={FadeInUp.duration(400)} style={styles.gate}>
          <View style={styles.gateCard}>
            <View style={styles.gateIcon}>
              <Svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <Path d="M12 19V5M12 5l-6 6M12 5l6 6" stroke={theme.palette.forest} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </Svg>
            </View>
            <ThemedText style={styles.gateTitle}>Update required</ThemedText>
            <ThemedText style={styles.gateSub}>
              A new version of the Turtu Rider app is available. Please update to keep delivering.
            </ThemedText>
            <View style={styles.gateBtn}>
              <ThemedText style={styles.gateBtnText}>Update now</ThemedText>
            </View>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

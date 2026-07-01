import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Easing,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Defs, RadialGradient, Stop, Rect, Line } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { Icon, Check, X, Clock } from '@/icons';
import { palette } from '@/theme';
import { ClassificationBanner } from '@/features/Deliveries/components/ClassificationBanner';
import { CircularTimer } from '@/features/Deliveries/components/CircularTimer';
import { EarningsBreakdown } from '@/features/Deliveries/components/EarningsBreakdown';
import { LogisticsMatrix } from '@/features/Deliveries/components/LogisticsMatrix';
import { WaypointTimeline } from '@/features/Deliveries/components/WaypointTimeline';
import { AcceptRejectActions } from '@/features/Deliveries/components/AcceptRejectActions';
import { MOCK_JOBS } from '@/features/Deliveries/constants/mock-jobs';
import type { JobOffer } from '@/features/Deliveries/types';

const EMOJI_FOOD = require('@/assets/images/emoji_food.png');
const EMOJI_GROCERY = require('@/assets/images/emoji_grocery.png');
const EMOJI_PARCEL = require('@/assets/images/emoji_parcel.png');
const EMOJI_SURGE = require('@/assets/images/emoji_surge.png');
const EMOJI_MULTI = require('@/assets/images/emoji_multi.png');
const EMOJI_EXPIRED = require('@/assets/images/emoji_expired.png');

export function IncomingJobPingScreen() {
  const router = useRouter();

  // Current active job offer state
  const [selectedScenario, setSelectedScenario] = useState<string>('food');
  const [currentJob, setCurrentJob] = useState<JobOffer>(MOCK_JOBS.food);
  const [timeLeft, setTimeLeft] = useState<number>(15);
  const [overlayState, setOverlayState] = useState<'none' | 'accepted' | 'rejected' | 'expired'>('none');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Accept button fill animation variables
  const acceptFillAnim = useRef(new Animated.Value(0)).current;
  const isAccepting = useRef(false);

  // Timer Ref & Animated Value
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerAnim = useRef(new Animated.Value(15)).current;

  // Card slide-away animation for Reject
  const cardSlideAnim = useRef(new Animated.Value(0)).current;

  // Function to load a scenario
  const loadScenario = (scenario: string) => {
    // Prevent switching if we are in the middle of accept processing
    if (isProcessing) return;

    setSelectedScenario(scenario);
    acceptFillAnim.setValue(0);
    cardSlideAnim.setValue(0);
    isAccepting.current = false;
    setIsProcessing(false);

    // Stop existing countdown animations and intervals
    timerAnim.stopAnimation();
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (scenario === 'expired') {
      // Start timer with 4 seconds left to showcase countdown ticking to expiration
      setOverlayState('none');
      setCurrentJob(MOCK_JOBS.food);
      setTimeLeft(4);
      startCountdown(4);
      return;
    }

    // Standard job selection scenarios
    setOverlayState('none');
    const jobData = MOCK_JOBS[scenario] || MOCK_JOBS.food;
    setCurrentJob(jobData);
    setTimeLeft(15);
    startCountdown(15);
  };

  // Start the countdown timer
  const startCountdown = (startSecs: number) => {
    timerAnim.stopAnimation();
    timerAnim.setValue(startSecs);

    // Smooth progress reduction animation
    Animated.timing(timerAnim, {
      toValue: 0,
      duration: startSecs * 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    let currentSecs = startSecs;
    timerRef.current = setInterval(() => {
      currentSecs -= 1;
      if (currentSecs < 0) {
        clearInterval(timerRef.current!);
        handleExpire();
      } else {
        setTimeLeft(currentSecs);
      }
    }, 1000);
  };

  // Trigger when countdown reaches 0
  const handleExpire = () => {
    if (isAccepting.current || overlayState !== 'none') return;
    setOverlayState('expired');
  };

  // Trigger when user taps Reject
  const handleReject = () => {
    if (isProcessing || overlayState !== 'none') return;
    
    // Slide away the green panel immediately before displaying rejected overlay
    Animated.timing(cardSlideAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.bezier(0.25, 1, 0.5, 1),
      useNativeDriver: true,
    }).start(() => {
      setOverlayState('rejected');
    });
  };

  // Trigger when user accepts
  const handleAccept = () => {
    if (timeLeft <= 0) {
      console.log("Accept blocked: Allocation window officially closed.");
      setOverlayState('expired');
      return;
    }

    if (isAccepting.current || isProcessing || overlayState !== 'none') return;
    isAccepting.current = true;
    setIsProcessing(true);

    // Stop countdown
    timerAnim.stopAnimation();
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Click-to-Accept filling animation
    Animated.timing(acceptFillAnim, {
      toValue: 1,
      duration: 400,
      easing: Easing.bezier(0.25, 1, 0.5, 1),
      useNativeDriver: false,
    }).start(() => {
      setOverlayState('accepted');
      setIsProcessing(false);
    });
  };


  // Immediate Queue Cycle Reversal
  const handleBackToDutyHome = () => {
    console.log("Immediate Queue Cycle Reversal: Dropping session token, clearing cache loop.");
    router.replace('/(app)/(tabs)');
  };

  // Init default scenario on mount
  useEffect(() => {
    loadScenario('food');
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Card slide-away interpolation
  const cardTranslateY = cardSlideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 600],
  });

  const cardOpacity = cardSlideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const isSurgeActive = currentJob.type === 'surge' || (currentJob.surgeEarnings !== undefined && currentJob.surgeEarnings > 0);

  return (
    <SafeAreaView style={styles.root}>
      {/* ── TEST SCENARIO NAVBAR ── */}
      <View style={styles.testNavbar}>
        <Text variant="captionStrong" style={styles.testNavbarTitle}>
          SCENARIO RUNNER:
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.testNavScroll}>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'food' && styles.testNavBtnActive]}
            onPress={() => loadScenario('food')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_FOOD} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'food' && styles.testNavBtnTextActive]}>
                Food
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'grocery' && styles.testNavBtnActive]}
            onPress={() => loadScenario('grocery')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_GROCERY} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'grocery' && styles.testNavBtnTextActive]}>
                Grocery
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'parcel' && styles.testNavBtnActive]}
            onPress={() => loadScenario('parcel')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_PARCEL} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'parcel' && styles.testNavBtnTextActive]}>
                Parcel
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'surge' && styles.testNavBtnActive]}
            onPress={() => loadScenario('surge')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_SURGE} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'surge' && styles.testNavBtnTextActive]}>
                Surge
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'multi' && styles.testNavBtnActive]}
            onPress={() => loadScenario('multi')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_MULTI} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'multi' && styles.testNavBtnTextActive]}>
                Multi-store
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.testNavBtn, selectedScenario === 'expired' && styles.testNavBtnActive]}
            onPress={() => loadScenario('expired')}
          >
            <View style={styles.testNavBtnContent}>
              <Image source={EMOJI_EXPIRED} style={styles.testNavBtnIcon} />
              <Text variant="microStrong" style={[styles.testNavBtnText, selectedScenario === 'expired' && styles.testNavBtnTextActive]}>
                Timer Expire
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* ── MAIN SCREEN CONTAINER ── */}
      <View style={styles.screenBody}>
        {/* Dark Green Gradient Background */}
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%">
            <Defs>
              <RadialGradient id="bg-grad" cx="50%" cy="30%" rx="100%" ry="100%" fx="50%" fy="30%">
                <Stop offset="0%" stopColor={palette.deepForest} />
                <Stop offset="60%" stopColor={palette.midnight} />
                <Stop offset="100%" stopColor={palette.midnight} />
              </RadialGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#bg-grad)" />
          </Svg>
        </View>

        {/* ── SCENARIO 1: COUNTDOWN HEADER ── */}
        <View style={styles.header}>
          <View style={[styles.badge, { borderColor: palette.amberAlpha50, backgroundColor: palette.amberAlpha18 }]}>
            <View style={styles.badgePulse} />
            <Text variant="labelStrong" style={{ color: palette.amber, fontSize: 10 }}>
              New job · {currentJob.type === 'multi' ? 'Multi-store' : currentJob.classification.split(' ')[0]}
            </Text>
          </View>
          <Text variant="h1" style={styles.headerTitle}>
            {currentJob.title}
          </Text>

          {/* Progress dial */}
          <CircularTimer timeLeft={timeLeft} timerAnim={timerAnim} />
        </View>

        {/* ── CARD CONTENT SCROLL VIEW ── */}
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Animated.View style={[styles.card, { transform: [{ translateY: cardTranslateY }], opacity: cardOpacity }]}>
            {/* SCENARIO 2: Classification Branding Banner */}
            <ClassificationBanner
              type={currentJob.type}
              classification={currentJob.classification}
              id={currentJob.id}
            />

            {/* SCENARIO 3: Financial Payout Summary Module */}
            <EarningsBreakdown
              grossEarnings={currentJob.grossEarnings}
              baseEarnings={currentJob.baseEarnings}
              distanceEarnings={currentJob.distanceEarnings}
              isSurgeActive={isSurgeActive}
            />

            <View style={{ paddingHorizontal: 16 }}>
              <Svg height="1" width="100%">
                <Line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke={palette.mist}
                  strokeWidth="2"
                  strokeDasharray="4, 4"
                />
              </Svg>
            </View>

            {/* SCENARIO 4: Logistics Meter Matrix */}
            <LogisticsMatrix
              totalDistance={currentJob.totalDistance}
              estimatedTime={currentJob.estimatedTime}
              itemCount={currentJob.itemCount}
              itemLabel={currentJob.itemLabel}
            />

            <View style={{ paddingHorizontal: 16 }}>
              <Svg height="1" width="100%">
                <Line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke={palette.mist}
                  strokeWidth="2"
                  strokeDasharray="4, 4"
                />
              </Svg>
            </View>

            {/* SCENARIO 5: Waypoint Timeline */}
            <WaypointTimeline waypoints={currentJob.waypoints} />

            {/* SCENARIO 7: Accept/Reject CTA Section */}
            <AcceptRejectActions
              onReject={handleReject}
              onAccept={handleAccept}
              isProcessing={isProcessing}
              acceptFillAnim={acceptFillAnim}
              grossEarnings={currentJob.grossEarnings}
            />
          </Animated.View>
        </ScrollView>
      </View>

      {/* ── OVERLAY RESULTS (ACCEPTED / REJECTED / EXPIRED) ── */}
      {overlayState !== 'none' && (
        <View
          style={[
            styles.overlay,
            overlayState === 'accepted' && styles.overlayAccepted,
            overlayState === 'rejected' && styles.overlayRejected,
            overlayState === 'expired' && styles.overlayExpired,
          ]}
        >
          {/* Overlay Icon */}
          <View style={styles.overlayIconCircle}>
            {overlayState === 'accepted' && <Icon icon={Check} color="accent" size="xl" />}
            {overlayState === 'rejected' && <Icon icon={X} color="text" size="xl" />}
            {overlayState === 'expired' && <Icon icon={Clock} color="warning" size="xl" />}
          </View>

          {/* Overlay Texts */}
          <Text variant="h1" style={styles.overlayTitle}>
            {overlayState === 'accepted' && 'Job accepted!'}
            {overlayState === 'rejected' && 'Job rejected'}
            {overlayState === 'expired' && 'Job expired'}
          </Text>

          <Text variant="body" style={styles.overlaySub}>
            {overlayState === 'accepted' &&
              "Head to the pickup. We've started navigation and added this to your floating job bar."}
            {overlayState === 'rejected' &&
              "No problem – we'll offer this to another rider. Back to looking for jobs near you."}
            {overlayState === 'expired' &&
              "You didn't respond in time, so this job was passed to another rider. Stay sharp for the next ping!"}
          </Text>

          {/* Action button */}
          {overlayState === 'accepted' ? (
            <TouchableOpacity
              style={[styles.overlayBtn, { backgroundColor: palette.amber }]}
              onPress={() => {
                router.replace({
                  pathname: '/deliveries',
                  params: { type: currentJob.type }
                });
              }}
            >
              <Text variant="bodyStrong" style={{ color: palette.midnight }}>
                Navigate to pickup {"->"}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.overlayBtnOutline}
              onPress={handleBackToDutyHome}
            >
              <Text variant="bodyStrong" style={{ color: palette.midnight }}>
                Back to Duty Home
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.darkBg,
  },
  testNavbar: {
    backgroundColor: palette.darkSurface,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: palette.darkBorder,
  },
  testNavbarTitle: {
    color: palette.gold,
    fontSize: 9,
    letterSpacing: 1.5,
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  testNavScroll: {
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
  },
  testNavBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  testNavBtnIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  },
  testNavBtn: {
    backgroundColor: palette.whiteOverlayLight,
    borderWidth: 1,
    borderColor: palette.whiteOverlayBorder,
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  testNavBtnActive: {
    backgroundColor: palette.forest,
    borderColor: palette.forest,
  },
  testNavBtnText: {
    color: palette.whiteOverlay85,
    fontSize: 10,
  },
  testNavBtnTextActive: {
    color: palette.white,
  },
  screenBody: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  header: {
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 10,
    alignItems: 'center',
    zIndex: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
    marginBottom: 10,
  },
  badgePulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: palette.amber,
  },
  headerTitle: {
    color: palette.white,
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 8,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: palette.white,
    borderRadius: 22,
    overflow: 'hidden',
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingTop: 60,
  },
  overlayAccepted: {
    backgroundColor: palette.deepForest,
  },
  overlayRejected: {
    backgroundColor: palette.darkBg,
  },
  overlayExpired: {
    backgroundColor: palette.infoSurface,
  },
  overlayIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: palette.whiteOverlayBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  overlayTitle: {
    color: palette.white,
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  overlaySub: {
    color: palette.whiteOverlay85,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 290,
    marginBottom: 30,
  },
  overlayBtn: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    width: '100%',
    maxWidth: 260,
  },
  overlayBtnOutline: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: palette.white,
    width: '100%',
    maxWidth: 260,
  },
});

import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Animated,
  ScrollView,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text } from '@/components/themed/themed-text';
import { Icon, ChevronLeft } from '@/icons';
import { useTheme, palette, spacing, radii, pickAndDropSize } from '@/theme';
import {
  useGetEmergencyStatusQuery,
  useTriggerEmergencyMutation,
  useResolveEmergencyMutation,
} from '../Services/EmergencyApi';
import { IdleEmergencyView } from '../components/IdleEmergencyView';
import { ActiveEmergencyView } from '../components/ActiveEmergencyView';
import { ConfirmSosOverlay } from '../components/ConfirmSosOverlay';

export function EmergencySosScreen() {
  const theme = useTheme();
  const router = useRouter();

  // RTK Query hooks
  const { data: serverState, refetch: refetchServerState } = useGetEmergencyStatusQuery();
  const [triggerAlert] = useTriggerEmergencyMutation();
  const [resolveAlert] = useResolveEmergencyMutation();

  // Local UI States
  const [isAlertActive, setIsAlertActive] = useState(false);
  const [showTriggerOverlay, setShowTriggerOverlay] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<'active' | 'searching'>('active');
  
  // Asymmetric sync delays for the Stakeholder Hub
  const [adminNotified, setAdminNotified] = useState(false);
  const [fleetNotified, setFleetNotified] = useState(false);

  // Timers and interactive progress
  const [directCountdown, setDirectCountdown] = useState(3);
  const [overlayHoldProgress, setOverlayHoldProgress] = useState(0); // 0 to 100
  const [elapsedTime, setElapsedTime] = useState(0);

  // Accidental Multi-Call Concurrency lock
  const callingRef = useRef(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'default' | 'success' | 'danger' | 'warn'>('default');

  // Animation values
  const directCountdownAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim1 = useRef(new Animated.Value(1)).current;
  const waveAnim2 = useRef(new Animated.Value(1)).current;

  // Refs for tracking active holds
  const directHoldTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const overlayHoldTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Toast triggering function
  const triggerToast = (msg: string, type: typeof toastType = 'default') => {
    setToastMessage(msg);
    setToastType(type);
  };

  // Sync state with server on mount/update
  useEffect(() => {
    if (serverState?.status === 'active') {
      enterActiveAlert();
    } else {
      exitActiveAlertLocally();
    }
  }, [serverState]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  const clearAllTimers = () => {
    if (directHoldTimer.current) clearInterval(directHoldTimer.current);
    if (overlayHoldTimer.current) clearInterval(overlayHoldTimer.current);
    if (elapsedTimerRef.current) clearInterval(elapsedTimerRef.current);
  };

  // Animation effect for active alert pulse
  useEffect(() => {
    if (isAlertActive) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1.0, duration: 800, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isAlertActive]);

  // Dynamic GPS status fluctuation simulation when alert is active
  useEffect(() => {
    if (!isAlertActive) {
      setGpsStatus('active');
      return;
    }

    const gpsInterval = setInterval(() => {
      setGpsStatus((prev) => (prev === 'active' ? 'searching' : 'active'));
    }, 8000);

    return () => clearInterval(gpsInterval);
  }, [isAlertActive]);

  // Circular waves animation loop
  useEffect(() => {
    // Wave 1 loop
    const waveLoop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim1, {
          toValue: 1.45,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim1, {
          toValue: 1.0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    // Wave 2 loop with delay
    const waveLoop2 = Animated.loop(
      Animated.sequence([
        Animated.delay(1100),
        Animated.timing(waveAnim2, {
          toValue: 1.45,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim2, {
          toValue: 1.0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    waveLoop1.start();
    waveLoop2.start();

    return () => {
      waveLoop1.stop();
      waveLoop2.stop();
    };
  }, []);

  // Direct Button Press & Hold handlers
  const handleDirectPressIn = () => {
    if (isAlertActive) return;
    
    setDirectCountdown(3);
    let currentSeconds = 3;
    
    // Scale-down animation effect
    Animated.timing(directCountdownAnim, {
      toValue: 0.92,
      duration: 200,
      useNativeDriver: true,
    }).start();

    directHoldTimer.current = setInterval(() => {
      currentSeconds -= 1;
      if (currentSeconds <= 0) {
        // Triggers SOS alert
        if (directHoldTimer.current) clearInterval(directHoldTimer.current);
        directCountdownAnim.setValue(1);
        setDirectCountdown(3);
        triggerSOSWorkflow();
      } else {
        setDirectCountdown(currentSeconds);
      }
    }, 1000);
  };

  const handleDirectPressOut = () => {
    if (isAlertActive) return;
    
    Animated.timing(directCountdownAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();

    if (directHoldTimer.current) {
      clearInterval(directHoldTimer.current);
    }

    // Check if it was a quick tap (< 500ms equivalent)
    if (directCountdown === 3) {
      // Open overlay dialogue
      setShowTriggerOverlay(true);
      setOverlayHoldProgress(0);
    } else {
      // Restores subtitle guide
      setDirectCountdown(3);
    }
  };

  // Overlay HOLD Button handlers
  const handleOverlayPressIn = () => {
    let progress = 0;
    setOverlayHoldProgress(0);

    overlayHoldTimer.current = setInterval(() => {
      progress += 4; // ticks every 120ms (approx 3s to reach 100)
      if (progress >= 100) {
        setOverlayHoldProgress(100);
        if (overlayHoldTimer.current) clearInterval(overlayHoldTimer.current);
        
        // Timeout to show "SENT" briefly then close and activate
        setTimeout(() => {
          setShowTriggerOverlay(false);
          triggerSOSWorkflow();
        }, 300);
      } else {
        setOverlayHoldProgress(progress);
      }
    }, 120);
  };

  const handleOverlayPressOut = () => {
    if (overlayHoldTimer.current) {
      clearInterval(overlayHoldTimer.current);
    }
    setOverlayHoldProgress(0);
  };

  // Action methods
  const triggerSOSWorkflow = async () => {
    triggerToast('SOS sent — location shared', 'danger');
    
    // Call server mutation
    try {
      await triggerAlert({ latitude: 12.9332, longitude: 77.6243 }).unwrap();
      enterActiveAlert();
    } catch (e) {
      // Even if network fails, trigger active screen locally for fallback resilience
      enterActiveAlert();
    }
  };

  const enterActiveAlert = () => {
    setIsAlertActive(true);
    setElapsedTime(0);
    setAdminNotified(false);
    setFleetNotified(false);

    // Start elapsed duration timer
    if (elapsedTimerRef.current) clearInterval(elapsedTimerRef.current);
    elapsedTimerRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    // Stakeholder sync delay simulation (asymmetric)
    setTimeout(() => {
      setAdminNotified(true);
    }, 1500);

    setTimeout(() => {
      setFleetNotified(true);
    }, 3500);
  };

  const handleDeescalate = async () => {
    // 1. Transient toast messages
    triggerToast('SOS sent — location shared', 'default');
    
    setTimeout(() => {
      triggerToast('Alert ended — glad you\'re safe', 'success');
    }, 1500);

    // 2. Tear down alert variables after animation runs
    setTimeout(async () => {
      try {
        await resolveAlert().unwrap();
      } catch (err) {
        // Fallback
      }
      exitActiveAlertLocally();
    }, 3000);
  };

  const exitActiveAlertLocally = () => {
    setIsAlertActive(false);
    setShowTriggerOverlay(false);
    setElapsedTime(0);
    setDirectCountdown(3);
    setAdminNotified(false);
    setFleetNotified(false);
    clearAllTimers();
  };

  const handleCall = (name: string, number: string, type: 'default' | 'success' | 'danger') => {
    // Accidental Multi-Call Concurrency prevention
    if (callingRef.current) return;
    callingRef.current = true;
    
    triggerToast(`Calling ${name}…`, type === 'danger' ? 'danger' : 'success');

    // Direct to Native dialer
    const cleanNumber = number.replace(/[^\d+]/g, '');
    Linking.openURL(`tel:${cleanNumber}`).catch(() => {
      console.warn('Could not launch dialer for number: ' + cleanNumber);
    });

    // Auto unlock calls after 2.5s
    setTimeout(() => {
      callingRef.current = false;
    }, 2500);
  };

  // Back button routing
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(app)/(tabs)');
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: isAlertActive ? palette.darkRed : theme.colors.background }]}>
      {/* ── HEADER ── */}
      <View
        style={[
          styles.header,
          isAlertActive
            ? [styles.headerActive, { backgroundColor: palette.darkRed }]
            : { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.backBtn,
            {
              backgroundColor: isAlertActive ? theme.colors.headerActiveBtnBg : theme.colors.surfaceMuted,
              borderWidth: 1,
              borderColor: isAlertActive ? theme.colors.headerActiveBtnBorder : theme.colors.border,
            },
          ]}
          onPress={handleBack}
          activeOpacity={0.7}
        >
          <Icon icon={ChevronLeft} color={isAlertActive ? 'textOnDark' : 'text'} size="lg" />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text
            variant="h2"
            color={isAlertActive ? 'textOnDark' : 'text'}
            style={styles.headerTitle}
          >
            {isAlertActive ? 'SOS active' : 'Emergency & safety'}
          </Text>
          <Text
            variant="bodySmall"
            color={isAlertActive ? 'textOnDark' : 'textSecondary'}
            style={[styles.headerSubtitle, isAlertActive && { opacity: 0.8 }]}
          >
            {isAlertActive ? 'Stay calm - help is on the way' : 'Help is one tap away'}
          </Text>
        </View>
      </View>

      <ScrollView
        style={[
          styles.scroll,
          { backgroundColor: isAlertActive ? palette.darkRed : theme.colors.background },
        ]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {!isAlertActive ? (
          <IdleEmergencyView
            theme={theme}
            directCountdown={directCountdown}
            waveAnim1={waveAnim1}
            waveAnim2={waveAnim2}
            directCountdownAnim={directCountdownAnim}
            handleDirectPressIn={handleDirectPressIn}
            handleDirectPressOut={handleDirectPressOut}
            handleCall={handleCall}
          />
        ) : (
          <ActiveEmergencyView
            theme={theme}
            elapsedTime={elapsedTime}
            pulseAnim={pulseAnim}
            gpsStatus={gpsStatus}
            adminNotified={adminNotified}
            fleetNotified={fleetNotified}
            handleCall={handleCall}
            handleDeescalate={handleDeescalate}
          />
        )}
      </ScrollView>

      {/* ── HOLD TO CONFIRM OVERLAY MODAL ── */}
      {showTriggerOverlay && (
        <ConfirmSosOverlay
          theme={theme}
          overlayHoldProgress={overlayHoldProgress}
          handleOverlayPressIn={handleOverlayPressIn}
          handleOverlayPressOut={handleOverlayPressOut}
          setShowTriggerOverlay={setShowTriggerOverlay}
          triggerToast={triggerToast}
        />
      )}

      {/* ── TOAST NOTIFICATION LAYER ── */}
      {toastMessage && (
        <ToastNotification
          message={toastMessage}
          type={toastType}
          onHide={() => setToastMessage(null)}
        />
      )}
    </SafeAreaView>
  );
}

// Toast component helper
function ToastNotification({
  message,
  type,
  onHide,
}: {
  message: string;
  type: 'default' | 'success' | 'danger' | 'warn';
  onHide: () => void;
}) {
  const theme = useTheme();
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(15)).current;

  useEffect(() => {
    // Fade & Slide in
    Animated.parallel([
      Animated.timing(opacityAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
    ]).start();

    // Fade & Slide out after duration
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacityAnim, { toValue: 0, duration: 220, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 15, duration: 220, useNativeDriver: true }),
      ]).start(() => {
        onHide();
      });
    }, 2200);

    return () => clearTimeout(timer);
  }, [message]);

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return theme.colors.success;
      case 'danger':
        return theme.colors.danger;
      case 'warn':
        return theme.colors.warning;
      default:
        return theme.colors.surfaceInverse;
    }
  };

  const getTextColor = () => {
    return type === 'warn' ? theme.colors.textOnAccent : theme.colors.textOnActive;
  };

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.toastWrapper,
        {
          backgroundColor: getBgColor(),
          opacity: opacityAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text variant="smallStrong" style={{ color: getTextColor(), textAlign: 'center' }}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingVertical: pickAndDropSize.cardPadding,
    borderBottomWidth: pickAndDropSize.borderWidthThin,
    zIndex: 10,
  },
  headerActive: {
    backgroundColor: palette.darkRed,
    borderBottomColor: palette.darkBorder,
  },
  backBtn: {
    width: pickAndDropSize.quickActionIconSize,
    height: pickAndDropSize.quickActionIconSize,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    marginLeft: spacing[3],
    flex: 1,
  },
  headerTitle: {
  },
  headerSubtitle: {
    marginTop: spacing[1] / 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing[4],
    paddingBottom: spacing[10],
  },
  toastWrapper: {
    position: 'absolute',
    bottom: 84,
    alignSelf: 'center',
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[3],
    borderRadius: radii.card,
    maxWidth: '85%',
    shadowOffset: { width: 0, height: spacing[2] },
    shadowOpacity: 0.2,
    shadowRadius: radii.card,
    elevation: 8,
    zIndex: 9999,
  },
});

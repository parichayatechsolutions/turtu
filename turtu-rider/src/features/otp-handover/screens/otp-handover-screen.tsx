import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView, Platform, Switch, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { Icon } from '@/icons';
import { ArrowLeft, CornerUpRight, Navigation, Check, Camera, ShieldAlert, Lock } from 'lucide-react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useGetHandoverJobQuery, useValidateOtpMutation, useUploadProofPhotoMutation } from '../services/otp-handover-api';
import { setStep, setEnteredOtp, setOtpError, setProofPhoto, resetHandover } from '../store/otp-handover-slice';
import { CustomerCard } from '../components/customer-card';
import { OtpKeypad } from '../components/otp-keypad';
import { ContactlessPanel } from '../components/contactless-panel';
import { useToast } from '@/components/ui/toast/ToastContext';

export function OtpHandoverScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { show } = useToast();

  const { step, enteredOtp, isOtpError, proofPhotoUri } = useAppSelector((state) => state.otpHandover);
  const { data: job, isLoading } = useGetHandoverJobQuery();
  const [validateOtp, { isLoading: isValidating }] = useValidateOtpMutation();
  const [uploadProof, { isLoading: isUploading }] = useUploadProofPhotoMutation();

  const [contactlessOn, setContactlessOn] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(resetHandover());
    };
  }, [dispatch]);

  const handleReached = () => {
    dispatch(setStep('arrived'));
    show('You’ve arrived — complete handover', 'info');
  };

  const handleToggleContactless = (val: boolean) => {
    setContactlessOn(val);
    if (val) {
      dispatch(setStep('contactless'));
      show('Contactless drop enabled', 'warning');
    } else {
      dispatch(setStep('arrived'));
      dispatch(setProofPhoto(null));
    }
  };

  const handleComplete = async () => {
    if (!job) return;
    
    if (contactlessOn) {
      dispatch(setStep('delivered'));
    } else {
      try {
        await validateOtp({ orderId: job.orderId, otp: enteredOtp }).unwrap();
        dispatch(setStep('delivered'));
      } catch (err) {
        dispatch(setOtpError(true));
        show('Incorrect OTP', 'error');
      }
    }
  };

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        show('Camera permission is required to take a proof photo', 'error');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const photoUri = result.assets[0].uri;
        await uploadProof({ orderId: job!.orderId, photoUri }).unwrap();
        // Save the local URI to display the real photo in the UI dynamically
        dispatch(setProofPhoto(photoUri));
        show('Proof photo captured', 'success');
      }
    } catch (err) {
      show('Photo capture failed', 'error');
    }
  };

  // When step changes to delivered, navigate to the final delivered screen
  useEffect(() => {
    if (step === 'delivered') {
      router.replace('/(app)/deliveries/delivered');
    }
  }, [step, router]);

  if (isLoading || !job) {
    return (
      <Screen padding="none">
        <View style={{ flex: 1, backgroundColor: theme.colors.background }} />
      </Screen>
    );
  }

  const isCompleteDisabled = contactlessOn 
    ? !proofPhotoUri || isUploading
    : enteredOtp.length < 4 || isValidating;

  return (
    <Screen padding="none" edges={['top']} style={{ backgroundColor: theme.colors.mapBase }}>
      {/* MOCK MAP BACKGROUND */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.mapBase }]} pointerEvents="none">
        <View style={[styles.mapRoad, { top: '30%', left: 0, right: 0, height: 16 }]} />
        <View style={[styles.mapRoad, { top: 0, bottom: 0, left: '35%', width: 14 }]} />
        <View style={[styles.mapRoad, { top: '36%', left: '-10%', width: '130%', height: 11, transform: [{ rotate: '-14deg' }] }]} />
        {/* Mock Route Line */}
        <View style={styles.mockRouteBox}>
          <View style={styles.mockRouteGlow} />
          <View style={styles.mockRouteDash} />
        </View>
        {/* Destination Pin */}
        <View style={styles.dropPin}>
          <View style={styles.dropPinBubble}>
            <ThemedText style={styles.dropPinText}>{job.customer.fullName}</ThemedText>
          </View>
          <View style={styles.dropPinTip} />
        </View>
        {/* You Dot */}
        <View style={styles.youDot}>
          <View style={styles.youDotInner} />
        </View>
      </View>

      {/* TOP BANNER */}
      <View style={styles.topBannerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.8}>
          <Icon icon={ArrowLeft} size={22} color="secondary" />
        </TouchableOpacity>
        
        <View style={[styles.navBanner, { backgroundColor: palette.midnight }]}>
          <View style={[styles.navTurn, { backgroundColor: palette.forest }]}>
            <Icon icon={step === 'enroute' ? CornerUpRight : Navigation} size={20} color="primaryOn" />
          </View>
          <View style={styles.navBannerText}>
            <ThemedText variant="bodyStrong" color="textOnDark">
              {step === 'enroute' 
                ? job.navigation.instruction 
                : step === 'contactless'
                  ? 'Contactless drop' 
                  : "You've arrived"}
            </ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textOverlaySecondary, fontFamily: 'monospace' }}>
              {step === 'enroute' 
                ? job.navigation.distanceText 
                : step === 'contactless'
                  ? 'Leave at the door & capture proof' 
                  : 'Hand over the order to complete delivery'}
            </ThemedText>
          </View>
        </View>
      </View>

      {/* BOTTOM SHEET */}
      <View style={[styles.sheet, { backgroundColor: theme.colors.surface, paddingBottom: Math.max(insets.bottom, 24) }]}>
        <View style={styles.sheetHandle} />
        
        <ScrollView style={styles.sheetScroll} contentContainerStyle={styles.sheetContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <ThemedText variant="caption" style={styles.statusLabel}>
              {step === 'enroute' ? 'ON THE WAY' : step === 'contactless' ? 'CONTACTLESS' : 'ARRIVED'}
            </ThemedText>
            <ThemedText variant="h2" style={styles.ahTitle}>
              {step === 'enroute' ? `Delivering to ${job.customer.firstName}` : step === 'contactless' ? 'Proof of delivery' : 'Complete the handover'}
            </ThemedText>
          </View>

          <CustomerCard customer={job.customer} />

          <View style={styles.maskedNote}>
            <Icon icon={Lock} size={12} color="textSecondary" />
            <ThemedText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>
              Calls are masked — the customer's number stays private
            </ThemedText>
          </View>

          {step === 'enroute' ? (
            <>
              <View style={styles.enrouteHint}>
                <ThemedText variant="caption" color="textSecondary">
                  Drive safe — the OTP step opens when you arrive.
                </ThemedText>
              </View>
              <TouchableOpacity style={[styles.cta, { backgroundColor: theme.colors.primary }]} onPress={handleReached}>
                <ThemedText variant="bodyStrong" color="textOnDark">I've reached the customer</ThemedText>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Handover Flow */}
              <View style={styles.handoverSection}>
                {step === 'contactless' ? (
                  <ContactlessPanel 
                    proofPhotoUri={proofPhotoUri}
                    onTakePhoto={handleTakePhoto}
                    onRetakePhoto={() => dispatch(setProofPhoto(null))}
                  />
                ) : (
                  <View style={styles.otpWrapper}>
                    <ThemedText variant="bodyStrong">Enter delivery OTP</ThemedText>
                    <ThemedText variant="caption" color="textSecondary" style={styles.otpSub}>
                      Ask <ThemedText variant="caption" color="text">{job.customer.firstName}</ThemedText> for the 4-digit code in their Turtu app to confirm delivery.
                    </ThemedText>
                    
                    <OtpKeypad 
                      otp={enteredOtp} 
                      onOtpChange={(val) => dispatch(setEnteredOtp(val))} 
                      isError={isOtpError} 
                    />
                  </View>
                )}
              </View>

              {/* Contactless Toggle */}
              <View style={[styles.contactlessToggle, { borderColor: theme.colors.border }]}>
                <View style={[styles.ctIcon, { backgroundColor: theme.colors.successSurface }]}>
                  <Icon icon={Camera} size={18} color="primary" />
                </View>
                <View style={styles.ctInfo}>
                  <ThemedText variant="bodyStrong">Contactless delivery</ThemedText>
                  <ThemedText variant="caption" color="textSecondary">
                    {contactlessOn ? 'Switch off to enter OTP instead' : 'No OTP — drop & take a proof photo'}
                  </ThemedText>
                </View>
                <Switch 
                  value={contactlessOn} 
                  onValueChange={handleToggleContactless}
                  trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                  thumbColor={palette.white}
                />
              </View>

              <TouchableOpacity 
                style={[
                  styles.cta, 
                  isCompleteDisabled ? { backgroundColor: theme.colors.surfaceMuted } : { backgroundColor: theme.colors.primary }
                ]} 
                disabled={isCompleteDisabled}
                onPress={handleComplete}
                activeOpacity={0.8}
              >
                <ThemedText variant="bodyStrong" style={{ color: isCompleteDisabled ? theme.colors.textPlaceholder : theme.colors.textOnActive }}>
                  {contactlessOn ? (proofPhotoUri ? 'Mark as delivered' : 'Take proof photo to complete') : (enteredOtp.length === 4 ? 'Confirm delivery' : 'Enter OTP to complete')}
                </ThemedText>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapRoad: {
    position: 'absolute',
    backgroundColor: '#fff',
    opacity: 0.85,
  },
  mockRouteBox: {
    position: 'absolute',
    top: '25%',
    left: '35%',
    width: '30%',
    height: '50%',
  },
  mockRouteGlow: {
    position: 'absolute',
    top: 0, bottom: 0, left: 0, right: 0,
    borderLeftWidth: 8,
    borderTopWidth: 8,
    borderColor: 'rgba(0,141,103,0.25)',
    borderTopLeftRadius: 24,
  },
  mockRouteDash: {
    position: 'absolute',
    top: 0, bottom: 0, left: 2, right: 0,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderColor: palette.forest,
    borderStyle: 'dashed',
    borderTopLeftRadius: 24,
  },
  dropPin: {
    position: 'absolute',
    top: '22%',
    left: '35%',
    transform: [{ translateX: -40 }, { translateY: -40 }],
    alignItems: 'center',
  },
  dropPinBubble: {
    backgroundColor: palette.forest,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  dropPinText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  dropPinTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: palette.forest,
    marginTop: -1,
  },
  youDot: {
    position: 'absolute',
    top: '75%',
    left: '65%',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  youDotInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: palette.steel,
  },
  topBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 10,
    gap: 10,
    zIndex: 20,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
  navBanner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 6,
  },
  navTurn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBannerText: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 20,
    maxHeight: '82%',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E1E4EC',
    alignSelf: 'center',
    marginTop: 12,
  },
  sheetScroll: {
    marginTop: 10,
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 14,
  },
  statusLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: palette.forest,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    lineHeight: 12,
    includeFontPadding: false,
  },
  ahTitle: {
    color: palette.midnight,
    marginTop: 1,
  },
  enrouteHint: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  maskedNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  handoverSection: {
    marginTop: 20,
  },
  otpWrapper: {
  },
  otpSub: {
    marginTop: 2,
    marginBottom: 12,
    lineHeight: 16,
  },
  contactlessToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 14,
    marginTop: 18,
    marginBottom: 18,
  },
  ctIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctInfo: {
    flex: 1,
  },
  cta: {
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 34,
  },
  successIconWrapper: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 28,
    marginBottom: 12,
  },
  successSub: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
    marginBottom: 32,
  },
  successBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: 24,
    borderRadius: 14,
    gap: 8,
  },
});

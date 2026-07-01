import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Share } from 'react-native';
import { router } from 'expo-router';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { Navigation, Check, Package, KeyRound, Clock, AlertCircle, Phone, XCircle, Camera } from 'lucide-react-native';
import Animated from 'react-native-reanimated';
import { useOtpFlashAnimation } from '@/theme/animations';
import type { TrackingStatus } from '@/features/PickAndDrop/types';
import { useAppSelector } from '@/store/hooks';
import { selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectCurrentDropIndex } from '@/features/PickAndDrop/ParcelTracking/store/selectors';

export type ToastType = 'default' | 'success' | 'warn' | 'danger';

interface TrackingActionCardProps {
  status: TrackingStatus;
  receiverName: string;
  pickupLocation: string;
  showToast?: (msg: string, type?: ToastType) => void;
}

export function TrackingActionCard({ status, receiverName, pickupLocation, showToast }: TrackingActionCardProps) {
  const { animatedStyle: flashStyle, flash } = useOtpFlashAnimation(0, 500);
  const [waitSeconds, setWaitSeconds] = useState(300); // 5 mins
  const [filledCount, setFilledCount] = useState(0);
  const [otpComplete, setOtpComplete] = useState(false);
  
  const drops = useAppSelector(selectDrops);
  const currentDropIndex = useAppSelector(selectCurrentDropIndex);

  const currentOtp = drops[currentDropIndex]?.otp || '0000';
  const currentOtpDigits = currentOtp.split('');

  useEffect(() => {
    if (status === 'otp_entry') {
      flash();
      setFilledCount(0);
      setOtpComplete(false);

      const interval = setInterval(() => {
        setFilledCount(prev => {
          if (prev >= 4) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 700);

      return () => clearInterval(interval);
    }
  }, [status, flash]);

  useEffect(() => {
    if (status === 'otp_entry' && filledCount >= 4 && !otpComplete) {
      setOtpComplete(true);
      if (showToast) showToast('OTP verified · Delivery confirmed', 'success');
    }
  }, [status, filledCount, otpComplete, showToast]);

  useEffect(() => {
    if (status !== 'waiting') return;
    
    setWaitSeconds(300);
    const interval = setInterval(() => {
      setWaitSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);

  const handleCall = () => {
    if (showToast) showToast(`📞 Calling ${receiverName}...`, 'default');
    Linking.openURL('tel:+1234567890');
  };
  const handleExtendWait = () => {
    setWaitSeconds(prev => Math.min(prev + 60, 300));
    if (showToast) showToast('Extended wait by 1 minute', 'warn');
  };
  const handleCancel = () => {
    if (showToast) showToast('Order cancelled and refund initiated', 'default');
    router.push('/(app)/pick-and-drop/price-quote');
  };
  const handleReschedule = () => {
    if (showToast) showToast('Reschedule flow opened', 'default');
  };

  // Determine styles and content based on state
  let containerStyle: any = styles.card;
  let iconBg: string = palette.paper;
  let iconColor: string = palette.steel;
  let titleColor: string = palette.midnight;
  let descColor: string = palette.slate;
  let IconComponent = Navigation;
  let title = '';
  let desc = <Text></Text>;

  if (status === 'assigned') {
    IconComponent = Navigation;
    title = 'Vinay R. assigned · Heading to pickup';
    desc = <Text style={{ color: descColor }}>Partner reaches <Text style={{ fontWeight: 'bold' }}>{pickupLocation}</Text> in approx 8 min. Please have the parcel ready.</Text>;
  } else if (status === 'picked_up') {
    containerStyle = [styles.card, styles.cardSuccess];
    iconBg = palette.forest;
    iconColor = palette.white;
    titleColor = palette.pine;
    descColor = palette.pine;
    IconComponent = Check;
    title = 'Picked up successfully';
    desc = <Text style={{ color: descColor, opacity: 0.85 }}>Partner has your parcel · Heading to <Text style={{ fontWeight: 'bold' }}>{receiverName}</Text>. ETA 20-25 min.</Text>;
  } else if (status === 'in_transit' || status === 'multi_stop') {
    IconComponent = Package;
    if (drops.length > 1) {
      title = `Stop ${currentDropIndex + 1} of ${drops.length} · In Transit`;
      desc = <Text style={{ color: descColor }}>Drop {currentDropIndex} done · {drops.length - currentDropIndex} stops remaining.</Text>;
      if (currentDropIndex === 0) {
        desc = <Text style={{ color: descColor }}>Heading to first drop. ETA 12-15 min.</Text>;
      }
    } else {
      title = 'Out for delivery · ETA 12-15 min';
      desc = <Text style={{ color: descColor }}>Parcel is en route. OTP <Text style={{ fontWeight: 'bold', color: palette.midnight }}>{currentOtp}</Text> already sent to {receiverName} via SMS.</Text>;
    }
  } else if (status === 'otp_entry') {
    containerStyle = [styles.card, styles.cardOtp];
    iconBg = palette.amberAlpha18;
    iconColor = palette.amber;
    titleColor = palette.white;
    descColor = palette.whiteOverlay85;
    IconComponent = KeyRound;
    title = 'Receiver entering OTP...';
    desc = <Text style={{ color: descColor }}>{receiverName} is at the door entering the 4-digit code</Text>;
  } else if (status === 'waiting') {
    containerStyle = [styles.card, styles.cardWarn];
    iconBg = palette.midnight;
    iconColor = palette.amber;
    titleColor = palette.midnight;
    descColor = palette.midnight;
    IconComponent = Clock;
    title = `Partner is waiting for ${receiverName}`;
    desc = <Text style={{ color: descColor, opacity: 0.85 }}>Receiver hasn't responded. Partner waits up to 5 min · After that, parcel returns to sender at <Text style={{ fontWeight: 'bold' }}>50% fee</Text>.</Text>;
  } else if (status === 'failed_pickup') {
    containerStyle = [styles.card, styles.cardDanger];
    iconBg = palette.danger;
    iconColor = palette.white;
    titleColor = palette.danger;
    descColor = palette.danger;
    IconComponent = AlertCircle;
    title = "Couldn't reach pickup point";
    desc = <Text style={{ color: descColor, opacity: 0.85 }}>Partner waited at {pickupLocation} for 5 min · No one was available. Reschedule <Text style={{ fontWeight: 'bold' }}>free this once</Text> · Second reschedule has a ₹20 fee.</Text>;
  } else if (status === 'delivered') {
    containerStyle = [styles.card, styles.cardSuccess];
    iconBg = palette.forest;
    iconColor = palette.white;
    titleColor = palette.pine;
    descColor = palette.pine;
    IconComponent = Check;
    title = drops.length > 1 ? `Drop ${currentDropIndex + 1} delivered safely` : 'Parcel delivered with photo proof';
    desc = <Text style={{ color: descColor, opacity: 0.85 }}>OTP <Text style={{ fontWeight: 'bold' }}>{currentOtp}</Text> verified · Handed over to {receiverName}.</Text>;
  }

  return (
    <View style={containerStyle}>
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
          <IconComponent color={iconColor} size={20} strokeWidth={2.5} />
        </View>
        <View style={styles.textWrap}>
          <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
          <Text style={[styles.desc, { color: descColor }]}>{desc}</Text>
        </View>
      </View>

      {/* Conditional Content based on Status */}
      {status === 'otp_entry' && (
        <View style={styles.otpSection}>
          <View style={styles.otpBoxContainer}>
            {/* The sweeping flash animation */}
            <Animated.View style={[styles.flashHighlight, flashStyle]} />
            {currentOtpDigits.map((digit, index) => {
              let boxStyle: any = styles.otpBoxEmpty;
              let textStyle = styles.otpTextEmpty;
              let displayDigit = '';

              if (otpComplete) {
                boxStyle = styles.otpBoxSuccess;
                textStyle = styles.otpTextSuccess;
                displayDigit = digit;
              } else if (index < filledCount) {
                boxStyle = styles.otpBoxFilled;
                textStyle = styles.otpTextFilled;
                displayDigit = digit;
              } else if (index === filledCount) {
                boxStyle = styles.otpBoxFilling;
                textStyle = styles.otpTextFilling;
                displayDigit = digit;
              }

              return (
                <View key={index} style={[styles.otpBoxBase, boxStyle as any]}>
                  <Text style={[styles.otpTextBase, textStyle]}>{displayDigit}</Text>
                </View>
              );
            })}
          </View>
          {otpComplete ? (
            <Text style={[styles.otpStatusText, { color: palette.sage, fontWeight: '700' }]}>
              ✓ OTP verified · Confirming delivery...
            </Text>
          ) : (
            <Text style={styles.otpStatusText}>Waiting for OTP · Auto-syncs from receiver's app</Text>
          )}
        </View>
      )}

      {status === 'waiting' && (
        <View style={styles.waitSection}>
          <View style={styles.timerWrap}>
            <Text style={[styles.timerTime, { fontWeight: '800' }]}>
              {Math.floor(waitSeconds / 60)}:{(waitSeconds % 60).toString().padStart(2, '0')}
            </Text>
            <Text style={styles.timerLabel}>Time{'\n'}remaining</Text>
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnSecondary} onPress={handleCall}>
              <Phone color={palette.midnight} size={16} strokeWidth={2.5} />
              <Text style={styles.btnSecondaryText}>Call {receiverName}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnPrimaryWarn} onPress={handleExtendWait}>
              <Text style={styles.btnPrimaryWarnText}>Extend wait</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {status === 'failed_pickup' && (
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnSecondaryDanger} onPress={handleCancel}>
            <Text style={styles.btnSecondaryDangerText}>Cancel & refund</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnPrimaryDanger} onPress={() => router.push('/(app)/pick-and-drop/price-quote')}>
            <Text style={styles.btnPrimaryDangerText}>Reschedule (free)</Text>
          </TouchableOpacity>
        </View>
      )}

      {status === 'delivered' && drops.length === 1 && (
        <View style={styles.photoProofSection}>
          <TouchableOpacity style={styles.photoProofImg} activeOpacity={0.9} onPress={() => {
            if (showToast) showToast('→ Full-size photo proof');
          }}>
            <View style={styles.photoProofIllus}>
              <Camera color="rgba(0,29,47,0.55)" size={24} />
              <Text style={styles.photoProofIllusText}>📦 Parcel handed over</Text>
            </View>
            <View style={styles.photoProofCorner}>
              <Check color={palette.white} size={10} strokeWidth={3} />
              <Text style={styles.photoProofCornerText}>Manyata Tech Park</Text>
            </View>
            <View style={styles.photoProofTime}>
              <Text style={styles.photoProofTimeText}>10:18 AM</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.photoProofMeta}>
            <Text style={{ fontWeight: 'bold', color: palette.midnight }}>Photo proof</Text> stored with booking · Tap to view full size
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing[4],
    marginTop: spacing[3],
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    ...shadows.card,
  },
  cardOtp: {
    backgroundColor: palette.midnight,
    ...shadows.dark,
  },
  cardWarn: {
    backgroundColor: palette.warningSurface,
    borderColor: palette.gold,
    borderWidth: 2,
  },
  cardDanger: {
    backgroundColor: palette.dangerSurface,
    borderColor: palette.dangerBorder,
    borderWidth: 1,
  },
  cardSuccess: {
    backgroundColor: palette.frost,
    borderColor: palette.sage,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    ...typography.smallStrong,
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 4,
  },
  desc: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 16,
  },

  /* OTP Section */
  otpSection: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  otpBoxContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
    position: 'relative',
    overflow: 'hidden',
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  otpBoxBase: {
    width: 50,
    height: 60,
    borderWidth: 1.5,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  otpBoxEmpty: {
    backgroundColor: palette.whiteOverlayLight,
    borderColor: palette.amberAlpha18,
  },
  otpBoxFilling: {
    backgroundColor: palette.amberAlpha25,
    borderColor: palette.amber,
    transform: [{ scale: 1.05 }],
  },
  otpBoxFilled: {
    backgroundColor: palette.amberAlpha18,
    borderColor: palette.amberAlpha50,
  },
  otpBoxSuccess: {
    backgroundColor: palette.forest,
    borderColor: palette.forest,
  },
  otpTextBase: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 28,
  },
  otpTextEmpty: {
    color: 'rgba(255,255,255,0.30)',
  },
  otpTextFilling: {
    color: palette.amber,
  },
  otpTextFilled: {
    color: palette.amber,
  },
  otpTextSuccess: {
    color: palette.white,
  },
  flashHighlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 60,
    backgroundColor: palette.amber,
    zIndex: 1,
  },
  otpStatusText: {
    ...typography.caption,
    fontSize: 11,
    color: palette.whiteOverlayHeavy,
  },
  waitSection: {
    marginTop: spacing.md,
  },
  timerWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: palette.midnightAlpha10,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  timerTime: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 28,
    color: palette.midnight,
    letterSpacing: 1,
  },
  timerLabel: {
    ...typography.caption,
    fontSize: 11,
    fontWeight: '700',
    color: palette.midnight,
  },
  btnRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  btnSecondary: {
    flex: 1,
    height: pickAndDropSize.icon44,
    backgroundColor: palette.white,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.midnight,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: pickAndDropSize.gapSm,
  },
  btnSecondaryText: {
    ...typography.labelStrong,
    color: palette.midnight,
  },
  btnPrimaryWarn: {
    flex: 1,
    height: pickAndDropSize.icon44,
    backgroundColor: palette.midnight,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryWarnText: {
    ...typography.labelStrong,
    color: palette.white,
  },
  btnSecondaryDanger: {
    flex: 1,
    height: pickAndDropSize.icon44,
    backgroundColor: palette.white,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.danger,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecondaryDangerText: {
    ...typography.labelStrong,
    color: palette.danger,
  },
  btnPrimaryDanger: {
    flex: 1,
    height: pickAndDropSize.icon44,
    backgroundColor: palette.danger,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryDangerText: {
    ...typography.labelStrong,
    color: palette.white,
  },
  photoProofSection: {
    marginTop: spacing.md,
  },
  photoProofImg: {
    width: '100%',
    height: 180,
    backgroundColor: palette.mist, // simplified for placeholder
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: spacing.sm,
  },
  photoProofIllus: {
    alignItems: 'center',
  },
  photoProofIllusText: {
    ...typography.caption,
    fontSize: 11,
    fontWeight: '700',
    color: palette.inkOverlayMid,
    marginTop: 6,
  },
  photoProofCorner: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    backgroundColor: palette.whiteOverlay85,
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapXs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
  },
  photoProofCornerText: {
    ...typography.caption,
    fontSize: 9,
    fontWeight: '700',
    color: palette.white,
  },
  photoProofTime: {
    position: 'absolute',
    bottom: spacing.xs,
    right: spacing.xs,
    backgroundColor: palette.whiteOverlay85,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
  },
  photoProofTimeText: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 10,
    color: palette.white,
  },
  photoProofMeta: {
    ...typography.caption,
    color: palette.slate,
    fontSize: 11,
  },
});

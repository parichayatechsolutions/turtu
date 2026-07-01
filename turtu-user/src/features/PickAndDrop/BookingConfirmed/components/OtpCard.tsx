import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
import Animated from 'react-native-reanimated';
import * as Clipboard from 'expo-clipboard';
import { ShieldCheck, Copy, Share2, MessageSquare, Shield } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, hairline } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { useOtpFlashAnimation } from '@/theme/animations';
import type { ContactAddress } from '@/features/PickAndDrop/types';

interface OtpCardProps {
  drops: ContactAddress[];
}

export const OtpCard: React.FC<OtpCardProps> = ({ drops }) => {
  // Mock OTPs for demonstration
  const mockOtps = ['4827', '7301', '9658', '1248'];

  const handleCopy = async (code: string) => {
    await Clipboard.setStringAsync(code);
    flashEvent();
    Alert.alert('Copied!', 'OTP copied to clipboard.');
  };

  const handleShare = async (code: string) => {
    try {
      await Share.share({ message: `Your delivery OTP is: ${code}. Share this with the delivery partner for handover.` });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const getShortName = (address: string | undefined) => {
    if (!address) return 'Unknown';
    const parts = address.split(',');
    return parts[0].trim();
  };

  if (drops.length > 1) {
    return (
      <View style={styles.multiCard}>
        <View style={styles.multiHeader}>
          <View style={styles.multiTitleRow}>
            <Shield color={palette.midnight} size={14} />
            <Text style={styles.multiTitle}>OTP per stop</Text>
          </View>
          <Text style={styles.multiSub}>Sent via SMS</Text>
        </View>

        <View style={styles.multiList}>
          {drops.map((drop, i) => (
            <View key={i} style={styles.multiRow}>
              <View style={[
                styles.multiPin, 
                i === 0 ? {backgroundColor: palette.danger} : 
                i === 1 ? {backgroundColor: palette.gold} : 
                {backgroundColor: palette.steel}
              ]}>
                <Text style={styles.multiPinText}>{i + 1}</Text>
              </View>
              <View style={styles.multiNameWrap}>
                <Text style={styles.multiName}>{drop.name}</Text>
                <Text style={styles.multiNameSub} numberOfLines={1}>{drop.phone} · {getShortName(drop.placeRaw)}</Text>
              </View>
              <Text style={styles.multiCode}>{mockOtps[i] || '0000'}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  const receiverName = drops[0]?.name || 'Priya';
  const otpCode = mockOtps[0] || '4827';

  // Create flash animations for all 4 digits
  const digit0 = useOtpFlashAnimation(0);
  const digit1 = useOtpFlashAnimation(1);
  const digit2 = useOtpFlashAnimation(2);
  const digit3 = useOtpFlashAnimation(3);
  const digitsAnims = [digit0, digit1, digit2, digit3];

  const flashEvent = () => {
    digit0.flash();
    digit1.flash();
    digit2.flash();
    digit3.flash();
  };

  useEffect(() => {
    if (drops.length === 1) {
      // Flash once on mount after a slight delay
      setTimeout(() => flashEvent(), 600);
    }
  }, [drops.length]);

  return (
    <View style={styles.otpCard}>
      <View style={styles.otpHeader}>
        <View style={styles.otpLabelWrap}>
          <Text style={styles.otpLabel}>DELIVERY OTP</Text>
          <Text style={styles.otpTitle}>
            Share with <Text style={{ fontWeight: '600' }}>{receiverName}</Text> for handover
          </Text>
        </View>
        <View style={styles.otpShield}>
          <ShieldCheck color={palette.amber} size={16} strokeWidth={2.4} />
        </View>
      </View>

      <View style={styles.otpDigits}>
        {otpCode.split('').map((digit, i) => {
          const anim = digitsAnims[i];
          return (
            <Animated.View 
              key={i} 
              style={[
                styles.otpDigitBox,
                anim ? anim.animatedStyle : {}
              ]}
            >
              <Text style={styles.otpDigit}>
                {digit}
              </Text>
            </Animated.View>
          );
        })}
      </View>

      <View style={styles.otpActions}>
        <TouchableOpacity style={styles.otpBtn} onPress={() => handleCopy(otpCode)}>
          <Copy color={palette.white} size={13} strokeWidth={2.4} />
          <Text style={styles.otpBtnText}>Copy OTP</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.otpBtn, styles.otpBtnPrimary]} onPress={() => handleShare(otpCode)}>
          <Share2 color={palette.midnight} size={13} strokeWidth={2.4} />
          <Text style={[styles.otpBtnText, { color: palette.midnight }]}>Share OTP</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.otpSmsStatus}>
        <MessageSquare color={palette.sage} size={13} />
        <Text style={styles.otpSmsText}>
          <Text style={{ fontWeight: '700', color: palette.white }}>OTP also sent to {receiverName} via SMS</Text>
          {' '}· Receiver enters this for delivery
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  otpCard: {
    backgroundColor: palette.midnight,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    marginBottom: spacing[3],
    ...shadows.cardMd,
  },
  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing[3],
  },
  otpLabelWrap: {
    flex: 1,
  },
  otpLabel: {
    ...typography.labelStrong,
    color: palette.amber,
    letterSpacing: 1,
    marginBottom: 2,
  },
  otpTitle: {
    ...typography.h3,
    color: palette.white,
  },
  otpShield: {
    width: 32,
    height: 32,
    backgroundColor: palette.amberAlpha18,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpDigits: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  otpDigitBox: {
    width: 56,
    height: 64,
    backgroundColor: palette.midnightAlpha10,
    borderWidth: hairline,
    borderColor: palette.whiteOverlayBorder,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpDigit: {
    fontFamily: 'monospace',
    fontSize: 32,
    fontWeight: '700',
    color: palette.white,
  },
  otpActions: {
    flexDirection: 'row',
    gap: 8,
  },
  otpBtn: {
    flex: 1,
    height: 40,
    backgroundColor: palette.midnightAlpha10,
    borderWidth: hairline,
    borderColor: palette.whiteOverlayMedium,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  otpBtnPrimary: {
    backgroundColor: palette.amber,
    borderColor: palette.amber,
    shadowColor: palette.amber,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  otpBtnText: {
    ...typography.smallStrong,
    color: palette.white,
  },
  otpSmsStatus: {
    marginTop: spacing[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    zIndex: 2,
  },
  otpSmsText: {
    ...typography.caption,
    color: palette.whiteOverlayHeavy,
  },
  multiCard: {
    backgroundColor: palette.white,
    borderRadius: radii.card,
    padding: spacing[3],
    marginBottom: spacing[3],
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  multiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing[2],
  },
  multiTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  multiTitle: {
    ...typography.smallStrong,
    color: palette.midnight,
  },
  multiSub: {
    fontSize: 10,
    color: palette.slate,
    fontWeight: '600',
  },
  multiList: {
    flexDirection: 'column',
    gap: 6,
  },
  multiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 8,
    backgroundColor: palette.paper,
    borderRadius: 10,
  },
  multiPin: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  multiPinText: {
    color: palette.white,
    fontSize: 11,
    fontWeight: '700',
  },
  multiNameWrap: {
    flex: 1,
  },
  multiName: {
    fontSize: 12,
    fontWeight: '600',
    color: palette.midnight,
  },
  multiNameSub: {
    fontSize: 10,
    color: palette.slate,
    fontWeight: '500',
    marginTop: 1,
  },
  multiCode: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '700',
    color: palette.midnight,
    letterSpacing: 2,
    backgroundColor: palette.white,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: palette.mist,
  },
});

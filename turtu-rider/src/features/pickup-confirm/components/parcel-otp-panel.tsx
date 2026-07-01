import React, { useRef } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Lock } from '@/icons';
import { palette } from '@/theme/colors';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setOtp, selectEnteredOtp } from '../store/pickup-slice';
import { ParcelDetails } from '../types/pickup-types';

export function ParcelOtpPanel({ parcel, disabled }: { parcel: ParcelDetails, disabled?: boolean }) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const enteredOtp = useAppSelector(selectEnteredOtp);
  
  const inputRef = useRef<TextInput>(null);

  const handleBoxPress = () => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  };

  // Render 4 boxes
  const boxes = Array.from({ length: parcel.requiredOtpLength }).map((_, i) => {
    const char = enteredOtp[i] || '';
    const isFilled = char.length > 0;
    const isCurrent = enteredOtp.length === i;

    return (
      <View
        key={i}
        style={[
          styles.otpBox,
          { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border },
          isFilled && { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface },
          isCurrent && !disabled && { borderColor: theme.colors.success, borderWidth: 2 }
        ]}
      >
        <ThemedText variant="h2" style={{ fontFamily: 'monospace' }}>{char}</ThemedText>
      </View>
    );
  });

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <View style={[styles.iconBox, { backgroundColor: `${theme.colors.primary}1A` }]}>
          <Icon icon={Lock} size={28} color="primary" />
        </View>
        <ThemedText variant="h3" style={styles.title}>Enter sender's pickup OTP</ThemedText>
        <ThemedText variant="body" color="textSecondary" style={styles.sub}>
          Ask <ThemedText variant="bodyStrong" color="text">{parcel.senderName}</ThemedText> for the 4-digit code shown in their app to confirm you've collected the parcel.
        </ThemedText>

        <TouchableOpacity activeOpacity={1} onPress={handleBoxPress} style={styles.boxesContainer}>
          {boxes}
          
          {/* Hidden input overlay to capture keyboard natively */}
          <TextInput
            ref={inputRef}
            style={styles.hiddenInput}
            value={enteredOtp}
            onChangeText={(text) => {
              const clean = text.replace(/[^0-9]/g, '');
              dispatch(setOtp(clean.slice(0, parcel.requiredOtpLength)));
            }}
            keyboardType="number-pad"
            maxLength={parcel.requiredOtpLength}
            editable={!disabled}
            autoFocus={!disabled}
            caretHidden={true}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  card: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    marginBottom: 4,
    fontFamily: 'Fraunces',
  },
  sub: {
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  boxesContainer: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 8,
  },
  otpBox: {
    width: 54,
    height: 60,
    borderWidth: 1.5,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0,
    color: 'transparent',
    fontSize: 1,
  }
});

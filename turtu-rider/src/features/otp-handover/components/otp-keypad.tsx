import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, Animated, Text } from 'react-native';
import { ThemedText } from '@/components/themed';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { Icon } from '@/icons';
import { Delete, AlertCircle } from 'lucide-react-native';

interface OtpKeypadProps {
  otp: string;
  onOtpChange: (val: string) => void;
  isError: boolean;
}

export function OtpKeypad({ otp, onOtpChange, isError }: OtpKeypadProps) {
  const theme = useTheme();
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isError) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: -7, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 7, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -7, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 7, duration: 80, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 80, useNativeDriver: true }),
      ]).start();
    }
  }, [isError, shakeAnim]);

  const handleKey = (key: string) => {
    if (key === 'clear') {
      onOtpChange('');
    } else if (key === 'back') {
      onOtpChange(otp.slice(0, -1));
    } else if (otp.length < 4) {
      onOtpChange(otp + key);
    }
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'clear'];

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.boxesContainer, { transform: [{ translateX: shakeAnim }] }]}>
        {[0, 1, 2, 3].map((index) => {
          const char = otp[index] || '';
          const isFilled = !!char;
          const isCursor = otp.length === index && !isError;
          
          let borderColor = theme.colors.border;
          let bgColor = theme.colors.surfaceMuted;
          let textColor = theme.colors.text;

          if (isError) {
            borderColor = theme.colors.danger;
            bgColor = theme.colors.dangerSurface;
            textColor = theme.colors.danger;
          } else if (isFilled) {
            borderColor = theme.colors.primary;
            bgColor = theme.colors.successSurface;
          } else if (isCursor) {
            borderColor = theme.colors.primary;
          }

          return (
            <View 
              key={index} 
              style={[
                styles.box, 
                { borderColor, backgroundColor: bgColor },
                isCursor && { shadowColor: theme.colors.primary, shadowOpacity: 0.12, shadowRadius: 0, shadowOffset: { width: 0, height: 0 }, elevation: 2 } // Mocking ring
              ]}
            >
              <Text style={[styles.boxText, { color: textColor, fontFamily: theme.typography.labelStrong.fontFamily }]}>
                {char}
              </Text>
            </View>
          );
        })}
      </Animated.View>

      <View style={styles.errorContainer}>
        {isError && (
          <View style={styles.errorRow}>
            <Icon icon={AlertCircle} size={14} color="danger" />
            <ThemedText variant="caption" color="danger" style={styles.errorText}>
              Incorrect OTP. Ask the customer to read it again.
            </ThemedText>
          </View>
        )}
      </View>

      <View style={styles.keypad}>
        {keys.map((k) => (
          <TouchableOpacity
            key={k}
            style={[styles.key, { backgroundColor: k === 'back' || k === 'clear' ? theme.colors.surface : theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
            activeOpacity={0.7}
            onPress={() => handleKey(k)}
          >
            {k === 'back' ? (
              <Icon icon={Delete} size={22} color="text" />
            ) : k === 'clear' ? (
              <Text style={[styles.keyFnText, { color: theme.colors.text, fontFamily: theme.typography.labelStrong.fontFamily }]}>CLR</Text>
            ) : (
              <Text style={[styles.keyText, { color: theme.colors.text, fontFamily: theme.typography.labelStrong.fontFamily }]}>{k}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  },
  boxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  box: {
    flex: 1,
    height: 64,
    borderWidth: 1.5,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: {
    fontSize: 26,
    lineHeight: 34,
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  errorContainer: {
    minHeight: 24,
    justifyContent: 'center',
    marginVertical: 4,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  errorText: {
    fontWeight: '500',
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 6,
  },
  key: {
    width: '31%',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 20,
    lineHeight: 26,
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  keyFnText: {
    fontSize: 13,
    fontWeight: '700',
  },
});

import React, { useRef, useEffect } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { palette } from '@/theme';

type ToastType = 'default' | 'success' | 'danger' | 'warn';

const BG: Record<ToastType, string> = {
  default: palette.midnight,
  success: palette.forest,
  danger: palette.danger,
  warn: palette.gold,
};
const FG: Record<ToastType, string> = {
  default: palette.white,
  success: palette.white,
  danger: palette.white,
  warn: palette.midnight,
};

export function DutyToast({
  visible,
  message,
  type = 'default',
}: {
  visible: boolean;
  message: string;
  type?: ToastType;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 16, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, opacity, translateY]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.toast,
        { backgroundColor: BG[type], opacity, transform: [{ translateY }] },
      ]}
    >
      <Text variant="small" style={[styles.text, { color: FG[type] }]}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 96,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
    maxWidth: '85%',
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 10,
  },
  text: { textAlign: 'center' },
});

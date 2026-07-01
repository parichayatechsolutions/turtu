import React, { useEffect } from 'react';
import { animation } from '@/theme/animations';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, CheckCircle2, AlertCircle, Info, AlertTriangle } from '@/icons';
import type { ToastType, ToastOptions } from '@/components/ui/toast/ToastContext';

type Props = {
  message: string;
  type: ToastType;
  options?: ToastOptions;
  onDismiss: () => void;
};

export function Toast({ message, type, options, onDismiss }: Props) {
  const theme = useTheme();
  
  // Slide up and fade in
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: animation.durations.normal });
    translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
    
    // The context handles removing from array, but we can animate out right before
    const timeout = setTimeout(() => {
      opacity.value = withTiming(0, { duration: animation.durations.normal });
      translateY.value = withTiming(10, { duration: animation.durations.normal }, (finished) => {
        if (finished) {
          runOnJS(onDismiss)();
        }
      });
    }, 2800);

    return () => clearTimeout(timeout);
  }, [opacity, translateY, onDismiss]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  const getIcon = () => {
    switch (type) {
      case 'success': return CheckCircle2;
      case 'error': return AlertCircle;
      case 'warning': return AlertTriangle;
      default: return Info;
    }
  };

  const getColor = () => {
    if (options?.iconColor) return options.iconColor;
    switch (type) {
      case 'success': return theme.colors.success;
      case 'error': return theme.colors.danger;
      case 'warning': return theme.colors.warning;
      default: return theme.colors.primary;
    }
  };

  const bgColor = options?.backgroundColor || (type === 'warning' ? theme.colors.warningSurface : theme.colors.surface);
  const txtColor = options?.textColor || (type === 'warning' ? theme.colors.warning : theme.colors.text);

  return (
    <Animated.View style={[styles.toast, { backgroundColor: bgColor, ...theme.shadows.card }, animatedStyle]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, flexShrink: 1 }}>
        <Icon icon={getIcon()} size="sm" color={getColor()} fill="transparent" />
        <View style={{ flexShrink: 1 }}>
          <ThemedText variant="bodyStrong" style={{ color: txtColor }}>
            {message}
          </ThemedText>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '90%',
  },
});

import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Navigation } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';

const { width, height } = Dimensions.get('window');

type WithdrawSuccessOverlayProps = {
  visible: boolean;
  amountLabel: string;
  requestId: string;
  destinationName: string;
  onClose: () => void;
};

export function WithdrawSuccessOverlay({
  visible,
  amountLabel,
  requestId,
  destinationName,
  onClose,
}: WithdrawSuccessOverlayProps) {
  const theme = useTheme();

  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      opacity.value = 1;
      scale.value = withDelay(100, withSpring(1, { damping: 12, stiffness: 90 }));
    } else {
      opacity.value = 0;
      scale.value = 0;
    }
  }, [visible]);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    pointerEvents: visible ? 'auto' : 'none',
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, animatedContainerStyle]}>
      {/* Fallback solid background since radial gradient isn't easily supported in pure RN views */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#013024' }]} />
      
      <Animated.View style={[styles.iconWrap, { backgroundColor: theme.colors.accent }, animatedIconStyle]}>
        <Icon icon={Navigation} size={44} color={theme.colors.primary} />
      </Animated.View>

      <ThemedText style={styles.title}>Request sent!</ThemedText>
      
      <ThemedText style={styles.sub}>
        Your withdrawal request has been sent to admin. You'll be notified once it's approved and paid.
      </ThemedText>

      <View style={styles.card}>
        <Row justify="space-between" align="center" style={styles.row}>
          <ThemedText style={styles.key}>Amount</ThemedText>
          <ThemedText style={[styles.val, { color: theme.colors.accent }]}>{amountLabel}</ThemedText>
        </Row>
        <Row justify="space-between" align="center" style={styles.row}>
          <ThemedText style={styles.key}>To</ThemedText>
          <ThemedText style={styles.val}>{destinationName}</ThemedText>
        </Row>
        <Row justify="space-between" align="center" style={styles.row}>
          <ThemedText style={styles.key}>Request ID</ThemedText>
          <ThemedText style={styles.val}>{requestId}</ThemedText>
        </Row>
        <Row justify="space-between" align="center" style={styles.row}>
          <ThemedText style={styles.key}>Status</ThemedText>
          <ThemedText style={[styles.val, { color: theme.colors.accent }]}>Pending approval</ThemedText>
        </Row>
      </View>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: theme.colors.accent }]}
        onPress={onClose}
        activeOpacity={0.8}
      >
        <ThemedText style={[styles.btnText, { color: '#001D2F' }]}>
          Back to Earnings
        </ThemedText>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width,
    height,
    zIndex: 60,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 34,
  },
  iconWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: fontFamilies.display,
    fontSize: 25,
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  sub: {
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 290,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: radii.card,
    padding: spacing.md,
    marginTop: 20,
    width: '100%',
  },
  row: {
    paddingVertical: 5,
  },
  key: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  val: {
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  btn: {
    height: 50,
    paddingHorizontal: 26,
    borderRadius: radii.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

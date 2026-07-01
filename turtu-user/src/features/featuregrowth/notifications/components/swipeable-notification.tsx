import { useRef, useEffect } from 'react';
import { Animated, PanResponder, StyleSheet, View, Dimensions } from 'react-native';
import { useTheme } from '@/theme';
import { Icon, Trash2 } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SwipeableNotificationProps {
  children: React.ReactNode;
  onDismiss: () => void;
  id: string;
  disabled?: boolean;
}

export function SwipeableNotification({
  children,
  onDismiss,
  id,
  disabled = false,
}: SwipeableNotificationProps) {
  const theme = useTheme();
  const translateX = useRef(new Animated.Value(0)).current;

  // Reset translateX if the component re-renders for a different ID or status
  useEffect(() => {
    translateX.setValue(0);
  }, [id, translateX]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (disabled) return false;
        // Only trigger responder if horizontal drag is significantly to the left
        return Math.abs(gestureState.dx) > 10 && gestureState.dx < 0 && Math.abs(gestureState.dy) < 15;
      },
      onPanResponderMove: (_, gestureState) => {
        if (disabled) return;
        if (gestureState.dx < 0) {
          translateX.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        // Threshold of -100px to trigger dismissal
        if (gestureState.dx < -100) {
          Animated.timing(translateX, {
            toValue: -SCREEN_WIDTH,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onDismiss();
          });
        } else {
          // Reset card position
          Animated.spring(translateX, {
            toValue: 0,
            friction: 5,
            tension: 40,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const bgOpacity = translateX.interpolate({
    inputRange: [-60, -5, 0],
    outputRange: [1, 1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      {/* Background Revealed on Swipe */}
      {!disabled && (
        <Animated.View style={[styles.background, { backgroundColor: theme.colors.danger, opacity: bgOpacity }]}>
          <View style={styles.backgroundContent}>
            <Icon icon={Trash2} size="sm" color="textOnDark" />
            <ThemedText variant="smallStrong" style={{ color: theme.colors.textOnDark, marginLeft: 4 }}>
              DISMISS
            </ThemedText>
          </View>
        </Animated.View>
      )}

      {/* Foreground Card */}
      <Animated.View
        style={[
          styles.foreground,
          {
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 14,
    marginBottom: 6,
    marginHorizontal: 16,
  },
  background: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 24,
    zIndex: 1,
    borderRadius: 14,
  },
  backgroundContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foreground: {
    zIndex: 2,
    backgroundColor: 'transparent',
  },
});

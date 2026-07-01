import { useRef, useEffect } from 'react';
import { StyleSheet, Animated } from 'react-native';

interface UnreadDotProps {
  isRead: boolean;
  theme: any;
}

export function UnreadDot({ isRead, theme }: UnreadDotProps) {
  const scale = useRef(new Animated.Value(isRead ? 0 : 1)).current;
  const opacity = useRef(new Animated.Value(isRead ? 0 : 1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: isRead ? 0 : 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: isRead ? 0 : 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isRead]);

  return (
    <Animated.View
      style={[
        styles.unreadDot,
        {
          backgroundColor: theme.colors.danger,
          opacity: opacity,
          transform: [{ scale: scale }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: 'center',
    marginLeft: 8,
  },
});

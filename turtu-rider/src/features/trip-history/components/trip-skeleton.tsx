import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@/theme';

export function TripSkeleton() {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 650,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.headerBar,
          { opacity, backgroundColor: theme.colors.border },
        ]}
      />
      {[1, 2, 3, 4].map((key) => (
        <View
          key={key}
          style={[
            styles.skeletonCard,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
          ]}
        >
          <Animated.View
            style={[
              styles.iconBox,
              { opacity, backgroundColor: theme.colors.border },
            ]}
          />
          <View style={styles.midCol}>
            <Animated.View
              style={[
                styles.lineLong,
                { opacity, backgroundColor: theme.colors.border },
              ]}
            />
            <Animated.View
              style={[
                styles.lineShort,
                { opacity, backgroundColor: theme.colors.border },
              ]}
            />
          </View>
          <Animated.View
            style={[
              styles.rightBox,
              { opacity, backgroundColor: theme.colors.border },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  headerBar: {
    width: 120,
    height: 14,
    borderRadius: 6,
    marginBottom: 12,
  },
  skeletonCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 13,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
  },
  midCol: {
    flex: 1,
  },
  lineLong: {
    width: '65%',
    height: 13,
    borderRadius: 6,
    marginBottom: 7,
  },
  lineShort: {
    width: '40%',
    height: 10,
    borderRadius: 5,
  },
  rightBox: {
    width: 46,
    height: 18,
    borderRadius: 6,
  },
});

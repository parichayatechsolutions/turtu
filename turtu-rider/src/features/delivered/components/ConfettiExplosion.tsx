import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';

const NUM_PARTICLES = 28;
const COLORS = ['#FFC01F', '#008D67', '#92CAAF', '#DE980D', '#FFFFFF'];
const SCREEN_WIDTH = Dimensions.get('window').width;

interface ParticleProps {
  color: string;
  leftPos: number;
  delay: number;
  duration: number;
}

const Particle: React.FC<ParticleProps> = ({ color, leftPos, delay, duration }) => {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: 1,
      duration: duration,
      delay: delay,
      useNativeDriver: true,
    }).start();
  }, []);

  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 300], // Falls 300px down
  });

  const rotate = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 0.7, 1],
    outputRange: [1, 1, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          backgroundColor: color,
          left: leftPos,
          transform: [
            { translateY },
            { rotate },
          ],
          opacity,
        }
      ]}
    />
  );
};

export const ConfettiExplosion: React.FC = () => {
  const particles = useRef(
    Array.from({ length: NUM_PARTICLES }).map((_, i) => ({
      id: i,
      color: COLORS[i % COLORS.length],
      leftPos: Math.random() * SCREEN_WIDTH,
      delay: Math.random() * 400, // 0 to 400ms delay
      duration: 1200 + Math.random() * 800, // 1.2s to 2.0s duration
    }))
  ).current;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map(p => (
        <Particle 
          key={p.id} 
          color={p.color} 
          leftPos={p.leftPos} 
          delay={p.delay}
          duration={p.duration}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    top: -20, // Start above the screen
    width: 6,
    height: 18,
  }
});

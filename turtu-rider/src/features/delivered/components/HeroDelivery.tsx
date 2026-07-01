import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';
import { Icon, Check } from '@/icons';
import { ConfettiExplosion } from './ConfettiExplosion';

interface HeroDeliveryProps {
  firstName: string;
  lastName: string;
  time: string;
}

export const HeroDelivery: React.FC<HeroDeliveryProps> = ({ firstName, lastName, time }) => {
  const insets = useSafeAreaInsets();
  
  // Animation values
  const popAnim = useRef(new Animated.Value(0)).current;
  const fadeUpAnim = useRef(new Animated.Value(10)).current;
  const fadeOpac = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(popAnim, {
        toValue: 1,
        tension: 100,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeUpAnim, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(fadeOpac, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        })
      ])
    ]).start();
  }, []);

  return (
    <View style={[styles.hero, { paddingTop: insets.top + 32 }]}>
      <ConfettiExplosion />
      <Animated.View style={[styles.checkRing, { transform: [{ scale: popAnim }] }]}>
        <Icon icon={Check} size={46} color={palette.midnight} strokeWidth={2.6} />
      </Animated.View>
      <Animated.View style={{ opacity: fadeOpac, transform: [{ translateY: fadeUpAnim }] }}>
        <ThemedText variant="display" style={styles.heroTitle}>Delivered!</ThemedText>
        <ThemedText style={styles.heroSub}>
          Order handed to <ThemedText style={{ color: 'white', fontFamily: 'DMSans_700Bold' }}>{firstName} {lastName}</ThemedText> · {time}
        </ThemedText>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    backgroundColor: palette.forest,
    paddingHorizontal: 22,
    paddingBottom: 30,
    alignItems: 'center',
    zIndex: 1,
  },
  checkRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: palette.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.3,
    shadowRadius: 34,
    elevation: 8,
  },
  heroTitle: {
    color: 'white',
    textAlign: 'center',
    fontSize: 27,
  },
  heroSub: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
  },
});

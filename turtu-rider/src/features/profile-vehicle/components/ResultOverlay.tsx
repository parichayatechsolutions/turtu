import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Clock } from '@/icons';
import { palette } from '@/theme/colors';

type Props = {
  type: 'saved' | 'resubmit';
  onDone: () => void;
};

export const ResultOverlay = ({ type, onDone }: Props) => {
  const popAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(popAnim, {
      toValue: 1,
      tension: 50,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, []);

  const isSaved = type === 'saved';

  return (
    <View style={[styles.overlay, isSaved ? styles.bgSaved : styles.bgResubmit]}>
      <Animated.View style={[styles.iconBox, { transform: [{ scale: popAnim }] }, !isSaved && { backgroundColor: palette.amber }]}>
        {isSaved ? (
          <Icon icon={Check} size={42} color={palette.midnight} strokeWidth={2.6} />
        ) : (
          <Icon icon={Clock} size={42} color={palette.midnight} strokeWidth={2} />
        )}
      </Animated.View>
      
      <ThemedText style={styles.title}>
        {isSaved ? 'Changes saved' : 'Sent for approval'}
      </ThemedText>
      
      <ThemedText style={styles.sub}>
        {isSaved 
          ? 'Your contact details have been updated. No verification needed.' 
          : 'Your updated vehicle details are with our team for verification. You can keep riding on your current approved vehicle meanwhile.'}
      </ThemedText>

      <TouchableOpacity style={styles.doneBtn} onPress={onDone}>
        <ThemedText style={styles.doneText}>Done</ThemedText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 60,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 34,
  },
  bgSaved: {
    backgroundColor: palette.deepForest, // Approx for radial-gradient(circle at 50% 40%, #016b50, #013024)
  },
  bgResubmit: {
    backgroundColor: palette.darkGold, // Approx for radial-gradient(circle at 50% 40%, #C98A0A, #6E4D04)
  },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: palette.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Fraunces_500Medium',
    fontSize: 24,
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  sub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13.5,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 290,
  },
  doneBtn: {
    height: 50,
    paddingHorizontal: 26,
    borderRadius: 14,
    backgroundColor: palette.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  doneText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 15,
    color: palette.midnight,
  },
});

import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Easing } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, RefreshCw } from '@/icons';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setConnectionStatus } from '../Store/OfflineConnectionStatesSlice';

export function ConnectionPill() {
  const status = useAppSelector(state => state.offlineConnection.status);
  const dispatch = useAppDispatch();
  const theme = useTheme();

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (status === 'online' || status === 'reconnecting') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.5,
            duration: status === 'online' ? 1250 : 450,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: status === 'online' ? 1250 : 450,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }

    if (status === 'syncing') {
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
          easing: Easing.linear,
        })
      ).start();
    } else {
      spinAnim.stopAnimation();
      spinAnim.setValue(0);
    }
  }, [status, pulseAnim, spinAnim]);

  let bg = theme.colors.successSurface;
  let border = theme.colors.success;
  let text: string = theme.palette.pine;
  let label = 'ONLINE';

  if (status === 'datasaver') {
    bg = theme.colors.successSurface;
    border = theme.colors.success;
    text = theme.palette.pine;
    label = 'ONLINE · LITE';
  } else if (status === 'weak') {
    bg = theme.colors.warningSurface;
    border = theme.palette.gold;
    text = theme.palette.gold;
    label = 'WEAK · 1 BAR';
  } else if (status === 'lost' || status === 'offline' || status === 'queue') {
    bg = theme.colors.dangerSurface;
    border = theme.palette.danger;
    text = theme.palette.danger;
    label = 'OFFLINE';
  } else if (status === 'reconnecting') {
    bg = theme.colors.infoSurface;
    border = theme.palette.steel;
    text = theme.palette.steel;
    label = 'RECONNECTING…';
  } else if (status === 'syncing') {
    bg = theme.colors.successSurface;
    border = theme.colors.success;
    text = theme.palette.pine;
    label = 'SYNCING…';
  }

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <View style={[styles.container, { backgroundColor: bg, borderColor: border }]}>
      {status === 'syncing' ? (
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Icon icon={RefreshCw} color={text as any} size={12} />
        </Animated.View>
      ) : (
        <Animated.View style={[styles.dot, { backgroundColor: text, transform: [{ scale: pulseAnim }], opacity: pulseAnim }]} />
      )}
      <ThemedText style={[styles.label, { color: text }]}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 100,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderWidth: 1.5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  }
});

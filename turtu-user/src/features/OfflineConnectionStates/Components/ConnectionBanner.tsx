import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Pressable, Easing } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, WifiOff, Clock, RefreshCw, AlertCircle, Wifi } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { LinearGradient } from 'expo-linear-gradient';

export function ConnectionBanner({ onAction }: { onAction: (action: string) => void }) {
  const status = useAppSelector(state => state.offlineConnection.status);
  const theme = useTheme();

  const heightAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  let showBanner = false;
  let tone = 'info';
  let icon = RefreshCw;
  let title = '';
  let sub = '';
  let action: string | null = null;
  let progress = false;

  if (status === 'weak') {
    showBanner = true;
    tone = 'warn'; icon = Wifi; title = 'Slow connection'; sub = 'Switching to lite mode · text-first';
  } else if (status === 'lost') {
    showBanner = true;
    tone = 'danger'; icon = WifiOff; title = 'You\'re offline'; sub = 'Showing cached restaurants · 2 min old'; action = 'RETRY';
  } else if (status === 'reconnecting') {
    showBanner = true;
    tone = 'info'; icon = RefreshCw; title = 'Reconnecting…'; sub = 'Found a signal · re-establishing'; progress = true;
  } else if (status === 'syncing') {
    showBanner = true;
    tone = 'success'; icon = RefreshCw; title = 'Back online · syncing 3 actions'; sub = 'Favourite · Cart add · OTP · all firing now'; action = 'VIEW';
  } else if (status === 'queue') {
    showBanner = true;
    tone = 'warn'; icon = Clock; title = '3 actions queued'; sub = 'Will fire when connection returns'; action = 'VIEW';
  }

  useEffect(() => {
    if (showBanner) {
      Animated.parallel([
        Animated.timing(heightAnim, { toValue: 70, duration: 320, useNativeDriver: false }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 280, useNativeDriver: false })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(heightAnim, { toValue: 0, duration: 320, useNativeDriver: false }),
        Animated.timing(opacityAnim, { toValue: 0, duration: 280, useNativeDriver: false })
      ]).start();
    }
  }, [showBanner, heightAnim, opacityAnim]);

  const progressAnim = useRef(new Animated.Value(-1)).current;
  useEffect(() => {
    if (progress) {
      Animated.loop(
        Animated.timing(progressAnim, {
          toValue: 2,
          duration: 1600,
          useNativeDriver: false
        })
      ).start();
    } else {
      progressAnim.stopAnimation();
    }
  }, [progress, progressAnim]);

  const progressLeft = progressAnim.interpolate({
    inputRange: [-1, 0, 1, 2],
    outputRange: ['-100%', '-100%', '150%', '300%']
  });

  const spinAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (status === 'reconnecting' || status === 'syncing') {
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
  }, [status, spinAnim]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const getGradient = () => {
    if (tone === 'warn') return [theme.palette.gold, theme.palette.darkGold || '#B8800B'] as const;
    if (tone === 'danger') return [theme.palette.danger, theme.palette.darkRed || '#991B1B'] as const;
    if (tone === 'info') return [theme.palette.steel, theme.palette.midnight] as const;
    if (tone === 'success') return [theme.palette.forest, theme.palette.pine] as const;
    return [theme.palette.steel, theme.palette.midnight] as const;
  };

  return (
    <Animated.View style={{ height: heightAnim, opacity: opacityAnim, overflow: 'hidden', paddingHorizontal: theme.spacing.xl }}>
      <LinearGradient
        colors={getGradient()}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.inner}
      >
        <View style={[styles.iconBox, { backgroundColor: theme.colors.whiteOverlay18 || 'rgba(255,255,255,0.18)' }]}>
          {icon === RefreshCw ? (
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
              <Icon icon={icon} color="textOnDark" size="sm" />
            </Animated.View>
          ) : (
            <Icon icon={icon} color="textOnDark" size="sm" />
          )}
        </View>
        <View style={styles.info}>
          <ThemedText style={[styles.title, { color: theme.colors.textOnDark }]}>{title}</ThemedText>
          <ThemedText style={[styles.sub, { color: theme.colors.textOnDark }]}>{sub}</ThemedText>
        </View>
        
        {progress && (
          <View style={[styles.progressTrack, { backgroundColor: theme.colors.whiteOverlayMedium || 'rgba(255,255,255,0.22)' }]}>
            <Animated.View style={[styles.progressFill, { left: progressLeft, backgroundColor: theme.colors.surface }]} />
          </View>
        )}
        
        {action && !progress && (
          <Pressable style={[styles.btn, { backgroundColor: theme.colors.whiteOverlayMedium || 'rgba(255,255,255,0.2)', borderColor: theme.colors.whiteOverlayBorder || 'rgba(255,255,255,0.3)' }]} onPress={() => onAction(action!)}>
            <ThemedText style={[styles.btnText, { color: theme.colors.textOnDark }]}>{action}</ThemedText>
          </Pressable>
        )}
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  inner: {
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  iconBox: {
    width: 28, height: 28,
    borderRadius: 8,
    alignItems: 'center', justifyContent: 'center'
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 14,
  },
  sub: {
    fontSize: 10.5,
    opacity: 0.9,
    marginTop: 2,
  },
  progressTrack: {
    width: 80, height: 4,
    borderRadius: 100,
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    height: '100%',
    borderRadius: 100,
    width: '30%',
  },
  btn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5, paddingHorizontal: 10,
  },
  btnText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  }
});

import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, Animated, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, RefreshCw, Compass } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import Svg, { Ellipse, Path, Circle, Line, G, Rect } from 'react-native-svg';

export function OfflineTakeover({ onRetry, onBrowse }: { onRetry: () => void, onBrowse: () => void }) {
  const status = useAppSelector(state => state.offlineConnection.status);
  const theme = useTheme();

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.7)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scaleAnim, { toValue: 1.06, duration: 2000, useNativeDriver: true }),
          Animated.timing(opacityAnim, { toValue: 0.9, duration: 2000, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scaleAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
          Animated.timing(opacityAnim, { toValue: 0.7, duration: 2000, useNativeDriver: true }),
        ])
      ])
    ).start();
  }, [scaleAnim, opacityAnim]);

  if (status !== 'offline') return null;

  return (
    <View style={styles.container}>
      <View style={styles.illuWrap}>
        <Animated.View style={[styles.illuBg, { backgroundColor: theme.colors.dangerSurface, transform: [{ scale: scaleAnim }], opacity: opacityAnim }]} />
        <Svg width="180" height="180" viewBox="0 0 180 180" style={{ zIndex: 2 }}>
          <Ellipse cx="90" cy="155" rx="55" ry="6" fill={theme.palette.midnight} opacity="0.06"/>
          <Path d="M40 110 Q90 55 140 110" fill="none" stroke={theme.colors.textSecondary} strokeWidth="6" strokeLinecap="round" opacity="0.30"/>
          <Path d="M55 122 Q90 82 125 122" fill="none" stroke={theme.colors.textSecondary} strokeWidth="6" strokeLinecap="round" opacity="0.40"/>
          <Path d="M70 132 Q90 110 110 132" fill="none" stroke={theme.colors.textSecondary} strokeWidth="6" strokeLinecap="round" opacity="0.55"/>
          <Circle cx="90" cy="142" r="6" fill={theme.colors.textSecondary} opacity="0.7"/>
          <Line x1="40" y1="50" x2="140" y2="150" stroke={theme.colors.danger} strokeWidth="6" strokeLinecap="round"/>
          <Line x1="40" y1="50" x2="140" y2="150" stroke={theme.colors.surface} strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <Circle cx="35" cy="40" r="3" fill={theme.colors.textSecondary} opacity="0.5"/>
          <Circle cx="145" cy="55" r="2.5" fill={theme.colors.textSecondary} opacity="0.5"/>
          <Circle cx="160" cy="120" r="3" fill={theme.colors.textSecondary} opacity="0.5"/>
          <Circle cx="25" cy="125" r="2.5" fill={theme.colors.textSecondary} opacity="0.5"/>
          <G transform="translate(20 70)">
            <Rect x="0" y="0" width="14" height="20" rx="3" fill={theme.colors.warning} stroke={theme.palette.midnight} strokeWidth="1.5"/>
            <Line x1="3" y1="-3" x2="3" y2="2" stroke={theme.palette.midnight} strokeWidth="1.5" strokeLinecap="round"/>
            <Line x1="11" y1="-3" x2="11" y2="2" stroke={theme.palette.midnight} strokeWidth="1.5" strokeLinecap="round"/>
          </G>
        </Svg>
      </View>
      
      <ThemedText style={[styles.headline, { color: theme.colors.text }]}>You're <Text style={[styles.headlineItalic, { color: theme.colors.danger }]}>fully offline</Text></ThemedText>
      <ThemedText style={[styles.body, { color: theme.colors.textSecondary }]}>
        No WiFi or mobile data detected. We've cached your <Text style={[styles.bodyBold, { color: theme.colors.text }]}>last-viewed restaurants</Text>, <Text style={[styles.bodyBold, { color: theme.colors.text }]}>cart</Text>, and <Text style={[styles.bodyBold, { color: theme.colors.text }]}>2 saved addresses</Text> — keep browsing while we wait for your signal back.
      </ThemedText>
      
      <View style={styles.ctaStack}>
        <Pressable style={[styles.primaryCta, { backgroundColor: theme.colors.secondary, shadowColor: theme.palette.midnight }]} onPress={onRetry}>
          <Icon icon={RefreshCw} color={theme.colors.secondaryOn as any} size="sm" />
          <ThemedText style={[styles.primaryCtaText, { color: theme.colors.secondaryOn }]}>Try reconnecting</ThemedText>
        </Pressable>
        <Pressable style={[styles.secondaryCta, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]} onPress={onBrowse}>
          <Icon icon={Compass} color={theme.colors.text as any} size="sm" />
          <ThemedText style={[styles.secondaryCtaText, { color: theme.colors.text }]}>Browse cached items</ThemedText>
        </Pressable>
      </View>
      
      <View style={styles.pills}>
        <ThemedText style={{fontSize: 10.5, color: theme.colors.textSecondary}}>Cached:</ThemedText>
        <View style={[styles.pill, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}><ThemedText style={[styles.pillText, { color: theme.colors.text }]}>4 restaurants</ThemedText></View>
        <View style={[styles.pill, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}><ThemedText style={[styles.pillText, { color: theme.colors.text }]}>2 addresses</ThemedText></View>
        <View style={[styles.pill, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}><ThemedText style={[styles.pillText, { color: theme.colors.text }]}>cart with 3 items</ThemedText></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  illuWrap: {
    width: 200, height: 200,
    marginBottom: 20,
    alignItems: 'center', justifyContent: 'center',
    position: 'relative'
  },
  illuBg: {
    position: 'absolute',
    top: 12, left: 12, right: 12, bottom: 12,
    borderRadius: 100,
  },
  headline: {
    fontFamily: 'Fraunces_500Medium',
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.5,
    marginBottom: 10,
    textAlign: 'center'
  },
  headlineItalic: {
    fontStyle: 'italic',
    fontWeight: '600'
  },
  body: {
    fontSize: 13.5,
    lineHeight: 21,
    marginBottom: 22,
    maxWidth: 280,
    textAlign: 'center'
  },
  bodyBold: {
    fontWeight: '700'
  },
  ctaStack: {
    flexDirection: 'column',
    gap: 10,
    width: '100%',
    maxWidth: 280,
  },
  primaryCta: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 14, elevation: 5
  },
  primaryCtaText: {
    fontSize: 14, fontWeight: '700'
  },
  secondaryCta: {
    height: 44,
    borderWidth: 1.5,
    borderRadius: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  secondaryCtaText: {
    fontSize: 13, fontWeight: '700'
  },
  pills: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, flexWrap: 'wrap',
    marginTop: 14
  },
  pill: {
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 4, paddingHorizontal: 10
  },
  pillText: {
    fontSize: 10, fontWeight: '700', letterSpacing: 0.4
  }
});

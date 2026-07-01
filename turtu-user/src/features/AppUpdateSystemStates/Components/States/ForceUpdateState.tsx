import React, { useEffect, useRef } from 'react';
import { View, Animated, Pressable, Linking, Platform, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Shield, Download, Globe, AlertCircle } from '@/icons';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const ForceUpdateIllu = ({ styles }: { styles: any }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opAnim = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    Animated.loop(Animated.parallel([
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.25, duration: 1250, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 0, useNativeDriver: true })
      ]),
      Animated.sequence([
        Animated.timing(opAnim, { toValue: 0, duration: 1250, useNativeDriver: true }),
        Animated.timing(opAnim, { toValue: 0.5, duration: 0, useNativeDriver: true })
      ])
    ])).start();
  }, []);
  return (
    <View style={styles.illuWrapper}>
      <View style={styles.illuBg} />
      <Svg width="120" height="120" viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
        <Path d="M60 30 L82 38 V58 C 82 74 60 88 60 88 C 60 88 38 74 38 58 V38 Z" fill="white" stroke="#001D2F" strokeWidth="2.5" strokeLinejoin="round" />
        <Rect x="52" y="52" width="16" height="14" rx="2" fill="#DC2626" />
        <Path d="M55 52 V 47 A 5 5 0 0 1 65 47 V 52" stroke="#DC2626" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <Circle cx="60" cy="59" r="2" fill="white" />
      </Svg>
      <Animated.View style={{ transform: [{ scale }], opacity: opAnim, position: 'absolute', width: 120, height: 120 }}>
        <Svg width="120" height="120" viewBox="0 0 120 120">
          <Circle cx="60" cy="60" r="42" fill="none" stroke="white" strokeWidth="2" />
        </Svg>
      </Animated.View>
    </View>
  );
};

export const getForceUpdateConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.danger, '#991B1B'],
  Illu: () => <ForceUpdateIllu styles={styles} />,
  headline: <ThemedText style={styles.headlineText}>Update <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>required</Text></ThemedText>,
  sub: <ThemedText style={styles.subText}>You're running an outdated version that no longer talks to our servers. Update to keep using LocalBites — takes 30 seconds.</ThemedText>,
  chip: { text: 'v2.1.0 · UNSUPPORTED', type: 'default', dot: false },
  brandStrip: false,
  body: (
    <>
      <View style={styles.statsRow}>
        <View style={styles.statCell}>
          <ThemedText style={[styles.statNum, { color: theme.palette.danger }]}>v2.1.0</ThemedText>
          <ThemedText style={styles.statLabel}>YOU'RE ON</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.forest }]}>v2.5.0</ThemedText>
          <ThemedText style={styles.statLabel}>REQUIRED</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.colors.text }]}>4 mo</ThemedText>
          <ThemedText style={styles.statLabel}>BEHIND</ThemedText></View>
      </View>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>WHY WE NEED THIS</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={Shield} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>Security patches</Text> · 4 critical fixes for payment encryption</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={AlertCircle} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}>API <Text style={{ fontWeight: '700' }}>v1</Text> shut down 30 days ago · current app uses v3</ThemedText></View>
      </View>
      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={Check} color={theme.colors.success as any} size={13} /></View>
        <ThemedText style={styles.reassureText}><Text style={{ fontWeight: '700', color: theme.palette.forest }}>Your account is safe.</Text> Cart, addresses, and order history will sync the moment you update</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => {
          handleAction('🚨 Opening App Store');
          if (Platform.OS === 'ios') Linking.openURL('itms-apps://itunes.apple.com/app/idYOUR_APP_ID');
          else Linking.openURL('market://details?id=com.localbites.app').catch(() => Linking.openURL('https://play.google.com/store/apps/details?id=com.localbites.app'));
        }} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.danger, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Download} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Open {Platform.OS === 'ios' ? 'App Store' : 'Play Store'} · 18 MB</ThemedText>
        </Pressable>
        <Pressable onPress={() => {
          handleAction('🌐 Opening localbites.in');
          Linking.openURL('https://localbites.in');
        }} style={({ pressed }) => [styles.secondaryBtn, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Globe} color={theme.colors.text as any} size={13} />
          <ThemedText style={styles.secondaryBtnText}>Use web version meanwhile</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

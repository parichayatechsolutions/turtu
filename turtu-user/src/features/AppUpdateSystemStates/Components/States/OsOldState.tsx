import React from 'react';
import { View, Pressable, Linking, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, Settings, HelpCircle, Shield, MapPin, Clock, Globe } from '@/icons';
import Svg, { Circle, Rect, Line } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const OsOldIllu = ({ styles }: { styles: any }) => (
  <View style={styles.illuWrapper}>
    <View style={styles.illuBg} />
    <Svg width="120" height="120" viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="42" fill="rgba(0,29,47,0.18)" />
      <Rect x="42" y="32" width="36" height="60" rx="6" fill="white" stroke="#001D2F" strokeWidth="2.5" />
      <Rect x="46" y="40" width="28" height="40" rx="2" fill="#5C8198" />
      <Circle cx="60" cy="86" r="3" fill="white" stroke="#001D2F" strokeWidth="1.5" />
      <Line x1="36" y1="42" x2="42" y2="46" stroke="#001D2F" strokeWidth="1.5" opacity="0.4" />
      <Line x1="34" y1="60" x2="42" y2="58" stroke="#001D2F" strokeWidth="1.5" opacity="0.3" />
      <Line x1="38" y1="78" x2="44" y2="74" stroke="#001D2F" strokeWidth="1.5" opacity="0.4" />
      <Line x1="84" y1="42" x2="78" y2="46" stroke="#001D2F" strokeWidth="1.5" opacity="0.4" />
      <Line x1="82" y1="58" x2="78" y2="60" stroke="#001D2F" strokeWidth="1.5" opacity="0.3" />
      <Circle cx="78" cy="36" r="11" fill="#DC2626" stroke="white" strokeWidth="2.5" />
      <Line x1="78" y1="32" x2="78" y2="38" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <Line x1="78" y1="42" x2="78" y2="42.01" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  </View>
);

export const getOsOldConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.gold, '#B8800B'],
  Illu: () => <OsOldIllu styles={styles} />,
  headline: <ThemedText style={[styles.headlineText, { color: theme.palette.midnight, fontSize: 26 }]}>Your <Text style={{ color: theme.colors.danger, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>iOS is too old</Text></ThemedText>,
  sub: <ThemedText style={[styles.subText, { color: theme.palette.midnight }]}>You're on <Text style={{ fontWeight: '700', color: theme.palette.midnight }}>iOS 12.5</Text>. LocalBites needs <Text style={{ fontWeight: '700', color: theme.palette.midnight }}>iOS 14 or later</Text> for secure payments and live tracking. Your iPhone 6S can update to iOS 15.</ThemedText>,
  chip: { text: 'IOS 12.5 · UNSUPPORTED', type: 'warn', dot: false },
  brandStrip: false,
  body: (
    <>
      <View style={styles.statsRow}>
        <View style={styles.statCell}>
          <ThemedText style={[styles.statNum, { color: theme.palette.danger }]}>iOS 12.5</ThemedText>
          <ThemedText style={styles.statLabel}>YOU'RE ON</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.forest }]}>iOS 14+</ThemedText>
          <ThemedText style={styles.statLabel}>REQUIRED</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.steel }]}>iOS 15</ThemedText>
          <ThemedText style={styles.statLabel}>YOUR MAX</ThemedText></View>
      </View>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>Why iOS 14 is the floor</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={Shield} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>Apple Pay tokens</Text> only work on iOS 14+</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={MapPin} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>Background location</Text> for live tracking needs iOS 14 APIs</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Clock} color={theme.palette.steel as any} size={11} /></View>
          <ThemedText style={styles.listText}>Apple stopped patching iOS 12 over <Text style={{ fontWeight: '700' }}>14 months ago</Text></ThemedText></View>
      </View>
      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={AlertCircle} color={theme.palette.gold as any} size={13} /></View>
        <ThemedText style={styles.reassureText}>You can still use the <Text style={{ fontWeight: '700', color: theme.palette.gold }}>web version</Text> at localbites.in until you upgrade · same features, slightly slower</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => {
          handleAction('⚙️ Opening Software Update');
          Linking.openSettings();
        }} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Settings} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Upgrade iOS</ThemedText>
        </Pressable>
        <Pressable onPress={() => {
          handleAction('🌐 Opening localbites.in');
          Linking.openURL('https://localbites.in');
        }} style={({ pressed }) => [styles.secondaryBtn, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Globe} color={theme.colors.text as any} size={13} />
          <ThemedText style={styles.secondaryBtnText}>Use localbites.in instead</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

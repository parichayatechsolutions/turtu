import React from 'react';
import { View, Pressable, Linking, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, Check, Settings, RefreshCw } from '@/icons';
import Svg, { Circle, Line } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const ClockIllu = ({ styles }: { styles: any }) => (
  <View style={styles.illuWrapper}>
    <View style={styles.illuBg} />
    <Svg width="120" height="120" viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="42" fill="rgba(0,29,47,0.18)" />
      <Circle cx="60" cy="60" r="32" fill="white" stroke="#001D2F" strokeWidth="2.5" />
      <Line x1="60" y1="32" x2="60" y2="38" stroke="#001D2F" strokeWidth="2" />
      <Line x1="88" y1="60" x2="82" y2="60" stroke="#001D2F" strokeWidth="2" />
      <Line x1="60" y1="88" x2="60" y2="82" stroke="#001D2F" strokeWidth="2" />
      <Line x1="32" y1="60" x2="38" y2="60" stroke="#001D2F" strokeWidth="2" />
      <Line x1="60" y1="60" x2="44" y2="48" stroke="#001D2F" strokeWidth="3" strokeLinecap="round" />
      <Line x1="60" y1="60" x2="76" y2="44" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
      <Circle cx="60" cy="60" r="3" fill="#001D2F" />
      <Circle cx="84" cy="36" r="14" fill="#DC2626" stroke="white" strokeWidth="3" />
      <Line x1="78" y1="30" x2="90" y2="42" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <Line x1="90" y1="30" x2="78" y2="42" stroke="white" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  </View>
);

export const getClockConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.gold, '#B8800B'],
  Illu: () => <ClockIllu styles={styles} />,
  headline: <ThemedText style={[styles.headlineText, { color: theme.palette.midnight }]}>Your <Text style={{ color: theme.colors.danger, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>device clock</Text> is wrong</ThemedText>,
  sub: <ThemedText style={[styles.subText, { color: theme.palette.midnight }]}>Your phone says <Text style={{ fontWeight: '700', color: theme.palette.midnight }}>11:47 PM Wednesday</Text>, but the actual time in IST is <Text style={{ fontWeight: '700', color: theme.palette.midnight }}>9:41 AM Friday</Text>. Our security checks need accurate time to verify orders.</ThemedText>,
  chip: { text: 'OFF BY ~34 HOURS', type: 'warn', dot: false },
  brandStrip: false,
  body: (
    <>
      <View style={styles.statsRow}>
        <View style={styles.statCell}>
          <ThemedText style={[styles.statNum, { color: theme.palette.danger, fontSize: 18 }]}>11:47 PM</ThemedText>
          <ThemedText style={styles.statLabel}>PHONE</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.forest, fontSize: 18 }]}>9:41 AM</ThemedText>
          <ThemedText style={styles.statLabel}>CORRECT IST</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.gold, fontSize: 18 }]}>+34 hr</ThemedText>
          <ThemedText style={styles.statLabel}>DRIFT</ThemedText></View>
      </View>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>HOW TO FIX IN 10 SECONDS</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={Check} color={theme.palette.forest as any} size={11} /></View>
          <ThemedText style={styles.listText}>Open <Text style={{ fontWeight: '700' }}>Settings → General → Date & Time</Text></ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Check} color={theme.palette.forest as any} size={11} /></View>
          <ThemedText style={styles.listText}>Turn on <Text style={{ fontWeight: '700' }}>"Set automatically"</Text> · syncs from carrier</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Check} color={theme.palette.forest as any} size={11} /></View>
          <ThemedText style={styles.listText}>Set timezone to <Text style={{ fontWeight: '700' }}>India Standard Time (UTC+5:30)</Text></ThemedText></View>
      </View>
      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={AlertCircle} color={theme.palette.steel as any} size={13} /></View>
        <ThemedText style={styles.reassureText}>This protects you · attackers often use clock manipulation to replay payment requests</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => {
          handleAction('⚙️ Opening phone Settings');
          Linking.openSettings();
        }} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Settings} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Open phone Settings</ThemedText>
        </Pressable>
        <Pressable onPress={() => handleAction('🔄 Re-checking device clock · waiting for sync', true)} style={({ pressed }) => [styles.secondaryBtn, { borderColor: theme.colors.border, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={RefreshCw} color={theme.colors.text as any} size={13} />
          <ThemedText style={styles.secondaryBtnText}>I fixed it · re-check</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

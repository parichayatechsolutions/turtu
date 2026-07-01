import React from 'react';
import { View, Pressable, Linking, Text } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, AlertTriangle, ChevronRight, Mail, MessageSquare, Phone, Check, FileText } from '@/icons';
import Svg, { Circle, Path, Line } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const SuspendedIllu = ({ styles }: { styles: any }) => (
  <View style={styles.illuWrapper}>
    <View style={styles.illuBg} />
    <Svg width="120" height="120" viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
      <Circle cx="60" cy="48" r="14" fill="white" stroke="#001D2F" strokeWidth="2.5" />
      <Path d="M40 86 Q40 70 60 70 Q80 70 80 86" fill="white" stroke="#001D2F" strokeWidth="2.5" strokeLinejoin="round" />
      <Circle cx="84" cy="36" r="14" fill="#001D2F" stroke="white" strokeWidth="3" />
      <Line x1="78" y1="30" x2="90" y2="42" stroke="#FFC01F" strokeWidth="3" strokeLinecap="round" />
      <Line x1="90" y1="30" x2="78" y2="42" stroke="#FFC01F" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  </View>
);

export const getSuspendedConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.danger, '#991B1B'],
  Illu: () => <SuspendedIllu styles={styles} />,
  headline: <ThemedText style={styles.headlineText}>Account <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>under review</Text></ThemedText>,
  sub: <ThemedText style={styles.subText}>We've temporarily paused your account due to unusual activity flagged on <Text style={{ fontWeight: '700', color: 'white' }}>Mon, 28 April</Text>. This is a precaution, not a permanent action.</ThemedText>,
  chip: { text: 'CASE #LB-RV-839224', type: 'default', dot: false },
  brandStrip: false,
  body: (
    <>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>What we noticed</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={AlertTriangle} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>4 cancelled orders</Text> within 90 minutes from different addresses</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={AlertCircle} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}>Logins from <Text style={{ fontWeight: '700' }}>Mumbai, Pune, and Bengaluru</Text> within 2 hours</ThemedText></View>
      </View>
      
      <View style={styles.infoCard}>
        <ThemedText style={[styles.infoTitle, { marginBottom: 6, padding: 4 }]}>Talk to us · resolve in <Text style={{ color: theme.colors.text, fontWeight: '700' }}>avg 18 min</Text></ThemedText>
        <Pressable style={styles.supportRow} onPress={() => {
          handleAction('💬 Opening live chat', true);
          try { router.push('/live-chat' as any); } catch(e) {}
        }}>
          <View style={[styles.supportIcon, { backgroundColor: theme.palette.steel }]}><Icon icon={MessageSquare} color="white" size={16} /></View>
          <View style={{ flex: 1 }}>
            <ThemedText style={styles.supportTitle}>Live chat</ThemedText>
            <ThemedText style={styles.supportMeta}>Open · avg <Text style={{ fontWeight: '700' }}>2 min</Text> reply</ThemedText></View>
          <Icon icon={ChevronRight} color={theme.colors.textSecondary as any} size={13} />
        </Pressable>
        <Pressable style={[styles.supportRow, styles.supportRowBorder]} onPress={() => {
          handleAction('📧 Opening email client', true);
          Linking.openURL('mailto:review@localbites.in');
        }}>
          <View style={[styles.supportIcon, { backgroundColor: theme.palette.amber }]}><Icon icon={Mail} color={theme.palette.midnight as any} size={16} /></View>
          <View style={{ flex: 1 }}>
            <ThemedText style={styles.supportTitle}>Email support</ThemedText>
            <ThemedText style={styles.supportMeta}><Text style={{ fontWeight: '700' }}>review@localbites.in</Text> · reply in 4 hr</ThemedText></View>
          <Icon icon={ChevronRight} color={theme.colors.textSecondary as any} size={13} />
        </Pressable>
        <Pressable style={[styles.supportRow, styles.supportRowBorder]} onPress={() => {
          handleAction('📞 Opening phone dialer', true);
          Linking.openURL('tel:+918044679200');
        }}>
          <View style={[styles.supportIcon, { backgroundColor: theme.palette.forest }]}><Icon icon={Phone} color="white" size={16} /></View>
          <View style={{ flex: 1 }}>
            <ThemedText style={styles.supportTitle}>Call us</ThemedText>
            <ThemedText style={styles.supportMeta}><Text style={{ fontWeight: '700' }}>+91 80 4467 9200</Text> · 9 AM - 9 PM IST</ThemedText></View>
          <Icon icon={ChevronRight} color={theme.colors.textSecondary as any} size={13} />
        </Pressable>
      </View>

      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={Check} color={theme.colors.success as any} size={13} /></View>
        <ThemedText style={styles.reassureText}><Text style={{ fontWeight: '700', color: theme.palette.forest }}>No money lost.</Text> Active orders complete normally · refunds for cancelled ones in 5-7 days</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => handleAction('📝 Opening appeal form')} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={FileText} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Submit appeal form</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

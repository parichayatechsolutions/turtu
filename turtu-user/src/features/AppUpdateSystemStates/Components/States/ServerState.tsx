import React, { useEffect, useRef } from 'react';
import { View, Animated, Pressable, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, Check, RefreshCw, Globe, Code, Hexagon, Clock } from '@/icons';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const ServerIllu = ({ styles }: { styles: any }) => {
  const opAnim = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(opAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(opAnim, { toValue: 0.3, duration: 400, useNativeDriver: true })
    ])).start();
  }, []);
  return (
    <View style={styles.illuWrapper}>
      <View style={styles.illuBg} />
      <Svg width="120" height="120" viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
        <Rect x="40" y="44" width="40" height="14" rx="3" fill="white" stroke="#001D2F" strokeWidth="2" />
        <Rect x="40" y="62" width="40" height="14" rx="3" fill="white" stroke="#001D2F" strokeWidth="2" />
        <Rect x="40" y="80" width="40" height="14" rx="3" fill="white" stroke="#001D2F" strokeWidth="2" />
        <Circle cx="52" cy="69" r="2" fill="#DC2626" />
        <Circle cx="46" cy="87" r="2" fill="#DC2626" />
        <Path d="M55 92 H59 V98 H55 Z" fill="#001D2F" />
      </Svg>
      <Animated.View style={{ opacity: opAnim, position: 'absolute', width: 120, height: 120 }}>
        <Svg width="120" height="120" viewBox="0 0 120 120">
          <Circle cx="46" cy="51" r="2" fill="#DC2626" />
          <Path d="M70 44 Q72 36 68 32 Q66 38 64 34 Q60 42 64 46 Q66 38 70 44 Z" fill="#FFC01F" />
        </Svg>
      </Animated.View>
      <Animated.View style={{ opacity: Animated.subtract(1, opAnim), position: 'absolute', width: 120, height: 120 }}>
        <Svg width="120" height="120" viewBox="0 0 120 120">
          <Circle cx="52" cy="51" r="2" fill="#DC2626" />
          <Circle cx="46" cy="69" r="2" fill="#DC2626" />
          <Path d="M50 44 Q52 38 50 34 Q48 38 46 36 Q44 42 48 44 Q50 38 50 44 Z" fill="#FFC01F" />
        </Svg>
      </Animated.View>
    </View>
  );
};

export const getServerConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.danger, '#991B1B'],
  Illu: () => <ServerIllu styles={styles} />,
  headline: <ThemedText style={styles.headlineText}>Our <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>servers tripped</Text></ThemedText>,
  sub: <ThemedText style={styles.subText}>Something broke on our end · not your fault. Our team got pinged 12 seconds ago and is on it. Bengaluru-based engineers are typically fast.</ThemedText>,
  chip: { text: 'STATUS · 500 INTERNAL', type: 'default', dot: true },
  brandStrip: false,
  body: (
    <>
      <View style={styles.statsRow}>
        <View style={styles.statCell}>
          <ThemedText style={[styles.statNum, { color: theme.palette.danger }]}>500</ThemedText>
          <ThemedText style={styles.statLabel}>HTTP STATUS</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.steel }]}>12 sec</ThemedText>
          <ThemedText style={styles.statLabel}>SINCE ALERT</ThemedText></View>
        <View style={[styles.statCell, styles.statCellBorder]}>
          <ThemedText style={[styles.statNum, { color: theme.palette.gold }]}>~5 min</ThemedText>
          <ThemedText style={styles.statLabel}>EST. FIX</ThemedText></View>
      </View>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>DIAGNOSTICS FOR SUPPORT</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={Code} color={theme.palette.steel as any} size={11} /></View>
          <ThemedText style={styles.listText}>Trace ID · <Text style={{ fontWeight: '700' }}>tx-839224-AB7F</Text></ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Hexagon} color={theme.palette.steel as any} size={11} /></View>
          <ThemedText style={styles.listText}>Region · <Text style={{ fontWeight: '700' }}>ap-south-1</Text> (Mumbai)</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Clock} color={theme.palette.steel as any} size={11} /></View>
          <ThemedText style={styles.listText}>Timestamp · <Text style={{ fontWeight: '700' }}>2026-05-01 09:41:23 IST</Text></ThemedText></View>
      </View>
      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={Check} color={theme.colors.success as any} size={13} /></View>
        <ThemedText style={styles.reassureText}><Text style={{ fontWeight: '700', color: theme.palette.forest }}>Nothing was charged.</Text> Order didn't go through · cart is preserved · we auto-retry every 30 seconds</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => handleAction('🔄 Retrying server connection')} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={RefreshCw} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Try again</ThemedText>
        </Pressable>
        <Pressable onPress={() => handleAction('🌐 Opening status.localbites.in')} style={({ pressed }) => [styles.secondaryBtn, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Globe} color={theme.colors.text as any} size={13} />
          <ThemedText style={styles.secondaryBtnText}>Check status.localbites.in</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

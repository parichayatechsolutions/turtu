import React, { useEffect, useRef } from 'react';
import { View, Animated, Pressable, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, Bell } from '@/icons';
import Svg, { Circle, Path } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const RegionIllu = ({ styles }: { styles: any }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(Animated.parallel([
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.4, duration: 1250, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 0, useNativeDriver: true })
      ]),
      Animated.sequence([
        Animated.timing(opAnim, { toValue: 0, duration: 1250, useNativeDriver: true }),
        Animated.timing(opAnim, { toValue: 1, duration: 0, useNativeDriver: true })
      ])
    ])).start();
  }, []);
  return (
    <View style={styles.illuWrapper}>
      <View style={styles.illuBg} />
      <Svg width="120" height="120" viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
        <Path d="M40 38 L52 32 L62 30 L72 35 L82 42 L86 52 L84 64 L80 74 L74 84 L66 90 L58 90 L50 84 L42 76 L36 64 L34 52 L36 44 Z" fill="white" stroke="#001D2F" strokeWidth="2.5" strokeLinejoin="round" />
        <Circle cx="64" cy="56" r="6" fill="#FFC01F" stroke="#001D2F" strokeWidth="2" />
        <Circle cx="46" cy="48" r="2.5" fill="#92CAAF" />
        <Circle cx="56" cy="68" r="2.5" fill="#92CAAF" />
        <Circle cx="74" cy="48" r="2.5" fill="#92CAAF" />
        <Circle cx="68" cy="74" r="2.5" fill="#5C8198" />
      </Svg>
      <Animated.View style={{ transform: [{ scale }], opacity: opAnim, position: 'absolute', width: 22, height: 22, left: 53, top: 45 }}>
        <Svg width="22" height="22" viewBox="0 0 22 22">
          <Circle cx="11" cy="11" r="11" fill="none" stroke="#FFC01F" strokeWidth="2" />
        </Svg>
      </Animated.View>
    </View>
  );
};

export const getRegionConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.midnight, '#002B47', theme.palette.steel],
  Illu: () => <RegionIllu styles={styles} />,
  headline: <ThemedText style={[styles.headlineText, { fontSize: 26 }]}>We're not <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>in your area</Text> yet</ThemedText>,
  sub: <ThemedText style={styles.subText}>LocalBites is currently live in <Text style={{ fontWeight: '700', color: 'white' }}>3 cities</Text>. Bengaluru is our home base, with Mumbai and Delhi launching this quarter. Pune and Hyderabad next.</ThemedText>,
  chip: { text: <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><Circle cx="12" cy="12" r="10"/><Circle cx="12" cy="12" r="4" fill="white"/></Svg><ThemedText style={[styles.chipText, { marginLeft: 2 }]}>DETECTED · COIMBATORE</ThemedText></View>, type: 'default', dot: false },
  brandStrip: false,
  body: (
    <>
      <ThemedText style={[styles.infoTitle, { marginBottom: 6 }]}>Switch to a live city</ThemedText>
      <View style={[styles.infoCard, { padding: 6 }]}>
        <Pressable style={styles.regionRow} onPress={() => handleAction('Switched to Bengaluru')}>
          <View style={styles.regionFlag}><Text style={{}}>🟢</Text></View>
          <View style={styles.regionInfo}>
            <ThemedText style={styles.regionName}>Bengaluru</ThemedText>
            <ThemedText style={styles.regionStats}><Text style={{ fontWeight: '700' }}>340+</Text> restaurants · <Text style={{ fontWeight: '700' }}>1.2K</Text> stores · 60-min delivery</ThemedText></View>
          <View style={[styles.regionPill, { backgroundColor: theme.colors.successSurface }]}><ThemedText style={[styles.regionPillText, { color: theme.palette.pine }]}>LIVE</ThemedText></View>
        </Pressable>
        <Pressable style={[styles.regionRow, { borderTopWidth: 1, borderTopColor: theme.colors.border, marginTop: 2, paddingTop: 12 }]} onPress={() => handleAction('Switched to Mumbai')}>
          <View style={styles.regionFlag}><Text style={{}}>🟢</Text></View>
          <View style={styles.regionInfo}>
            <ThemedText style={styles.regionName}>Mumbai</ThemedText>
            <ThemedText style={styles.regionStats}><Text style={{ fontWeight: '700' }}>180+</Text> restaurants · <Text style={{ fontWeight: '700' }}>520</Text> stores · 70-min delivery</ThemedText></View>
          <View style={[styles.regionPill, { backgroundColor: theme.colors.successSurface }]}><ThemedText style={[styles.regionPillText, { color: theme.palette.pine }]}>LIVE</ThemedText></View>
        </Pressable>
        <Pressable style={[styles.regionRow, { borderTopWidth: 1, borderTopColor: theme.colors.border, marginTop: 2, paddingTop: 12 }]} onPress={() => handleAction('Switched to Delhi NCR')}>
          <View style={styles.regionFlag}><Text style={{}}>🟢</Text></View>
          <View style={styles.regionInfo}>
            <ThemedText style={styles.regionName}>Delhi NCR</ThemedText>
            <ThemedText style={styles.regionStats}><Text style={{ fontWeight: '700' }}>240+</Text> restaurants · <Text style={{ fontWeight: '700' }}>740</Text> stores · 65-min delivery</ThemedText></View>
          <View style={[styles.regionPill, { backgroundColor: theme.colors.successSurface }]}><ThemedText style={[styles.regionPillText, { color: theme.palette.pine }]}>LIVE</ThemedText></View>
        </Pressable>
        <Pressable style={[styles.regionRow, { borderTopWidth: 1, borderTopColor: theme.colors.border, marginTop: 2, paddingTop: 12 }]} onPress={() => handleAction('🟡 Added to Pune waitlist')}>
          <View style={styles.regionFlag}><Text style={{}}>🟡</Text></View>
          <View style={styles.regionInfo}>
            <ThemedText style={styles.regionName}>Pune</ThemedText>
            <ThemedText style={styles.regionStats}>Launching <Text style={{ fontWeight: '700' }}>June 2026</Text> · join 4,200 waitlisters</ThemedText></View>
          <View style={[styles.regionPill, { backgroundColor: theme.colors.warningSurface }]}><ThemedText style={[styles.regionPillText, { color: theme.palette.gold }]}>SOON</ThemedText></View>
        </Pressable>
        <Pressable style={[styles.regionRow, { borderTopWidth: 1, borderTopColor: theme.colors.border, marginTop: 2, paddingTop: 12 }]} onPress={() => handleAction('🟡 Added to Hyderabad waitlist')}>
          <View style={styles.regionFlag}><Text style={{}}>🟡</Text></View>
          <View style={styles.regionInfo}>
            <ThemedText style={styles.regionName}>Hyderabad</ThemedText>
            <ThemedText style={styles.regionStats}>Launching <Text style={{ fontWeight: '700' }}>Aug 2026</Text> · join 2,800 waitlisters</ThemedText></View>
          <View style={[styles.regionPill, { backgroundColor: theme.colors.warningSurface }]}><ThemedText style={[styles.regionPillText, { color: theme.palette.gold }]}>SOON</ThemedText></View>
        </Pressable>
      </View>

      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={AlertCircle} color={theme.palette.steel as any} size={13} /></View>
        <ThemedText style={styles.reassureText}>Your account works across all cities · just switch when traveling. We auto-detect from your phone GPS</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => handleAction('🔔 Added to Coimbatore waitlist')} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }], flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }]}>
          <Icon icon={Bell} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Join Coimbatore waitlist</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

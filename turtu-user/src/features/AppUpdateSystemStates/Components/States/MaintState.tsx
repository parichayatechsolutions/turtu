import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, Pressable, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Bell, Globe, RefreshCw } from '@/icons';
import Svg, { Circle, Path, Rect, G } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const MaintIllu = ({ styles }: { styles: any }) => {
  const rotAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.timing(rotAnim, { toValue: 1, duration: 3000, easing: Easing.linear, useNativeDriver: true })).start();
  }, []);
  const spin = rotAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return (
    <View style={styles.illuWrapper}>
      <View style={styles.illuBg} />
      <Svg width="120" height="120" viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
        <Path d="M60 28 L92 60 L60 92 L28 60 Z" fill="#FFC01F" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
        <G transform="translate(60 60)">
          <Path d="M-12 -8 L-2 -18 L4 -12 L-6 -2 Z" fill="#001D2F" />
          <Path d="M-2 -2 L12 12" stroke="#001D2F" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="-12" cy="-8" r="3" fill="#FFC01F" stroke="#001D2F" strokeWidth="1.5" />
        </G>
        <G transform="translate(35 35)">
          <Circle r="6" fill="white" stroke="#001D2F" strokeWidth="1.5" />
          <Circle r="2" fill="#001D2F" />
        </G>
      </Svg>
      <Animated.View style={{ transform: [{ rotate: spin }], width: 20, height: 20, position: 'absolute', top: 25, left: 25 }}>
        <Svg width="20" height="20" viewBox="-10 -10 20 20">
          <Rect x="-1" y="-9" width="2" height="3" fill="#001D2F" />
          <Rect x="-1" y="6" width="2" height="3" fill="#001D2F" />
          <Rect x="-9" y="-1" width="3" height="2" fill="#001D2F" />
          <Rect x="6" y="-1" width="3" height="2" fill="#001D2F" />
        </Svg>
      </Animated.View>
    </View>
  );
};

const ActiveDot = ({ theme, styles }: { theme: any; styles: any }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opAnim = useRef(new Animated.Value(0.7)).current;
  useEffect(() => {
    Animated.loop(Animated.parallel([
      Animated.timing(scale, { toValue: 1.6, duration: 2000, easing: Easing.out(Easing.ease), useNativeDriver: true }),
      Animated.timing(opAnim, { toValue: 0, duration: 2000, easing: Easing.out(Easing.ease), useNativeDriver: true })
    ])).start();
  }, []);
  return (
    <View style={[styles.timelineDot, { backgroundColor: theme.palette.amber, borderColor: theme.palette.amber }]}>
       <Animated.View style={{ position: 'absolute', top: -4, left: -4, right: -4, bottom: -4, borderRadius: 16, borderWidth: 2, borderColor: theme.palette.amber, transform: [{ scale }], opacity: opAnim }} />
       <Icon icon={RefreshCw} color={theme.palette.midnight as any} size={9} />
    </View>
  );
};

export const getMaintConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.steel, theme.palette.midnight],
  Illu: () => <MaintIllu styles={styles} />,
  headline: <ThemedText style={styles.headlineText}>We're <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>tuning things up</Text></ThemedText>,
  sub: <ThemedText style={styles.subText}>Scheduled maintenance · upgrading our database to handle 3× more orders. Back at <Text style={{ fontWeight: '700', color: 'white' }}>14:30 IST</Text> sharp.</ThemedText>,
  chip: { text: 'ETA · 14:30 IST', type: 'default', dot: true },
  brandStrip: false,
  body: (
    <>
      <View style={styles.infoCard}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
          <ThemedText style={styles.infoTitle}>PROGRESS</ThemedText>
          <ThemedText style={{ fontFamily: 'JetBrainsMono_700Bold', fontSize: 13, color: theme.colors.text }}>65%</ThemedText></View>
        <View style={{ height: 8, backgroundColor: theme.colors.border, borderRadius: 100, overflow: 'hidden' }}>
          <LinearGradient colors={[theme.palette.steel, theme.palette.forest]} start={{x:0, y:0}} end={{x:1, y:0}} style={{ width: '65%', height: '100%', borderRadius: 100 }} />
        </View>
      </View>
      
      <View style={styles.infoCard}>
        <View style={[styles.timelineStep, { paddingBottom: 14 }]}>
          <View style={styles.timelineLine} />
          <View style={[styles.timelineDot, { backgroundColor: theme.palette.forest, borderColor: theme.palette.forest }]}><Icon icon={Check} color="white" size={11} /></View>
          <View style={{ flex: 1, paddingTop: 1 }}>
            <ThemedText style={[styles.timelineTitle, { color: theme.colors.text }]}>Snapshot backup completed</ThemedText>
            <ThemedText style={styles.timelineMeta}>13:00 IST · 12 min ago</ThemedText></View>
        </View>
        <View style={[styles.timelineStep, { paddingBottom: 14 }]}>
          <View style={styles.timelineLine} />
          <View style={[styles.timelineDot, { backgroundColor: theme.palette.forest, borderColor: theme.palette.forest }]}><Icon icon={Check} color="white" size={11} /></View>
          <View style={{ flex: 1, paddingTop: 1 }}>
            <ThemedText style={[styles.timelineTitle, { color: theme.colors.text }]}>Database upgrade · v14 → v16</ThemedText>
            <ThemedText style={styles.timelineMeta}>13:08 IST · 4 min ago</ThemedText></View>
        </View>
        <View style={[styles.timelineStep, { paddingBottom: 14 }]}>
          <View style={styles.timelineLine} />
          <ActiveDot theme={theme} styles={styles} />
          <View style={{ flex: 1, paddingTop: 1 }}>
            <ThemedText style={[styles.timelineTitle, { color: theme.colors.text }]}>Re-indexing 23M restaurant entries</ThemedText>
            <ThemedText style={styles.timelineMeta}>In progress · ~8 min remaining</ThemedText></View>
        </View>
        <View style={[styles.timelineStep, { paddingBottom: 14 }]}>
          <View style={styles.timelineLine} />
          <View style={styles.timelineDot} />
          <View style={{ flex: 1, paddingTop: 1 }}>
            <ThemedText style={[styles.timelineTitle, { color: theme.colors.textSecondary }]}>Smoke tests on staging</ThemedText>
            <ThemedText style={styles.timelineMeta}>Scheduled 14:18 IST</ThemedText></View>
        </View>
        <View style={styles.timelineStep}>
          <View style={styles.timelineDot} />
          <View style={{ flex: 1, paddingTop: 1 }}>
            <ThemedText style={[styles.timelineTitle, { color: theme.colors.textSecondary }]}>Live traffic restored</ThemedText>
            <ThemedText style={styles.timelineMeta}>ETA 14:30 IST</ThemedText></View>
        </View>
      </View>

      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={Check} color={theme.colors.success as any} size={13} /></View>
        <ThemedText style={styles.reassureText}><Text style={{ fontWeight: '700', color: theme.palette.forest }}>Active orders unaffected.</Text> If your delivery is in progress, your agent has live tracking via offline mode</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => handleAction("🔔 We'll notify you when servers are back")} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.midnight, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Bell} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Notify me when back</ThemedText>
        </Pressable>
        <Pressable onPress={() => handleAction("🌐 Opening status.localbites.in")} style={({ pressed }) => [styles.secondaryBtn, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Globe} color={theme.colors.text as any} size={13} />
          <ThemedText style={styles.secondaryBtnText}>View status page</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

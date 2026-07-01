import React, { useEffect, useRef } from 'react';
import { View, Animated, Pressable, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Download, Zap, Clock } from '@/icons';
import Svg, { Circle, Path } from 'react-native-svg';
import { StateConfig } from '../SystemTakeoverTypes';

const SoftUpdateIllu = ({ styles }: { styles: any }) => {
  const opAnim = useRef(new Animated.Value(0.4)).current;
  const opAnim2 = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(opAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(opAnim, { toValue: 0.4, duration: 1000, useNativeDriver: true })
    ])).start();
    Animated.loop(Animated.sequence([
      Animated.timing(opAnim2, { toValue: 0.4, duration: 1250, useNativeDriver: true }),
      Animated.timing(opAnim2, { toValue: 1, duration: 1250, useNativeDriver: true })
    ])).start();
  }, []);
  return (
    <View style={styles.illuWrapper}>
      <View style={styles.illuBg} />
      <Svg width="120" height="120" viewBox="0 0 120 120">
        <Circle cx="60" cy="60" r="42" fill="rgba(255,255,255,0.18)" />
        <Circle cx="60" cy="60" r="42" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
        <Path d="M60 36 L60 78" stroke="white" strokeWidth="5" strokeLinecap="round" />
        <Path d="M44 64 L60 80 L76 64" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
      <Animated.View style={{ opacity: opAnim, position: 'absolute', width: 120, height: 120 }}>
        <Svg width="120" height="120" viewBox="0 0 120 120">
          <Path d="M30 26 L33 29 L30 32 L27 29 Z" fill="#FFC01F" />
        </Svg>
      </Animated.View>
      <Animated.View style={{ opacity: opAnim2, position: 'absolute', width: 120, height: 120 }}>
        <Svg width="120" height="120" viewBox="0 0 120 120">
          <Path d="M92 38 L95 41 L92 44 L89 41 Z" fill="#FFC01F" />
        </Svg>
      </Animated.View>
    </View>
  );
};

export const getSoftUpdateConfig = (theme: any, handleAction: (msg: string, isSuccess?: boolean) => void, styles: any): StateConfig => ({
  bgGradient: [theme.palette.forest, theme.palette.pine, theme.palette.midnight],
  Illu: () => <SoftUpdateIllu styles={styles} />,
  headline: <ThemedText style={styles.headlineText}>Update <Text style={{ color: theme.palette.amber, fontWeight: '600', fontStyle: 'italic', fontFamily: 'Fraunces_600SemiBold', fontSize: 26 }}>available</Text></ThemedText>,
  sub: <ThemedText style={styles.subText}>A new version is ready with faster checkout, fixed grocery cart bugs, and 3 fresh restaurant categories. Free over WiFi.</ThemedText>,
  chip: { text: 'v2.4.0 → v2.5.0', type: 'default', dot: false },
  brandStrip: true,
  body: (
    <>
      <View style={styles.infoCard}>
        <ThemedText style={styles.infoTitle}>WHAT'S NEW IN V2.5.0</ThemedText>
        <View style={styles.listItem}>
          <View style={styles.listIcon}><Icon icon={Check} color={theme.palette.forest as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>40% faster checkout</Text> · Cached payment methods load instantly</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Check} color={theme.palette.forest as any} size={11} /></View>
          <ThemedText style={styles.listText}><Text style={{ fontWeight: '700' }}>Fixed</Text> grocery cart losing items on app reopen</ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Zap} color={theme.palette.amber as any} size={11} /></View>
          <ThemedText style={styles.listText}>3 new categories · <Text style={{ fontWeight: '700' }}>Cloud Kitchen</Text>, <Text style={{ fontWeight: '700' }}>Healthy</Text>, <Text style={{ fontWeight: '700' }}>Late Night</Text></ThemedText></View>
        <View style={[styles.listItem, styles.listItemBorder]}>
          <View style={styles.listIcon}><Icon icon={Clock} color={theme.palette.steel as any} size={11} /></View>
          <ThemedText style={styles.listText}>Multi-store cart now supports up to <Text style={{ fontWeight: '700' }}>5 stores</Text> per order</ThemedText></View>
      </View>
      <View style={styles.reassureCard}>
        <View style={styles.reassureIcon}><Icon icon={Check} color={theme.colors.success as any} size={13} /></View>
        <ThemedText style={styles.reassureText}><Text style={{ fontWeight: '700', color: theme.palette.forest }}>Your cart and active orders are safe.</Text> The update preserves all data · 18 MB · ~30 seconds on 4G</ThemedText></View>
      <View style={styles.ctaStack}>
        <Pressable onPress={() => handleAction('⬇ Downloading v2.5.0 · 18 MB')} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.palette.forest, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Icon icon={Download} color="white" size={14} />
          <ThemedText style={styles.primaryBtnText}>Update now</ThemedText>
        </Pressable>
        <Pressable onPress={() => handleAction('Will remind you tomorrow · update later', false)} style={({ pressed }) => [styles.secondaryBtn, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <ThemedText style={styles.secondaryBtnText}>Update later</ThemedText>
        </Pressable>
      </View>
    </>
  )
});

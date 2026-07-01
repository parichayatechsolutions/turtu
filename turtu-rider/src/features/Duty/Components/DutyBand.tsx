import React, { useRef, useEffect } from 'react';
import { Animated, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, Bell, MapPin, AlertCircle, Shield } from '@/icons';
import { useTheme, palette, spacing, radii } from '@/theme';
import type { DutyStatus } from '@/features/Duty/Types';

const BAND_COLORS: Record<string, readonly [string, string]> = {
  offline: [palette.darkElevated, palette.darkSurface],
  'going-online': [palette.darkElevated, palette.darkSurface],
  loading: [palette.gold, palette.darkGold],
  online: [palette.forest, palette.pine],
  'no-jobs': [palette.forest, palette.pine],
  blocked: [palette.gold, palette.darkGold],
};

type Props = {
  status: DutyStatus;
  riderName: string;
  initials: string;
  greeting: string;
  locationEnabled: boolean;
  insetTop: number;
  onToggle: () => void;
  onNotificationPress: () => void;
  onLocationPress: () => void;
  onSafetyPress: () => void;
};

export function DutyBand({
  status,
  riderName,
  initials,
  greeting,
  locationEnabled,
  insetTop,
  onToggle,
  onNotificationPress,
  onLocationPress,
  onSafetyPress,
}: Props) {
  const theme = useTheme();
  const isOnline = status === 'online' || status === 'no-jobs';
  const isGoingOnline = status === 'going-online';
  const isBlocked = status === 'blocked';

  const [from, to] = BAND_COLORS[status] ?? BAND_COLORS.offline;

  const switchAnim = useRef(new Animated.Value(isOnline ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(switchAnim, {
      toValue: isOnline ? 1 : 0,
      duration: 260,
      useNativeDriver: false,
    }).start();
  }, [isOnline, switchAnim]);

  const thumbTranslate = switchAnim.interpolate({ inputRange: [0, 1], outputRange: [3, 26] });
  const trackColor = switchAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [palette.whiteOverlayMedium, palette.amber],
  });

  let stateLabel = 'You\'re offline';
  let hintLabel = 'Go online to start receiving delivery jobs';
  if (isGoingOnline) { stateLabel = 'Going online…'; hintLabel = 'Verifying location & availability'; }
  else if (status === 'loading') { stateLabel = 'Verification in progress…'; hintLabel = 'We’re checking your documents'; }
  else if (status === 'online') { stateLabel = 'You\'re online'; hintLabel = 'Receiving jobs · you\'re in the queue'; }
  else if (status === 'no-jobs') { stateLabel = 'You\'re online'; hintLabel = 'Online · low demand nearby'; }
  else if (isBlocked) { stateLabel = 'Approval pending'; hintLabel = 'You can\'t go online until you\'re verified'; }

  return (
    <View style={[styles.band, { paddingTop: insetTop + spacing[3], backgroundColor: from }]}>
      {/* Subtle glow orb */}
      <View style={[styles.glowOrb, { backgroundColor: to }]} pointerEvents="none" />

      {/* Row 1: Avatar + Name + Safety Shield + Bell */}
      <View style={styles.topRow}>
        <View style={[styles.avatar, { backgroundColor: palette.amber }]}>
          <Text variant="h3" style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.nameBlock}>
          <Text variant="bodySmall" style={[styles.greeting, { color: theme.colors.textOverlaySecondary }]}>{greeting}</Text>
          <Text variant="bodyStrong" style={styles.riderName}>{riderName}</Text>
        </View>
        <TouchableOpacity style={styles.shield} onPress={onSafetyPress} activeOpacity={0.75}>
          <Icon icon={Shield} size="md" color="danger" strokeWidth={2} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bell} onPress={onNotificationPress} activeOpacity={0.75}>
          <Icon icon={Bell} size="md" color="textOnDark" strokeWidth={1.75} />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      {/* Row 2: Location */}
      <TouchableOpacity
          style={styles.locRow}
          onPress={locationEnabled ? undefined : onLocationPress}
          activeOpacity={locationEnabled ? 1 : 0.7}
      >
        <Icon
            icon={locationEnabled ? MapPin : AlertCircle}
            size="sm"
            color={locationEnabled ? 'textOnDark' : 'accent'}
            strokeWidth={1.75}
        />
        {locationEnabled ? (
            <Text variant="smallStrong" style={[styles.locText, { color: palette.whiteOverlay85 }]}>
              Koramangala 1st Block{' '}
              <Text variant="small" style={[styles.locSub, { color: theme.colors.textOverlaySecondary }]}>· your location</Text>
            </Text>
        ) : (
            <Text variant="smallStrong" style={[styles.locText, { color: palette.amber }]}>
              Location unknown — Tap to enable
            </Text>
        )}
      </TouchableOpacity>

      {/* Toggle card */}
      <Pressable
          style={[styles.toggleCard, isBlocked && styles.toggleCardLocked, { backgroundColor: palette.whiteOverlayBorder, borderColor: palette.whiteOverlayMedium }]}
          onPress={onToggle}
          android_ripple={{ color: palette.whiteOverlayLight, borderless: false }}
      >
        <View style={styles.toggleInfo}>
          <Text variant="h3" style={styles.toggleState}>{stateLabel}</Text>
          <Text variant="caption" style={[styles.toggleHint, { color: theme.colors.textOverlaySecondary }]}>{hintLabel}</Text>
        </View>
        {/* Custom animated switch */}
        <Animated.View style={[styles.switchTrack, { backgroundColor: trackColor }]}>
          <Animated.View style={[styles.switchThumb, { transform: [{ translateX: thumbTranslate }] }]} />
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[5],
    position: 'relative',
    overflow: 'hidden',
  },
  glowOrb: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    opacity: 0.18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    zIndex: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radii.cardMd,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  avatarText: {
    color: palette.midnight,
  },
  nameBlock: { flex: 1 },
  greeting: {},
  riderName: {
    color: palette.white,
  },
  bell: {
    width: 38,
    height: 38,
    borderRadius: radii.card,
    backgroundColor: palette.whiteOverlayBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: palette.amber,
    borderWidth: 1.5,
    borderColor: palette.forest,
  },
  shield: {
    width: 38,
    height: 38,
    borderRadius: radii.card,
    backgroundColor: palette.whiteOverlayBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginTop: spacing[4],
    zIndex: 2,
  },
  locText: {},
  locSub: {},
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    borderWidth: 1,
    borderRadius: radii.cardHero,
    padding: spacing[4],
    marginTop: spacing[4],
    zIndex: 2,
  },
  toggleCardLocked: { opacity: 0.82 },
  toggleInfo: { flex: 1 },
  toggleState: {
    color: palette.white,
  },
  toggleHint: { marginTop: spacing[1] / 2 },
  switchTrack: {
    width: 58,
    height: 32,
    borderRadius: radii.pill,
    flexShrink: 0,
  },
  switchThumb: {
    position: 'absolute',
    top: 3,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: palette.white,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
});

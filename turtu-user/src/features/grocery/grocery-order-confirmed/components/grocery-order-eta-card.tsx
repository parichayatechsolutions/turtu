import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Zap, Calendar, Moon } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type Props = {
  orderId?: string;
  deliveryType?: 'instant' | 'scheduled' | 'lateNight';
  etaMin?: string;
  etaMax?: string;
  scheduledTime?: string;
  addressLabel?: string;
  isColdChainEnabled?: boolean;
  soonTimeInfo?: { startsInLabel: string; packingInLabel: string } | null;
  packingTimeStr?: string;
};

export function GroceryOrderEtaCard({ deliveryType = 'instant', etaMin, etaMax, scheduledTime, addressLabel, isColdChainEnabled, soonTimeInfo, packingTimeStr }: Props) {
  const theme = useTheme();

  const isSpecial = deliveryType === 'scheduled' || deliveryType === 'lateNight';
  const IconComp = deliveryType === 'lateNight' ? Moon : deliveryType === 'scheduled' ? Calendar : Zap;
  const iconColor = isSpecial ? theme.colors.primaryOn : theme.colors.warning;
  const iconBg = isSpecial ? theme.colors.steel : theme.colors.surfaceInverse;
  const labelText = isSpecial ? 'SCHEDULED FOR' : 'ARRIVING IN';

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}>
      {/* Background orb */}
      <View style={[styles.orb, { backgroundColor: theme.colors.successSurface }]} />

      {/* Icon with pulsating ring */}
      <View style={styles.iconContainer}>
        <ActiveRing color={isSpecial ? theme.colors.steel + '4D' : theme.colors.warning} />
        <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
          <Icon icon={IconComp} size={26} color={iconColor} fill={deliveryType === 'instant' ? iconColor : 'none'} strokeWidth={isSpecial ? 2 : 2.5} />
        </View>
      </View>

      <View style={styles.textContent}>
        <ThemedText style={[styles.label, { color: theme.colors.textSecondary }]}>
          {labelText}
        </ThemedText>
        {isSpecial ? (
          <ThemedText variant="h1" style={[styles.value, { color: theme.colors.primary }]}>
            {scheduledTime}
          </ThemedText>
        ) : (
          <ThemedText variant="h1" style={[styles.value, { color: theme.colors.primary }]}>
            {etaMin}–{etaMax} min
          </ThemedText>
        )}
        <ThemedText style={[styles.sub, { color: theme.colors.textSecondary }]}>
          {deliveryType === 'lateNight' ? '🌙 Sweet dreams · arriving bright and early' :
           deliveryType === 'scheduled' ? (
             soonTimeInfo 
              ? `⏰ Starting soon · ${soonTimeInfo.startsInLabel} from now` 
              : `${packingTimeStr}${isColdChainEnabled ? ' · Cold-chain enabled' : ''}`
           ) : (
            <>
              to <Text style={[styles.subBold, { color: theme.colors.text }]}>{addressLabel}</Text>
              {isColdChainEnabled && ' · Cold-chain enabled'}
            </>
          )}
        </ThemedText>
      </View>
    </View>
  );
}

function ActiveRing({ color }: { color: string }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.25)).current;
  
  useEffect(() => {
    Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.3, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        styles.activeRing,
        { borderColor: color, opacity, transform: [{ scale }] },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 18,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    position: 'relative',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2 },
  orb: {
    position: 'absolute',
    top: -25,
    right: -25,
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.5 },
  iconContainer: {
    position: 'relative',
    width: 56,
    height: 56,
    zIndex: 2 },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
    zIndex: 2 },
  activeRing: {
    borderRadius: 18,
    borderWidth: 2,
    position: 'absolute',
    top: -4, left: -4, right: -4, bottom: -4,
    zIndex: 1 },
  textContent: {
    flex: 1,
    zIndex: 2 },
  label: {
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: spacing.xs },
  value: {
    letterSpacing: -0.1 },
  sub: {
    fontSize: 12,
    marginTop: spacing.xs,
    lineHeight: 16 },
  subBold: {
    fontWeight: '600' } });

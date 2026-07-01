import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { StoreGroup } from '@/features/local-stores/types/cart-types';
import { Icon, Clock, RotateCw, CheckCircle2 } from '@/icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

export type StoreOrderStatus = 'awaiting' | 'accepted' | 'out-for-delivery' | 'delivered' | 'rejected' | 'timeout';

type Props = {
  storeGroup: StoreGroup;
  status: StoreOrderStatus;
  timerSec: number;
  onReject?: () => void;
  onPress?: () => void;
  isCOD?: boolean;
};

export function StoreStatusCard({ storeGroup, status, timerSec, onReject, onPress, isCOD }: Props) {
  const theme = useTheme();

  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    ).start();
  }, [pulseAnim]);

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.6],
  });
  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 0],
  });

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getSuborderId = () => {
    const initials = storeGroup.name.substring(0, 1).toUpperCase();
    return `#${initials}4XK29P`;
  };

  const getStatusColor = () => {
    if (status === 'rejected' || status === 'timeout') return theme.colors.danger;
    if (status === 'awaiting') return theme.colors.warning;
    return theme.colors.primary;
  };

  const renderStatusPanel = () => {
    let label = '';
    let sub = '';
    let bg = theme.colors.surface;
    let borderColor = theme.colors.border;
    let showTimer = false;
    let subColor = '#5C8198';

    if (status === 'awaiting') {
      label = 'Awaiting acceptance';
      sub = 'Store responds within 5 min · Auto-cancel if no response';
      showTimer = true;
    } else if (status === 'accepted') {
      label = 'Accepted · Preparing';
      sub = `ETA ${storeGroup.etaMinutes} min · Partner being assigned`;
      bg = theme.colors.successSurface;
      borderColor = theme.colors.success;
      subColor = theme.colors.success;
    } else if (status === 'out-for-delivery') {
      label = 'Out for delivery';
      sub = 'Partner is on the way · Track for live location';
      bg = theme.colors.successSurface;
      borderColor = theme.colors.success;
      subColor = theme.colors.success;
    } else if (status === 'delivered') {
      label = 'Delivered ✓';
      sub = 'OTP confirmed · Tap to rate your order';
      bg = theme.colors.successSurface;
      borderColor = theme.colors.success;
      subColor = theme.colors.success;
    } else if (status === 'rejected') {
      label = 'Rejected by store';
      sub = isCOD ? 'Store cannot fulfil at this time · No amount charged' : 'Store cannot fulfil at this time · Refund initiated';
      bg = theme.colors.dangerSurface;
      borderColor = theme.colors.danger;
      subColor = theme.colors.danger;
    } else if (status === 'timeout') {
      label = 'Auto-cancelled · No response';
      sub = isCOD ? 'Store did not respond in 5 min · No amount charged' : 'Store did not respond in 5 min · Refund initiated';
      bg = theme.colors.dangerSurface;
      borderColor = theme.colors.danger;
      showTimer = true; // Show 0:00
      subColor = theme.colors.danger;
    }

    const dotColor = getStatusColor();
    const showPulse = status === 'awaiting' || status === 'accepted' || status === 'rejected' || status === 'timeout';

    return (
      <View style={[styles.statusPanel, { backgroundColor: bg, borderTopColor: borderColor }]}>
        <View style={styles.dotContainer}>
          <View style={[styles.statusDot, { backgroundColor: dotColor }]} />
          {showPulse && (
            <Animated.View
              style={[
                styles.statusDotPulse,
                {
                  borderColor: dotColor,
                  transform: [{ scale: pulseScale }],
                  opacity: pulseOpacity,
                }
              ]}
            />
          )}
        </View>
        <View style={styles.statusTextCol}>
          <ThemedText variant="smallStrong" style={{ color: dotColor === theme.colors.warning ? theme.colors.text : dotColor }}>{label}</ThemedText>
          <ThemedText style={[styles.statusSub, { color: subColor }]}>{sub}</ThemedText>
        </View>
        {showTimer && (
          <View style={[styles.timerWrap, { borderColor: timerSec <= 60 && status === 'awaiting' ? theme.colors.warning : (status === 'timeout' ? theme.colors.danger : theme.colors.border) }]}>
            <Icon icon={Clock} size={14} color={status === 'timeout' ? theme.colors.danger : theme.colors.warning} />
            <ThemedText style={[styles.timerText, { color: status === 'timeout' ? theme.colors.danger : theme.colors.text }]}>
              {formatTime(timerSec)}
            </ThemedText>
          </View>
        )}
      </View>
    );
  };

  const isRefunded = status === 'rejected' || status === 'timeout';
  const storeSubtotal = storeGroup.items.reduce((acc, item) => acc + item.qty * item.unitPriceInPaise, 0);

  return (
    <Pressable onPress={onPress} onLongPress={onReject} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.logoWrap}>
          {storeGroup.logoImage ? (
            <Image source={storeGroup.logoImage} style={styles.logoImage} contentFit="cover" />
          ) : (
            <ThemedText style={{ fontSize: 20 }}>{storeGroup.emoji}</ThemedText>
          )}
        </View>
        <View style={styles.infoCol}>
          <ThemedText variant="bodyStrong">{storeGroup.name}</ThemedText>
          <ThemedText variant="small" color="textSecondary">
            <ThemedText variant="smallStrong" color="text">{storeGroup.etaMinutes} MIN</ThemedText> · {storeGroup.neighbourhood}
          </ThemedText>
        </View>
        <View style={styles.orderIdPill}>
          <ThemedText style={styles.orderIdText}>{getSuborderId()}</ThemedText>
        </View>
      </View>

      {renderStatusPanel()}

      <View style={[styles.itemsPreview, { borderTopColor: theme.colors.border }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 8 }}>
          {storeGroup.items.slice(0, 2).map((it) => {
            if (it.image) {
              return (
                <View key={it.id} style={styles.itemThumb}>
                  <Image source={it.image} style={{ width: '100%', height: '100%' }} contentFit="cover" />
                </View>
              );
            }
            
            let colors: readonly [string, string, ...string[]] = [theme.colors.surface, theme.colors.surface];
            if (it.thumbVariant === 'cake') colors = ['#FCE4D6', '#B85450'];
            else if (it.thumbVariant === 'cookies') colors = ['#FFE9A8', '#DE980D'];
            else if (it.thumbVariant === 'coffee') colors = ['#F5E6D3', '#C9A87C'];
            else if (it.thumbVariant === 'bread' || it.thumbVariant === 'pastry') colors = ['#F5E6D3', '#C9A87C'];
            else if (it.thumbVariant === 'donut') colors = ['#FCE4D6', '#B85450'];
            else if (it.thumbVariant === 'book') colors = ['#F5F5F5', '#F5F5F5']; // fallback to paper

            return (
              <LinearGradient key={it.id} colors={colors} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.itemThumb}>
                <ThemedText style={{ fontSize: 16 }}>{it.thumbEmoji || '🍞'}</ThemedText>
              </LinearGradient>
            );
          })}
          <ThemedText style={styles.itemsText} numberOfLines={1}>
            {storeGroup.items.map(it => it.name).join(' + ')}
          </ThemedText>
        </View>
        <ThemedText variant="bodyStrong" style={[isRefunded && styles.refundedAmount]}>
          ₹{(storeSubtotal / 100).toFixed(0)}
        </ThemedText>
      </View>

      {isRefunded && (
        <View style={[styles.refundBanner, { borderTopColor: isCOD ? theme.colors.success : theme.colors.warning }]}>
          <Icon icon={isCOD ? CheckCircle2 : RotateCw} size={14} color={isCOD ? theme.colors.success : theme.colors.warning} />
          <ThemedText style={styles.refundText}>
            <ThemedText variant="smallStrong">
              {isCOD ? `₹${(storeSubtotal / 100).toFixed(0)} was not charged` : `Refund of ₹${(storeSubtotal / 100).toFixed(0)} initiated`}
            </ThemedText> {isCOD ? '· You only pay for accepted orders' : '· Reflects in 3-5 business days'}
          </ThemedText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: radii.card,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  logoWrap: {
    width: 40, height: 40,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  infoCol: {
    flex: 1,
  },
  orderIdPill: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 3,
    paddingHorizontal: 7,
    borderRadius: 5,
  },
  orderIdText: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 9.5,
    color: '#5C8198',
    letterSpacing: 0.5,
  },
  statusPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderTopWidth: 1,
    gap: spacing.sm,
  },
  dotContainer: {
    width: 10, height: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusDot: {
    width: 10, height: 10,
    borderRadius: 5,
    position: 'absolute',
  },
  statusDotPulse: {
    width: 16, height: 16,
    borderRadius: 8,
    borderWidth: 2,
    position: 'absolute',
  },
  statusTextCol: {
    flex: 1,
  },
  statusSub: {
    fontSize: 10.5,
    lineHeight: 13,
    marginTop: 2,
  },
  timerWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 1.5,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 4,
  },
  timerText: {
    fontFamily: 'JetBrainsMono-Bold',
    fontSize: 13,
    fontWeight: '700',
  },
  itemsPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderTopWidth: 1,
    backgroundColor: 'white',
  },
  itemThumb: {
    width: 32, height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,29,47,0.05)',
  },
  itemsText: {
    flex: 1,
    fontSize: 11.5,
    color: '#5C8198',
  },
  refundedAmount: {
    textDecorationLine: 'line-through',
    color: '#DC2626',
  },
  refundBanner: {
    backgroundColor: '#FFF8E1',
    borderTopWidth: 1,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  refundText: {
    fontSize: 11,
    color: '#001D2F',
    flex: 1,
  },
});

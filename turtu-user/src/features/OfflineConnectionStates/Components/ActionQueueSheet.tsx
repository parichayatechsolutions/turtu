import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, Animated, Dimensions, Easing } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, X, RefreshCw, Heart, ShoppingCart, MessageSquare } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { LinearGradient } from 'expo-linear-gradient';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export function ActionQueueSheet({ visible, onClose, onForceSync }: { visible: boolean, onClose: () => void, onForceSync: () => void }) {
  const theme = useTheme();
  const queuedActions = useAppSelector(state => state.offlineConnection.queuedActions);
  
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, { toValue: 0, duration: 320, useNativeDriver: true, easing: Easing.bezier(0, 0, 0.2, 1) }),
        Animated.timing(overlayOpacity, { toValue: 1, duration: 250, useNativeDriver: true, easing: Easing.out(Easing.ease) })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, { toValue: SCREEN_HEIGHT, duration: 320, useNativeDriver: true, easing: Easing.bezier(0, 0, 0.2, 1) }),
        Animated.timing(overlayOpacity, { toValue: 0, duration: 250, useNativeDriver: true, easing: Easing.in(Easing.ease) })
      ]).start();
    }
  }, [visible, translateY, overlayOpacity]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents={visible ? 'auto' : 'none'}>
      <Animated.View style={[styles.overlay, { opacity: overlayOpacity, backgroundColor: theme.colors.backdrop }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>
      
      <Animated.View style={[styles.sheet, { transform: [{ translateY }], backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
        <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <ThemedText style={[styles.title, { color: theme.colors.text }]}>Queued actions</ThemedText>
              <ThemedText style={[styles.sub, { color: theme.colors.textSecondary }]}>Will fire automatically when you're back online</ThemedText>
            </View>
            <Pressable style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]} onPress={onClose}>
              <Icon icon={X} color={theme.palette.slate} size="sm" />
            </Pressable>
          </View>

          <View style={[styles.counterCard, { shadowColor: theme.palette.midnight }]}>
            <LinearGradient colors={[theme.palette.steel, theme.palette.midnight]} style={StyleSheet.absoluteFill} start={{ x:0, y:0 }} end={{ x:1, y:1 }} />
            <View style={[styles.counterGlow, { backgroundColor: theme.colors.accentGlow }]} />
            <ThemedText style={[styles.counterNum, { color: theme.colors.accent }]}>{queuedActions.length}</ThemedText>
            <View style={{ flex: 1, zIndex: 2 }}>
              <ThemedText style={[styles.counterTitle, { color: theme.colors.textOnDark }]}>Pending sync</ThemedText>
              <ThemedText style={[styles.counterSub, { color: theme.colors.textOverlaySecondary }]}>Held safely on your phone · no data lost</ThemedText>
            </View>
          </View>

          <View style={[styles.queueList, { backgroundColor: theme.colors.surfaceMuted }]}>
            {queuedActions.map((action, i) => {
              let icon = Heart;
              let colors: readonly [string, string] = [theme.palette.bgDonut, theme.palette.darkRed];
              if (action.type === 'cart') { icon = ShoppingCart; colors = [theme.palette.sage, theme.palette.forest]; }
              if (action.type === 'otp') { icon = MessageSquare; colors = [theme.palette.amber, theme.palette.gold]; }
              
              const isPending = action.status === 'pending';
              const isSynced = action.status === 'synced';
              
              return (
                <View key={action.id} style={[styles.queueItem, { backgroundColor: theme.colors.surface }, i === queuedActions.length - 1 && { marginBottom: 0 }]}>
                  <LinearGradient colors={colors} style={styles.itemIconBox} start={{x:0, y:0}} end={{x:1, y:1}}>
                    <Icon icon={icon} color={action.type === 'otp' ? theme.palette.midnight as any : 'white'} size="sm" />
                  </LinearGradient>
                  <View style={{ flex: 1 }}>
                    <ThemedText style={[styles.itemTitle, { color: theme.colors.text }]}>{action.title}</ThemedText>
                    <ThemedText style={[styles.itemMeta, { color: theme.colors.textSecondary }]}>queued {action.timestamp} · {action.timeAgo}</ThemedText>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: theme.colors.warningSurface }, isSynced && { backgroundColor: theme.colors.successSurface }]}>
                    <ThemedText style={[styles.statusBadgeText, { color: theme.palette.gold }, isSynced && { color: theme.palette.pine }]}>
                      {action.status.toUpperCase()}
                    </ThemedText>
                  </View>
                </View>
              );
            })}
          </View>

          <View style={[styles.infoBox, { backgroundColor: theme.colors.surfaceMuted }]}>
            <ThemedText style={[styles.infoText, { color: theme.colors.textSecondary }]}>
              <ThemedText style={{fontWeight: '700', color: theme.colors.text}}>How this works: </ThemedText>
              While you're offline, every tap is recorded. The moment connection returns, all actions fire in order. If any fail, you'll be notified and can retry.
            </ThemedText>
          </View>

          <Pressable style={[styles.primaryCta, { backgroundColor: theme.colors.secondary, shadowColor: theme.palette.midnight }]} onPress={onForceSync}>
            <Icon icon={RefreshCw} color={theme.colors.secondaryOn as any} size="sm" />
            <ThemedText style={[styles.primaryCtaText, { color: theme.colors.secondaryOn }]}>Try syncing now</ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 40,
  },
  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    zIndex: 41,
    maxHeight: '80%',
    shadowOffset: { width: 0, height: -8 }, shadowOpacity: 0.15, shadowRadius: 32, elevation: 20
  },
  handle: {
    width: 36, height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 34,
  },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontFamily: 'Fraunces_500Medium', fontSize: 19, letterSpacing: -0.1
  },
  sub: {
    fontSize: 11, marginTop: 2
  },
  closeBtn: {
    width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center'
  },
  counterCard: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.18, shadowRadius: 14, elevation: 4
  },
  counterGlow: {
    position: 'absolute',
    top: -30, right: -30,
    width: 130, height: 130,
    borderRadius: 65,
  },
  counterNum: {
    fontFamily: 'Fraunces_600SemiBold', fontSize: 38, lineHeight: 40, letterSpacing: -0.8,
    zIndex: 2,
  },
  counterTitle: {
    fontFamily: 'Fraunces_500Medium', fontSize: 15, letterSpacing: -0.1
  },
  counterSub: {
    fontSize: 10.5, marginTop: 2
  },
  queueList: {
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
  },
  queueItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 10, paddingHorizontal: 12,
    borderRadius: 11,
    marginBottom: 4,
  },
  itemIconBox: {
    width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center'
  },
  itemTitle: {
    fontSize: 12.5, fontWeight: '700', lineHeight: 15
  },
  itemMeta: {
    fontSize: 10, marginTop: 2, letterSpacing: 0.2
  },
  statusBadge: {
    paddingVertical: 3, paddingHorizontal: 7, borderRadius: 4,
  },
  statusBadgeText: {
    fontSize: 9, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase'
  },
  infoBox: {
    paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10, marginBottom: 12
  },
  infoText: {
    fontSize: 11.5, lineHeight: 18
  },
  primaryCta: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 14, elevation: 5
  },
  primaryCtaText: {
    fontSize: 14, fontWeight: '700'
  }
});

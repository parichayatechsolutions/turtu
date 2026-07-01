import { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, Pressable, Animated, Platform, UIManager, TextInput, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronDown, Phone, MessageSquare, Star, Info, Lock } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import type { StoreTracking } from '@/features/local-stores/types/tracking-types';
import { CallPartnerModal } from '@/features/local-stores/tracking/components/call-partner-modal';
import { useAppDispatch } from '@/store/hooks';
import { submitStoreRating } from '@/features/local-stores/store/local-store-tracking-slice';
import Reanimated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated';
import { useToast } from '@/components/ui/toast';
import * as Clipboard from 'expo-clipboard';
import { TipSelector } from '@/features/local-stores/checkout/components/TipSelector';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export function StoreTrackingCard({ store, isExpanded, onToggle }: { store: StoreTracking; isExpanded: boolean; onToggle: () => void }) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const [isCallVisible, setIsCallVisible] = useState(false);
  const [selectedRating, setSelectedRating] = useState(store.rating || 0);
  const [commentText, setCommentText] = useState(store.ratingComment || '');
  const [tip, setTip] = useState(0);

  // Animations
  const liveDotAnim = useRef(new Animated.Value(1)).current;
  const chevronRotate = useRef(new Animated.Value(isExpanded ? 1 : 0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(liveDotAnim, { toValue: 0.4, duration: 800, useNativeDriver: true }),
        Animated.timing(liveDotAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    Animated.timing(chevronRotate, {
      toValue: isExpanded ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [isExpanded]);

  const handleToggle = () => {
    onToggle();
  };

  const spin = chevronRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const getLogoStyle = () => {
    switch (store.logoTheme) {
      case 'magnolia': return { backgroundColor: palette.mist };
      case 'glens': return { backgroundColor: palette.frost };
      case 'sapna': return { backgroundColor: palette.slate };
      default: return { backgroundColor: theme.colors.surface };
    }
  };

  const getStatusColor = () => {
    if (store.status === 'delivered') return theme.palette.forest;
    if (store.status === 'rejected') return theme.colors.danger;
    return theme.palette.gold; // preparing, on_way
  };

  return (
    <Reanimated.View layout={Layout.duration(250)} style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }, isExpanded && { ...theme.shadows.sheet }]}>
      <Pressable style={styles.header} onPress={handleToggle}>
        <View style={[styles.logo, getLogoStyle()]}>
          {store.logoImage ? (
            <Image source={store.logoImage} style={styles.logoImg} />
          ) : (
            <ThemedText style={{ fontSize: 19 }}>{store.name.charAt(0)}</ThemedText>
          )}
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(), borderColor: theme.colors.surface }]} />
        </View>
        <View style={styles.info}>
          <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 17, fontWeight: '700', color: theme.colors.text }}>{store.name}</ThemedText>
          <View style={styles.statusRow}>
            {store.status !== 'delivered' && store.status !== 'rejected' && (
              <Animated.View style={[styles.statusDotIndicator, { backgroundColor: getStatusColor() }]} />
            )}
            <ThemedText variant="caption" color="textSecondary" style={{ fontWeight: '500' }}>
              {store.status === 'preparing'
                ? `${store.statusLabel === 'order accepted' ? 'Order accepted' : 'Preparing order'} · ${store.partner?.name || 'Rider'}`
                : store.status === 'on_way'
                  ? `On the way · ${store.partner?.name || 'Rider'}`
                  : store.status === 'arriving'
                    ? `Arriving now · ${store.partner?.name || 'Rider'}`
                    : `Delivered · ${store.partner?.name || 'Rider'}`
              }
            </ThemedText>
          </View>
        </View>
        {store.status !== 'delivered' && store.status !== 'rejected' && (
          <View style={styles.etaBox}>
            <ThemedText style={styles.etaNum}>
              {store.eta} <ThemedText style={{ fontSize: 11, fontWeight: '500', textTransform: 'lowercase' }}>{store.etaLabel}</ThemedText>
            </ThemedText>
            <ThemedText style={styles.etaLabel}>ETA</ThemedText>
          </View>
        )}
        <Animated.View style={{ transform: [{ rotate: spin }], marginLeft: 4 }}>
          <Icon icon={ChevronDown} size={18} color={theme.colors.textSecondary} />
        </Animated.View>
      </Pressable>

      {isExpanded && (
        <Reanimated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          style={styles.body}
        >
          <View style={[styles.timeline, { borderTopColor: theme.colors.border }]}>
            <ThemedText variant="microStrong" color="textSecondary" style={styles.timelineTitle}>
              PROGRESS · ORDER #{store.storeId.charAt(0).toUpperCase()}4XK29P
            </ThemedText>
            {store.timeline.map((step, idx) => {
              const isLast = idx === store.timeline.length - 1;
              const isDone = step.status === 'done';
              const isActive = step.status === 'active';
              return (
                <View key={step.title} style={styles.timelineRow}>
                  {!isLast && <View style={[styles.timelineLine, { backgroundColor: isDone ? theme.palette.forest : '#E1E4EC' }]} />}
                  <View style={[
                    styles.timelineDot,
                    {
                      borderColor: isActive || isDone ? theme.palette.forest : theme.colors.border,
                      backgroundColor: isDone ? theme.palette.forest : theme.colors.surface
                    }
                  ]}>
                    {isActive && <Animated.View style={[styles.activeDotInner, { backgroundColor: theme.palette.forest, opacity: liveDotAnim }]} />}
                    {isDone && <View style={[styles.doneDotInner, { backgroundColor: 'white' }]} />}
                  </View>
                  <View style={styles.timelineTextWrap}>
                    <ThemedText variant="bodySmallStrong" style={{ color: isActive ? theme.palette.forest : isDone ? theme.colors.text : theme.colors.textSecondary }}>
                      {step.title}
                    </ThemedText>
                    {(!!step.time || !!step.subtext) && (
                      <ThemedText style={[styles.timelineTime, { color: theme.colors.textSecondary }]}>
                        {step.time && step.subtext
                          ? `${step.time} · ${step.subtext}`
                          : step.time || step.subtext}
                      </ThemedText>
                    )}
                  </View>
                </View>
              );
            })}
          </View>

          {store.partner && store.status !== 'rejected' && (
            <View style={[styles.partnerCard, { borderColor: theme.colors.border, backgroundColor: theme.colors.background }]}>
              <View style={styles.partnerAvatar}><ThemedText style={{ color: theme.colors.background, fontWeight: '600' }}>{store.partner.avatar}</ThemedText></View>
              <View style={styles.partnerInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginBottom: 2 }}>
                  <ThemedText variant="bodySmallStrong" color="text">{store.partner.name}</ThemedText>
                  <View style={[styles.partnerRating, { backgroundColor: theme.palette.forest }]}>
                    <Icon icon={Star} size={8} color={theme.colors.background} fill={theme.colors.background} />
                    <ThemedText style={{ fontSize: 9, fontWeight: '700', color: theme.colors.background }}>{store.partner.rating}</ThemedText>
                  </View>
                </View>
                <ThemedText variant="caption" color="textSecondary">
                  Vehicle: <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 10, fontWeight: '700', color: theme.colors.text }}>{store.partner.vehicle}</ThemedText>
                </ThemedText>
              </View>
              <View style={styles.partnerActions}>
                <Pressable
                  style={[styles.partnerBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderWidth: 1 }]}
                  onPress={() => toast.show('Chatting with partner...', 'info')}
                >
                  <Icon icon={MessageSquare} size={16} color={theme.colors.text} />
                </Pressable>
                <Pressable
                  style={[styles.partnerBtn, { backgroundColor: theme.palette.forest }]}
                  onPress={() => {
                    setIsCallVisible(true);
                    toast.show('Connecting call securely...', 'info');
                  }}
                >
                  <Icon icon={Phone} size={16} color={theme.colors.background} />
                </Pressable>
              </View>
            </View>
          )}

          {store.otp && (store.status === 'on_way' || store.status === 'arriving' || store.status === 'delivered') && (
            <Pressable
              onPress={async () => {
                await Clipboard.setStringAsync(store.otp || '');
                toast.show('OTP copied to clipboard!', 'success');
              }}
              style={[styles.otpCard, { backgroundColor: '#001D2F' }]}
            >
              <View style={[styles.otpIcon, { backgroundColor: theme.palette.amber }]}>
                <Icon icon={Lock} size={14} color="#001D2F" strokeWidth={2.5} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText color="textOnDark" style={[styles.otpLabel, { opacity: 0.65, fontWeight: '700' }]}>DELIVERY OTP · {store.name.toUpperCase()}</ThemedText>
                <ThemedText color="textOnDark" style={[styles.otpInstruction, { opacity: 0.85, fontSize: 10, marginTop: 2 }]}>Share with partner only at the door</ThemedText>
              </View>
              <ThemedText style={[styles.otpDigits, { color: theme.palette.amber, fontFamily: 'monospace', fontWeight: '800', letterSpacing: 4 }]}>
                {store.otp}
              </ThemedText>
            </Pressable>
          )}

          {store.status === 'delivered' && (
            <View>
              {store.ratingSubmitted ? (
                <View style={[styles.rateCard, { backgroundColor: theme.palette.frost, borderColor: theme.palette.sage }]}>
                  <ThemedText style={styles.rateTitle}>Thank you! Your feedback has been submitted.</ThemedText>
                  <View style={styles.stars}>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Icon
                        key={s}
                        icon={Star}
                        size={26}
                        color={s <= (store.rating || 0) ? theme.palette.amber : theme.colors.border}
                        fill={s <= (store.rating || 0) ? theme.palette.amber : 'transparent'}
                      />
                    ))}
                  </View>
                  {!!store.ratingComment && (
                    <View style={[styles.commentReadBack, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
                      <ThemedText variant="caption" color="textSecondary">Your feedback:</ThemedText>
                      <ThemedText variant="bodySmall" style={{ marginTop: 4 }}>"{store.ratingComment}"</ThemedText>
                    </View>
                  )}
                </View>
              ) : (
                <View style={[styles.rateCard, { backgroundColor: theme.palette.frost, borderColor: theme.palette.sage }]}>
                  <ThemedText style={styles.rateTitle}>How was your <ThemedText style={{ fontStyle: 'italic', color: theme.palette.forest }}>{store.name}</ThemedText> experience?</ThemedText>
                  <View style={styles.stars}>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Pressable key={s} onPress={() => {
                        setSelectedRating(s);
                      }}>
                        <Icon
                          icon={Star}
                          size={26}
                          color={s <= selectedRating ? theme.palette.amber : theme.colors.border}
                          fill={s <= selectedRating ? theme.palette.amber : 'transparent'}
                        />
                      </Pressable>
                    ))}
                  </View>

                  {selectedRating > 0 && (
                    <Animated.View style={styles.feedbackContainer}>
                      <TextInput
                        style={[styles.commentInput, {
                          backgroundColor: theme.colors.surface,
                          borderColor: theme.colors.border,
                          color: theme.colors.text
                        }]}
                        placeholder="Tell us what you liked or what we can improve..."
                        placeholderTextColor={theme.colors.textSecondary}
                        multiline
                        numberOfLines={3}
                        value={commentText}
                        onChangeText={setCommentText}
                      />
                      <Pressable
                        style={[styles.submitBtn, { backgroundColor: theme.palette.forest }]}
                        onPress={() => {
                          dispatch(submitStoreRating({ storeId: store.storeId, rating: selectedRating, comment: commentText }));
                          toast.show('Thank you for your rating!', 'success');
                        }}
                      >
                        <ThemedText variant="smallStrong" style={{ color: theme.colors.background }}>Submit Feedback</ThemedText>
                      </Pressable>
                    </Animated.View>
                  )}
                </View>
              )}
              <View style={{ marginTop: spacing.xs }}>
                <TipSelector
                  selectedTip={tip}
                  onSelectTip={setTip}
                  totalStores={1}
                  containerStyle={{ marginBottom: 0 }}
                  cardStyle={{ marginHorizontal: spacing.md }}
                />
              </View>
            </View>
          )}

        </Reanimated.View>
      )}

      <CallPartnerModal
        visible={isCallVisible}
        partner={store.partner || null}
        storeName={store.name}
        onClose={() => setIsCallVisible(false)}
        onCall={() => setIsCallVisible(false)}
      />
    </Reanimated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.cardLg,
    overflow: 'hidden'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center'
  },
  logoImg: {
    width: '100%',
    height: '100%',
    borderRadius: radii.sm
  },
  statusDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2
  },
  statusDotIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
    alignSelf: 'center'
  },
  info: { flex: 1 },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3
  },
  etaBox: {
    alignItems: 'flex-end'
  },
  etaNum: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 16
  },
  etaLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: palette.slate,
    letterSpacing: 0.5
  },
  body: {
    paddingBottom: spacing.md
  },
  timeline: {
    paddingHorizontal: spacing.lg,
    paddingTop: 4,
    borderTopWidth: 1
  },
  timelineTitle: {
    fontSize: 9,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
    marginTop: spacing.sm
  },
  timelineRow: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingBottom: spacing.md
  },
  timelineLine: {
    position: 'absolute',
    left: 8,
    top: 18,
    bottom: -6,
    width: 2
  },
  timelineDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2
  },
  activeDotInner: { width: 6, height: 6, borderRadius: 3 },
  doneDotInner: { width: 5, height: 5, borderRadius: 2.5 },
  timelineTextWrap: {
    flex: 1,
    paddingTop: 0
  },
  timelineTime: {
    fontFamily: 'monospace',
    fontSize: 9.5,
    color: palette.slate,
    marginTop: 1,
    fontWeight: '600'
  },
  partnerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    marginHorizontal: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    marginTop: 4
  },
  partnerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: palette.slate,
    alignItems: 'center',
    justifyContent: 'center'
  },
  partnerInfo: {
    flex: 1
  },
  partnerRating: {
    marginLeft: 8,
    paddingHorizontal: 9,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3
  },
  partnerActions: {
    flexDirection: 'row',
    gap: 6
  },
  partnerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  otpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: spacing.md,
    borderRadius: radii.md,
    gap: 10,
    marginTop: spacing.sm
  },
  otpIcon: {
    width: 28,
    height: 28,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center'
  },
  otpLabel: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8
  },
  otpInstruction: {
    fontSize: 10,
    lineHeight: 12,
    marginTop: 1
  },
  otpDigits: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '800',
    color: palette.amber,
    letterSpacing: 4
  },
  rateCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1
  },
  rateTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: spacing.sm
  },
  stars: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: spacing.md
  },
  tipBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.sm,
    borderWidth: 1
  },
  commentInput: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.sm,
    fontSize: 13,
    minHeight: 60,
    textAlignVertical: 'top',
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  submitBtn: {
    alignSelf: 'stretch',
    height: 40,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentReadBack: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.sm,
    marginTop: spacing.xs,
  },
  feedbackContainer: {
    alignSelf: 'stretch',
    marginTop: spacing.xs,
  },
});

import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Platform, UIManager, LayoutAnimation, Share, useWindowDimensions, BackHandler } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, Share2, HelpCircle, Maximize2, Minimize2, ArrowLeft } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { updateStoreProgress, initializeTrackingFromCart } from '@/features/local-stores/store/local-store-tracking-slice';
import { StoreTrackingCard } from '@/features/local-stores/tracking/components/store-tracking-card';
import { LiveTrackingMap } from '@/features/local-stores/tracking/components/live-tracking-map';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useToast } from '@/components/ui/toast';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export function MultiStoreTrackingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const trackingData = useAppSelector(state => state.localStoreTracking);
  const cartStoreGroups = useAppSelector(state => state.localStoreCart.storeGroups);
  const toast = useToast();
  const [expandedStoreId, setExpandedStoreId] = useState<string | null>(null);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const { height } = useWindowDimensions();
  const hasAutoExpanded = useRef(false);

  // Dynamic mount initialization
  useEffect(() => {
    if (trackingData.stores.length === 0 && cartStoreGroups.length > 0) {
      dispatch(initializeTrackingFromCart({ storeGroups: cartStoreGroups }));
    }
  }, []);

  // Intercept hardware back button on Android
  useEffect(() => {
    const onBackPress = () => {
      router.dismissAll();
      return true; // prevent default back action
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => backHandler.remove();
  }, [router]);

  // Auto-expand the first store when trackingData.stores gets populated initially
  useEffect(() => {
    if (!hasAutoExpanded.current && trackingData.stores.length > 0) {
      setExpandedStoreId(trackingData.stores[0].storeId);
      hasAutoExpanded.current = true;
    }
  }, [trackingData.stores]);

  const scrollViewRef = useRef<ScrollView>(null);
  const [isPanningMap, setIsPanningMap] = useState(false);
  const mapHeight = useSharedValue(180);

  // Gesture values
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  const pinch = Gesture.Pinch()
    .enabled(isMapExpanded)
    .onBegin(() => {
      runOnJS(setIsPanningMap)(true);
    })
    .onUpdate((e) => {
      let nextScale = savedScale.value * e.scale;
      if (nextScale < 1) nextScale = 1;
      if (nextScale > 4) nextScale = 4;
      scale.value = nextScale;

      // Adjust translation bounds dynamically to keep map in view
      const maxTx = (358 * (nextScale - 1)) / 2;
      const maxTy = (180 * (nextScale - 1)) / 2;
      if (translateX.value < -maxTx) translateX.value = -maxTx;
      if (translateX.value > maxTx) translateX.value = maxTx;
      if (translateY.value < -maxTy) translateY.value = -maxTy;
      if (translateY.value > maxTy) translateY.value = maxTy;
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    })
    .onFinalize(() => {
      runOnJS(setIsPanningMap)(false);
    });

  const pan = Gesture.Pan()
    .enabled(isMapExpanded)
    .onBegin(() => {
      runOnJS(setIsPanningMap)(true);
    })
    .onUpdate((e) => {
      const maxTx = (358 * (scale.value - 1)) / 2;
      const maxTy = (180 * (scale.value - 1)) / 2;

      let nextX = savedTranslateX.value + e.translationX;
      let nextY = savedTranslateY.value + e.translationY;

      if (nextX < -maxTx) nextX = -maxTx;
      if (nextX > maxTx) nextX = maxTx;
      if (nextY < -maxTy) nextY = -maxTy;
      if (nextY > maxTy) nextY = maxTy;

      translateX.value = nextX;
      translateY.value = nextY;
    })
    .onEnd(() => {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
    })
    .onFinalize(() => {
      runOnJS(setIsPanningMap)(false);
    });

  const composedGesture = Gesture.Simultaneous(pinch, pan);

  const toggleExpandMap = () => {
    const nextState = !isMapExpanded;
    setIsMapExpanded(nextState);
    mapHeight.value = withTiming(nextState ? height * 0.5 : 180, { duration: 400, easing: Easing.out(Easing.exp) });

    if (nextState) {
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      scale.value = withTiming(1, { duration: 400 });
      savedScale.value = 1;
      translateX.value = withTiming(0, { duration: 400 });
      savedTranslateX.value = 0;
      translateY.value = withTiming(0, { duration: 400 });
      savedTranslateY.value = 0;
    }
  };

  const handleScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    if (Math.abs(y) > 15 && isMapExpanded) {
      setIsMapExpanded(false);
      mapHeight.value = withTiming(180, { duration: 300 });
      scale.value = withTiming(1, { duration: 300 });
      savedScale.value = 1;
      translateX.value = withTiming(0, { duration: 300 });
      savedTranslateX.value = 0;
      translateY.value = withTiming(0, { duration: 300 });
      savedTranslateY.value = 0;
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Track my LocalBites order live at: localbites.app/track/${trackingData.masterOrderId}`,
      });
      toast.show('Live tracking link shared!', 'success');
    } catch (error) {
      console.error(error);
    }
  };

  const mapAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: mapHeight.value,
    };
  });

  const toggleExpand = (storeId: string) => {
    setExpandedStoreId(prev => prev === storeId ? null : storeId);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
        {/* Top Nav */}
        <View style={[styles.topNav, { paddingTop: Platform.OS === 'android' ? insets.top + spacing.sm : insets.top, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
          <View style={styles.topNavRow}>
            <Pressable style={[styles.iconBtn, { borderColor: '#E1E4EC', backgroundColor: '#F5F5F5' }]} onPress={() => router.dismissAll()}>
              <Icon icon={ArrowLeft} size={20} color={theme.colors.text} />
            </Pressable>
            <View style={styles.topNavText}>
              <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 22, fontWeight: '500' }}>Track Orders</ThemedText>
              <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, fontFamily: 'monospace', fontWeight: '600', marginTop: 2 }}>
                Master <ThemedText style={{ fontWeight: '700', color: theme.colors.text }}>#{trackingData.masterOrderId}</ThemedText>
              </ThemedText>
            </View>
            <Pressable
              style={[styles.iconBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
              onPress={() => toast.show('Help screen is being built separately!', 'info')}
            >
              <Icon icon={HelpCircle} size={18} color={theme.colors.text} />
            </Pressable>
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          style={styles.bodyScroll}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          scrollEnabled={!isPanningMap}
        >

          {/* Master Summary */}
          <View style={[styles.masterSummary, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
            <View style={styles.msCounter}>
              <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 26, fontWeight: '600' }}>
                <ThemedText style={{ color: theme.palette.forest, fontStyle: 'italic', fontSize: 26 }}>{trackingData.liveCount}</ThemedText>
              </ThemedText>
              <View style={{ marginLeft: 8 }}>
                <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.text }}>{trackingData.liveCountTitle}</ThemedText>
                <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary }}>{trackingData.liveCountSub}</ThemedText>
              </View>
            </View>
            <Pressable style={[styles.shareBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.background }]} onPress={handleShare}>
              <Icon icon={Share2} size={13} color={theme.colors.text} />
              <ThemedText style={{ fontSize: 11, fontWeight: '700', marginLeft: 6 }}>Share</ThemedText>
            </Pressable>
          </View>

          {/* Map Card */}
          <View style={styles.mapCard}>
            <Animated.View style={[styles.mapSvgWrap, mapAnimatedStyle]}>
              {isMapExpanded ? (
                <GestureDetector gesture={composedGesture}>
                  <Animated.View style={StyleSheet.absoluteFill}>
                    <LiveTrackingMap
                      isExpanded={isMapExpanded}
                      onExpandToggle={toggleExpandMap}
                      liveCount={trackingData.liveCount}
                      onProgressUpdate={(storeId, progress) => {
                        dispatch(updateStoreProgress({ storeId, progress }));
                      }}
                      scale={scale}
                      translateX={translateX}
                      translateY={translateY}
                    />
                  </Animated.View>
                </GestureDetector>
              ) : (
                <Pressable style={StyleSheet.absoluteFill} onPress={toggleExpandMap}>
                  <LiveTrackingMap
                    isExpanded={isMapExpanded}
                    onExpandToggle={toggleExpandMap}
                    liveCount={trackingData.liveCount}
                    onProgressUpdate={(storeId, progress) => {
                      dispatch(updateStoreProgress({ storeId, progress }));
                    }}
                    scale={scale}
                    translateX={translateX}
                    translateY={translateY}
                  />
                </Pressable>
              )}

              <View style={[styles.mapOverlay, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
                <View style={styles.mapPinLegend}>
                  <View style={[styles.mapPinLegendDot, { backgroundColor: theme.colors.text }]} />
                  <ThemedText style={{ fontSize: 11, fontWeight: '700' }}>Home</ThemedText>
                </View>
                <View style={styles.mapPinLegend}>
                  <View style={[styles.mapPinLegendDot, { backgroundColor: theme.colors.danger }]} />
                  <ThemedText style={{ fontSize: 11, fontWeight: '700' }}>{trackingData.liveCount} partners</ThemedText>
                </View>
                <Pressable
                  style={[styles.mapZoomBtn, { backgroundColor: theme.colors.text }]}
                  onPress={toggleExpandMap}
                >
                  <Icon icon={isMapExpanded ? Minimize2 : Maximize2} size={14} color={theme.palette.amber} />
                </Pressable>
              </View>
            </Animated.View>
          </View>

          {/* Store Tracking Cards */}
          {trackingData.stores.map((store) => (
            <StoreTrackingCard
              key={store.storeId}
              store={store}
              isExpanded={expandedStoreId === store.storeId}
              onToggle={() => toggleExpand(store.storeId)}
            />
          ))}

        </ScrollView>

        {/* Sticky bottom */}
        <View style={[styles.stickyBottom, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
          <Pressable style={[styles.ghostBtn, { borderColor: theme.colors.border }]} onPress={handleShare}>
            <Icon icon={Share2} size={14} color={theme.colors.text} />
            <ThemedText style={styles.ghostBtnText}>Share live link</ThemedText>
          </Pressable>
          <Pressable
            style={[styles.ghostBtn, { borderColor: theme.colors.border }]}
            onPress={() => toast.show('Help screen is being built separately!', 'info')}
          >
            <Icon icon={HelpCircle} size={14} color={theme.colors.text} />
            <ThemedText style={styles.ghostBtnText}>Get help</ThemedText>
          </Pressable>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topNav: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md, zIndex: 5 },
  topNavRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconBtn: { width: 38, height: 38, borderRadius: radii.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  topNavText: { flex: 1 },
  bodyScroll: { flex: 1 },
  masterSummary: { margin: spacing.lg, marginBottom: spacing.md, borderRadius: radii.cardLg, padding: spacing.md, flexDirection: 'row', alignItems: 'center' },
  msCounter: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  shareBtn: { borderWidth: 1, borderRadius: radii.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, flexDirection: 'row', alignItems: 'center' },
  mapCard: { marginHorizontal: spacing.lg, marginBottom: spacing.md, borderRadius: radii.cardLg, overflow: 'hidden' },
  mapSvgWrap: { width: '100%', position: 'relative', overflow: 'hidden' },
  staticMapBackground: { flex: 1, position: 'relative' },
  mapOverlay: { position: 'absolute', bottom: spacing.md, left: spacing.md, right: spacing.md, borderRadius: radii.md, padding: spacing.sm, alignItems: 'center', flexDirection: 'row', gap: 10 },
  mapPinLegend: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  mapPinLegendDot: { width: 8, height: 8, borderRadius: 4 },
  mapZoomBtn: { width: 28, height: 28, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center' },
  stickyBottom: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: spacing.lg, paddingBottom: 24, paddingTop: spacing.md, borderTopWidth: 1, flexDirection: 'row', gap: spacing.md },
  ghostBtn: { flex: 1, height: 50, borderWidth: 1.5, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  ghostBtnText: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
});

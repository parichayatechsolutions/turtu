import { StyleSheet, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { pickAndDropSize, radii, spacing, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Icon, ArrowLeft, ArrowRight } from '@/icons';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectParcelSize, selectIsFragile, selectParcelsCount, selectParcelDescription } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { selectSelectedTier } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { selectDrops, selectPickup } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectPromoApplied, selectPayerMode, selectPickMode, selectSelectedDay, selectSelectedSlot, selectSurgeApplied } from '@/features/PickAndDrop/PriceQuote/store/selectors';
import { setSurgeApplied } from '@/features/PickAndDrop/PriceQuote/store/PriceQuoteSlice';
import { useCreatePickAndDropBookingMutation } from '@/features/PickAndDrop/services/pickAndDropApi';

import { RouteSummaryCard } from '@/features/PickAndDrop/PriceQuote/components/RouteSummaryCard';
import { PickupTimeCard } from '@/features/PickAndDrop/PriceQuote/components/PickupTimeCard';
import { WhoPaysCard } from '@/features/PickAndDrop/PriceQuote/components/WhoPaysCard';
import { PromoCard } from '@/features/PickAndDrop/PriceQuote/components/PromoCard';
import { PriceBreakdownCard } from '@/features/PickAndDrop/PriceQuote/components/PriceBreakdownCard';
import { PriceChangedDialog } from '@/features/PickAndDrop/PriceQuote/components/PriceChangedDialog';
import { useState } from 'react';

const SIZES_BASE: Record<string, number> = {
  small: 40,
  medium: 60,
  large: 100,
  xl: 180,
};

const TIER_FEES: Record<string, number> = {
  free: 0,
  '2k': 15,
  '5k': 30,
  '10k': 60,
  high: 100,
};

export function PriceQuoteScreen() {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  
  const [showPriceChanged, setShowPriceChanged] = useState(false);

  const progressAnim = useRef(new Animated.Value(0)).current;
  const [createBooking, { isLoading }] = useCreatePickAndDropBookingMutation();

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, []);

  const size = useAppSelector(selectParcelSize);
  const isFragile = useAppSelector(selectIsFragile);
  const parcelsCount = useAppSelector(selectParcelsCount);
  const selectedTier = useAppSelector(selectSelectedTier);
  const drops = useAppSelector(selectDrops);
  const pickup = useAppSelector(selectPickup);
  const promoApplied = useAppSelector(selectPromoApplied);
  const payerMode = useAppSelector(selectPayerMode);
  const pickMode = useAppSelector(selectPickMode);
  const parcelDescription = useAppSelector(selectParcelDescription);
  const selectedDay = useAppSelector(selectSelectedDay);
  const selectedSlot = useAppSelector(selectSelectedSlot);
  const surgeApplied = useAppSelector(selectSurgeApplied);

  const basePrice = SIZES_BASE[size] || 60;
  const additionalParcelCharge = parcelsCount > 1 ? (parcelsCount - 1) * Math.round(basePrice * 0.5) : 0;
  const extraStopsCount = Math.max(0, drops.length - 1);
  const extraStopsCharge = extraStopsCount * 15;
  const fragileCharge = isFragile ? 20 : 0;
  const coverFee = selectedTier ? TIER_FEES[selectedTier] || 0 : 0;
  const discount = promoApplied ? 40 : 0;
  const surgeCharge = surgeApplied ? 30 : 0;

  const subtotal = basePrice + additionalParcelCharge + extraStopsCharge + fragileCharge + coverFee - discount + surgeCharge;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  const handleBack = () => {
    router.back();
  };

  const handleConfirm = async () => {
    if (drops.length === 3 && parcelsCount === 2 && !surgeApplied) {
      setShowPriceChanged(true);
      return;
    }

    try {
      const response = await createBooking({
        pickup,
        drops,
        parcelSize: size,
        isFragile,
        parcelDescription,
        parcelsCount,
        selectedTier,
        pickMode,
        payerMode,
        selectedDay,
        selectedSlot,
        totalPrice: total,
      }).unwrap();
      toast.show(`Booking Confirmed! ID: ${response.bookingId}`, 'success');
      
      // Navigate to the 5th screen
      router.push({
        pathname: '/(app)/pick-and-drop/booking-confirmed',
        params: { bookingId: response.bookingId, total: total.toString() }
      });
    } catch (error) {
      toast.show('Failed to book. Try again.', 'error');
    }
  };

  const surgePrice = total + 35; // 30 + 18% GST

  return (
    <Screen padding="none" edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.topNav, { paddingTop: spacing.md, backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <View style={styles.topNavRow}>
          <TouchableOpacity 
            style={[styles.backBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]} 
            onPress={handleBack}
          >
            <Icon icon={ArrowLeft} size={20} color="text" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.topNavText}>
            <ThemedText variant="h2" style={{ color: theme.colors.text }}>Send a Parcel</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXxs }}>
              Step <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>4</ThemedText> of 4 · Price Quote
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border, overflow: 'hidden' }]}>
            <Animated.View style={{
              backgroundColor: theme.colors.secondary,
              height: '100%',
              width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
            }} />
          </View>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
        <RouteSummaryCard />
        <PickupTimeCard />
        <WhoPaysCard />
        <PromoCard />
        <PriceBreakdownCard />
      </ScrollView>

      <View style={[styles.actionBar, shadows.sheet, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom + spacing.sm, spacing.xl) }]}>
        <View style={styles.actionInfo}>
          <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Total
          </ThemedText>
          <ThemedText variant="h1" style={{ color: theme.colors.text, fontSize: 22, lineHeight: 24, marginTop: 1 }}>
            ₹{total}
          </ThemedText>
          <ThemedText variant="labelStrong" style={{ color: theme.colors.primary, fontSize: 10, marginTop: 2 }}>
            {payerMode === 'sender' ? 'Sender' : 'Receiver'} · {pickMode === 'instant' ? 'UPI' : 'Card'}
          </ThemedText>
        </View>

        <TouchableOpacity 
          style={[styles.primaryBtn, { backgroundColor: isLoading ? theme.colors.surfaceMuted : theme.colors.text }, shadows.lg]}
          onPress={() => handleConfirm()}
          activeOpacity={0.8}
          disabled={isLoading}
        >
          <ThemedText 
            variant="bodyStrong" 
            style={{ color: isLoading ? theme.colors.textSecondary : theme.colors.surface, textTransform: 'uppercase', letterSpacing: 0.6 }}
          >
            {isLoading ? 'Booking...' : 'Confirm & Book'}
          </ThemedText>
          {!isLoading && <Icon icon={ArrowRight} size={16} color="surface" strokeWidth={2.5} />}
        </TouchableOpacity>
      </View>

      <PriceChangedDialog
        visible={showPriceChanged}
        oldPrice={total}
        newPrice={surgePrice}
        onCancel={() => setShowPriceChanged(false)}
        onConfirm={() => {
          setShowPriceChanged(false);
          dispatch(setSurgeApplied(true));
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topNav: {
    paddingHorizontal: spacing.md,
    borderBottomWidth: pickAndDropSize.borderWidthThin,
    zIndex: 5,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  backBtn: {
    width: pickAndDropSize.iconXxl,
    height: pickAndDropSize.iconXxl,
    borderRadius: radii.card,
    borderWidth: pickAndDropSize.borderWidthThin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavText: {
    flex: 1,
  },
  stepProgress: {
    flexDirection: 'row',
    height: pickAndDropSize.dividerHeight,
    marginHorizontal: -spacing.md,
  },
  stepBar: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: spacing.md,
    paddingBottom: pickAndDropSize.safeBottomPadding + spacing.xl,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: pickAndDropSize.borderWidthThin,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionInfo: {
    flexShrink: 0,
  },
  primaryBtn: {
    flex: 1,
    height: spacing['13'],
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});

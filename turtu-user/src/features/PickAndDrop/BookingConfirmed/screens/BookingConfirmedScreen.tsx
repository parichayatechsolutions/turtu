import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Polyline, Path, Circle, Rect, Line, Polygon } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  XCircle,
  MapPin,
  Shield,
  Copy,
  Share2,
  HelpCircle,
  Clock,
  ArrowRight,
  MessageSquare,
  Mail,
} from 'lucide-react-native';

import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize, hairline } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import {
  useCheckmarkAnimation,
  useFadeUpAnimation,
  usePulseRingAnimation,
} from '@/theme/animations';
import { Confetti } from '@/features/PickAndDrop/BookingConfirmed/components/Confetti';
import { CancelBanner } from '@/features/PickAndDrop/BookingConfirmed/components/CancelBanner';
import { EtaCard } from '@/features/PickAndDrop/BookingConfirmed/components/EtaCard';
import { OtpCard } from '@/features/PickAndDrop/BookingConfirmed/components/OtpCard';
import { BookingDetailsCard } from '@/features/PickAndDrop/BookingConfirmed/components/BookingDetailsCard';
import { ReceiverPaysBanner } from '@/features/PickAndDrop/BookingConfirmed/components/ReceiverPaysBanner';
import { ShareTrackingCard } from '@/features/PickAndDrop/BookingConfirmed/components/ShareTrackingCard';
import { ProgressCard, OrderStatus } from '@/features/PickAndDrop/BookingConfirmed/components/ProgressCard';
import { HelpCard } from '@/features/PickAndDrop/BookingConfirmed/components/HelpCard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppSelector } from '@/store/hooks';
import { OrderRepo } from '@/services/OrderRepo';
import { selectPickup, selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectParcelSize, selectIsFragile, selectParcelsCount } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { selectSelectedTier } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { selectPickMode, selectPayerMode, selectDistanceKm, selectSelectedDay, selectSelectedSlot } from '@/features/PickAndDrop/PriceQuote/store/selectors';

// Animated SVG components
const AnimatedPolyline = Animated.createAnimatedComponent(Polyline);

export function BookingConfirmedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [scenario, setScenario] = useState<'instant' | 'scheduled'>('instant');
  const [status, setStatus] = useState<OrderStatus>('confirmed');
  const addedToRepo = useRef(false);

  const { bookingId = 'LBP47K2N9', total = '148' } = useLocalSearchParams<{ bookingId: string, total: string }>();

  const pickup = useAppSelector(selectPickup);
  const drops = useAppSelector(selectDrops);
  const size = useAppSelector(selectParcelSize);
  const isFragile = useAppSelector(selectIsFragile);
  const parcelsCount = useAppSelector(selectParcelsCount);
  const selectedTier = useAppSelector(selectSelectedTier);
  const payerMode = useAppSelector(selectPayerMode);
  const distanceKm = useAppSelector(selectDistanceKm);
  const pickMode = useAppSelector(selectPickMode);
  const selectedDay = useAppSelector(selectSelectedDay);
  const selectedSlot = useAppSelector(selectSelectedSlot);

  useEffect(() => {
    if (pickMode === 'schedule') return;

    const statuses: OrderStatus[] = ['confirmed', 'finding', 'assigned', 'picked_up', 'in_transit', 'delivered'];

    const interval = setInterval(() => {
      setStatus(prevStatus => {
        if (prevStatus === 'cancelled') return 'cancelled';
        const currentIdx = statuses.indexOf(prevStatus);
        if (currentIdx >= 0 && currentIdx < statuses.length - 1) {
          return statuses[currentIdx + 1];
        }
        return prevStatus;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [pickMode]);

  // Register order in shared OrderRepo once on mount
  useEffect(() => {
    if (addedToRepo.current) return;
    addedToRepo.current = true;

    const pickupName = getShortName(pickup?.placeRaw);
    const dropName = drops.length > 1 ? `${drops.length} Stops` : getShortName(drops[0]?.placeRaw);

    OrderRepo.add({
      id: bookingId,
      orderId: `#${bookingId}`,
      vertical: 'parcel',
      status: 'live',
      merchantName: `${pickupName} → ${dropName}`,
      items: [
        { name: `${parcelsCount} Parcel${parcelsCount > 1 ? 's' : ''}`, quantity: 1, emoji: '📦' },
      ],
      totalAmount: parseInt(total, 10),
      currency: 'INR',
      orderDate: new Date().toISOString(),
      rated: false,
      searchableText: `parcel ${pickupName} ${dropName} ${bookingId}`.toLowerCase(),
    });
  }, []);

  // Helper to extract a short location name from the full address
  const getShortName = (address: string | undefined) => {
    if (!address) return 'Unknown';
    const parts = address.split(',');
    return parts[0].trim();
  };

  const pickupName = getShortName(pickup?.placeRaw);
  const dropName = drops.length > 1 ? `${drops.length} Stops` : getShortName(drops[0]?.placeRaw);
  const receiverName = drops[0]?.name || 'Priya';

  // Animations
  const {
    start: startCheckmark,
    circleStyle,
    ringStyle,
    ring2Style,
    ring3Style,
    strokeDashoffset,
  } = useCheckmarkAnimation();

  const { start: startTitle, animatedStyle: titleStyle } = useFadeUpAnimation(500);
  const { start: startSub, animatedStyle: subStyle } = useFadeUpAnimation(700);

  const { start: startEtaRing, animatedStyle: etaRingStyle } = usePulseRingAnimation(2000);
  const { start: startProgressRing, animatedStyle: progressRingStyle } = usePulseRingAnimation(2000);

  useEffect(() => {
    startCheckmark();
    startTitle();
    startSub();
    startEtaRing();
    startProgressRing();
  }, []);

  const animatedPolylineProps = useAnimatedProps(() => ({
    strokeDashoffset: strokeDashoffset.value,
  }));

  const heroColors = status === 'cancelled'
    ? [palette.midnight, palette.midnight, palette.midnight] as const
    : [palette.forest, palette.pine, palette.midnight] as const;

  return (
    <View style={styles.container}>
      {/* HERO SECTION */}
      <LinearGradient 
        colors={heroColors}
        locations={[0, 0.65, 1]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={styles.hero}
      >
        {status !== 'cancelled' && <Confetti key={status} />}

        <View style={styles.checkWrap}>
          <Animated.View style={[styles.checkRing, ringStyle, status === 'cancelled' && { borderColor: palette.whiteOverlayMedium }]} />
          <Animated.View style={[styles.checkRing, ring2Style, status === 'cancelled' && { borderColor: palette.whiteOverlayMedium }]} />
          <Animated.View style={[styles.checkRing, ring3Style, status === 'cancelled' && { borderColor: palette.whiteOverlayLight }]} />
          <Animated.View style={[styles.checkCircle, circleStyle, status === 'cancelled' && { backgroundColor: palette.white }]}>
            {status === 'cancelled' ? (
               <XCircle color={palette.danger} size={36} strokeWidth={2.5} />
            ) : (
              <Svg width={46} height={46} viewBox="0 0 50 50">
                <AnimatedPolyline
                  points="14,25 22,33 38,17"
                  fill="none"
                  stroke={palette.midnight}
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={50}
                  animatedProps={animatedPolylineProps}
                />
              </Svg>
            )}
          </Animated.View>
        </View>

        <Animated.Text 
          style={[styles.heroTitle, titleStyle, status === 'cancelled' && { color: palette.danger }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {status === 'confirmed' && 'Booking confirmed!'}
          {status === 'finding' && 'Looking for a partner...'}
          {status === 'assigned' && 'Partner assigned!'}
          {status === 'picked_up' && 'Order picked up!'}
          {status === 'in_transit' && 'In transit!'}
          {status === 'delivered' && 'Delivered successfully!'}
          {status === 'cancelled' && 'Order Cancelled'}
        </Animated.Text>
        <Animated.View style={[styles.heroSubWrap, subStyle]}>
          <Text style={styles.heroSub}>
            {status === 'confirmed' && (pickMode === 'schedule' ? 'Slot booked' : 'Partner is being assigned')}
            {status === 'finding' && 'High demand in your area'}
            {status === 'assigned' && 'Your partner is on the way to pickup'}
            {status === 'picked_up' && 'Partner has collected the package'}
            {status === 'in_transit' && 'Heading towards the destination'}
            {status === 'delivered' && 'Package has reached the destination'}
            {status === 'cancelled' && 'Your order was successfully cancelled'}
            {status !== 'cancelled' && ' · Booking '}
            {status !== 'cancelled' && <Text style={styles.heroSubStrong}>#{bookingId}</Text>}
          </Text>
        </Animated.View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* BODY */}
        <View style={styles.body}>
          {/* Cancel Free Window */}
          {(status === 'confirmed' || status === 'finding') && pickMode !== 'schedule' && <CancelBanner onCancel={() => setStatus('cancelled')} />}

          {/* Cancellation Info Card */}
          {status === 'cancelled' && (
            <View style={styles.cancellationCard}>
              <View style={styles.cancellationHeader}>
                <XCircle color={palette.danger} size={18} />
                <Text style={styles.cancellationTitle}>Booking Cancelled by Sender</Text>
              </View>
              <Text style={styles.cancellationText}>
                We've successfully cancelled the booking. Any payments made will be automatically refunded to the original payment method within 3-5 business days.
              </Text>
            </View>
          )}

          {/* Receiver Pays Banner */}
          {payerMode === 'receiver' && status !== 'cancelled' && status !== 'delivered' && (
            <ReceiverPaysBanner />
          )}

          {/* ETA Card */}
          {status !== 'cancelled' && (
            <EtaCard 
              etaRingStyle={etaRingStyle} 
              pickupName={pickupName} 
              status={status} 
              dropName={dropName} 
              pickMode={pickMode}
              selectedDay={selectedDay}
              selectedSlot={selectedSlot}
            />
          )}

          {/* OTP Card */}
          {(status === 'assigned' || status === 'picked_up' || status === 'in_transit') && (
            <OtpCard drops={drops} />
          )}

          {/* Booking Details */}
          {status !== 'cancelled' && (
            <BookingDetailsCard
              bookingId={bookingId}
              size={size}
              isFragile={isFragile}
              parcelsCount={parcelsCount}
              selectedTier={selectedTier ?? ''}
              pickupName={pickupName}
              dropName={dropName}
              distanceKm={distanceKm}
              totalPrice={total}
              payerMode={payerMode}
            />
          )}

          {/* Share tracking */}
          {status !== 'cancelled' && <ShareTrackingCard receiverName={drops[0]?.name || 'Priya'} />}

          {/* What happens next */}
          {status !== 'cancelled' && <ProgressCard progressRingStyle={progressRingStyle} status={status} />}

          {/* Help */}
          <HelpCard />
        </View>
      </ScrollView>

      {/* Action Bar */}
      <View style={[styles.actionBar, { paddingBottom: Math.max(insets.bottom + spacing[3], spacing[6]) }]}>
        {status === 'cancelled' ? (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/')}>
            <Text style={styles.primaryBtnText}>BACK TO HOME</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/')}>
              <Text style={styles.secondaryBtnText}>DONE</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.primaryBtn, pickMode === 'schedule' && { opacity: 0.5, backgroundColor: palette.slate }]} 
              disabled={pickMode === 'schedule'}
              onPress={() => router.push('/pick-and-drop/parcel-tracking' as any)}
            >
              <Text style={styles.primaryBtnText}>TRACK PARCEL</Text>
              <ArrowRight color="white" size={16} strokeWidth={2.5} />
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  scrollContent: {
    flexGrow: 1,
  },
  hero: {
    height: pickAndDropSize.bookingConfirmedHeroHeight,
    width: '100%',
    paddingTop: pickAndDropSize.bookingConfirmedHeroPaddingTop,
    paddingHorizontal: spacing[6],
    paddingBottom: pickAndDropSize.bookingConfirmedHeroPaddingBottom,
    alignItems: 'center',
    position: 'relative',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    zIndex: 10,
  },
  checkWrap: {
    position: 'relative',
    marginBottom: spacing['10'], // increased to push text down and make room for ring animation
    zIndex: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  checkCircle: {
    width: pickAndDropSize.bookingConfirmedCheckCircleSize,
    height: pickAndDropSize.bookingConfirmedCheckCircleSize,
    backgroundColor: palette.amber,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    ...shadows.amber,
  },
  checkRing: {
    width: pickAndDropSize.bookingConfirmedCheckRingSize,
    height: pickAndDropSize.bookingConfirmedCheckRingSize,
    borderWidth: hairline,
    borderColor: palette.amberAlpha50,
    borderRadius: radii.pill,
    position: 'absolute',
  },
  heroTitle: {
    ...typography.heroTitle,
    color: palette.white,
    textAlign: 'center',
    marginBottom: pickAndDropSize.gapSm,
    zIndex: 5,
  },
  heroSubWrap: {
    zIndex: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  heroSub: {
    ...typography.body,
    color: palette.whiteOverlay85,
    textAlign: 'center',
  },
  heroSubStrong: {
    ...typography.bodyStrong,
    color: palette.white,
  },
  body: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[3],
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: palette.white,
    paddingHorizontal: spacing[4],
    paddingTop: spacing[3],
    borderTopWidth: pickAndDropSize.borderWidthThin,
    borderTopColor: palette.mist,
    flexDirection: 'row',
    gap: spacing.sm,
    ...shadows.sheet,
  },
  secondaryBtn: {
    flex: 1,
    height: pickAndDropSize.buttonHeightLg,
    backgroundColor: palette.white,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.mist,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    ...typography.bodyStrong,
    color: palette.midnight,
  },
  primaryBtn: {
    flex: 1.4,
    height: pickAndDropSize.buttonHeightLg,
    backgroundColor: palette.midnight,
    borderRadius: radii.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.dark,
  },
  primaryBtnText: {
    ...typography.labelStrong,
    color: palette.white,
    letterSpacing: 0.6,
  },
  cancellationCard: {
    backgroundColor: palette.dangerSurface,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    marginBottom: spacing[3],
    borderWidth: hairline,
    borderColor: palette.dangerBorder,
  },
  cancellationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cancellationTitle: {
    ...typography.smallStrong,
    color: palette.danger,
  },
  cancellationText: {
    ...typography.small,
    color: palette.darkRed,
    opacity: 0.9,
  },
});

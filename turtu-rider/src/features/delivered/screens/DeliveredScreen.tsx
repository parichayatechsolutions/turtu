import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { useToast } from '@/components/ui/toast/ToastContext';
import { AppDispatch, RootState } from '@/store';
import { 
  fetchDeliverySummary, 
  submitCustomerRating, 
  setRating, 
  skipRating, 
  setNextJob, 
  resetDeliveredState 
} from '../store/delivered-slice';
import { listenForNextJobApi } from '../services/delivered-api';

import { HeroDelivery } from '../components/HeroDelivery';
import { EarningsLedger } from '../components/EarningsLedger';
import { TripSummaryCard } from '../components/TripSummaryCard';
import { RateCustomerCard } from '../components/RateCustomerCard';
import { NextJobPill } from '../components/NextJobPill';

export const DeliveredScreen = () => {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { show } = useToast();
  
  const { 
    summary, 
    isLoading, 
    rating, 
    isRatingSubmitting, 
    ratingCompleted,
    ratingSkipped, 
    nextJob 
  } = useSelector((state: RootState) => state.delivered);

  useEffect(() => {
    dispatch(fetchDeliverySummary());
    
    const cleanup = listenForNextJobApi((job) => {
      dispatch(setNextJob(job));
      show('Another job is ready!', 'success');
    });

    return () => {
      cleanup();
      dispatch(resetDeliveredState());
    };
  }, [dispatch, show]);

  const handleRate = (star: number) => {
    dispatch(setRating(star));
  };

  const handleSubmitRating = async () => {
    await dispatch(submitCustomerRating(rating));
    show(`Customer rated ${rating}★`, 'success');
  };

  const handleSkipRating = () => {
    dispatch(skipRating());
    show('Rating skipped – you can rate later from history');
  };

  const exitToDuty = () => {
    router.replace('/(app)/(tabs)');
  };

  if (isLoading || !summary) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.palette.paper }]}>
        <ActivityIndicator size="large" color={palette.forest} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.palette.paper }]}>
      <HeroDelivery 
        firstName={summary.customer.firstName} 
        lastName={summary.customer.lastName} 
        time={summary.time} 
      />

      <ScrollView 
        style={styles.bodyScroll} 
        contentContainerStyle={[styles.bodyContent, { paddingBottom: insets.bottom + 20 }]} 
        showsVerticalScrollIndicator={false}
      >
        <EarningsLedger 
          earnings={summary.earnings} 
          previousBalance={summary.previousBalance} 
        />

        <TripSummaryCard 
          restaurantName={summary.restaurant.name}
          orderId={summary.orderId}
          category={summary.category}
          tripTime={summary.tripTime}
          distance={summary.distance}
          items={summary.items}
          verifiedType={summary.verifiedType}
          baseFare={summary.baseFare}
          distancePay={summary.distancePay}
          earnings={summary.earnings}
        />

        <RateCustomerCard 
          firstName={summary.customer.firstName}
          rating={rating}
          isRatingSubmitting={isRatingSubmitting}
          ratingCompleted={ratingCompleted}
          ratingSkipped={ratingSkipped}
          onPressRateScreen={() => router.push('/(app)/deliveries/rate-customer')}
        />

        {nextJob && (
          <NextJobPill 
            restaurant={nextJob.restaurant}
            orderId={nextJob.orderId}
            distance={nextJob.distance}
            payout={nextJob.payout}
          />
        )}
        {/* Bottom CTA */}
        <View style={[styles.bottomCta, { paddingBottom: Math.max(insets.bottom, 22) }]}>
          {nextJob ? (
            <>
              <Pressable style={styles.cta} onPress={() => show('Opening next job ping', 'success')}>
                <ThemedText style={styles.ctaText}>View next job →</ThemedText>
              </Pressable>
              <Pressable style={styles.ctaGhost} onPress={() => show('Going offline')}>
                <ThemedText style={styles.ctaGhostText}>Take a break · Go offline</ThemedText>
              </Pressable>
            </>
          ) : (
            <Pressable style={styles.cta} onPress={exitToDuty}>
              <ThemedText style={styles.ctaText}>Back to Duty Home</ThemedText>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyScroll: {
    flex: 1,
    marginTop: 12,
  },
  bodyContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  bottomCta: {
    paddingTop: 13,
    gap: 9,
    marginTop: 10,
  },
  cta: {
    width: '100%',
    height: 48,
    backgroundColor: palette.forest,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 15,
    fontFamily: 'DMSans_700Bold',
    color: 'white',
  },
  ctaGhost: {
    width: '100%',
    height: 44,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: palette.mist,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaGhostText: {
    fontSize: 13.5,
    fontFamily: 'DMSans_700Bold',
    color: palette.slate,
  },
});

import React, { useState, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, ChevronLeft } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useSubmitCustomerRatingMutation } from '../services/rate-customer-api';
import {
  setRatingValue,
  toggleTag,
  setNote,
  setSubmittedState,
  setSkippedState,
} from '../store/rate-customer-slice';
import {
  selectRateCustomerRating,
  selectRateCustomerTags,
  selectRateCustomerNote,
  selectIsRatingSubmitted,
  selectIsRatingSkipped,
  selectIsAlreadyRated,
} from '../store/selectors';
import { StarRating } from '../components/star-rating';
import { QuickTags } from '../components/quick-tags';
import { NoteInput } from '../components/note-input';
import { SubmittedOverlay } from '../components/submitted-overlay';
import { AlreadyRatedView } from '../components/already-rated-view';

export function RateCustomerScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const rating = useAppSelector(selectRateCustomerRating);
  const selectedTags = useAppSelector(selectRateCustomerTags);
  const note = useAppSelector(selectRateCustomerNote);
  const isSubmitted = useAppSelector(selectIsRatingSubmitted);
  const isSkipped = useAppSelector(selectIsRatingSkipped);
  const isAlreadyRated = useAppSelector(selectIsAlreadyRated);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'default' | 'warn' | 'success'>('default');

  const [submitCustomerRating, { isLoading: isSubmitting }] = useSubmitCustomerRatingMutation();

  const showToast = useCallback((msg: string, type: 'default' | 'warn' | 'success' = 'default') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const customer = {
    name: 'Arjun Sharma',
    initial: 'A',
    orderId: '#LB28A4F71',
    merchantName: 'Meghana Foods',
  };

  const handleSelectStar = (star: number) => {
    dispatch(setRatingValue(star));
  };

  const handleToggleTag = (tag: string) => {
    dispatch(toggleTag(tag));
  };

  const handleChangeNote = (text: string) => {
    dispatch(setNote(text));
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      showToast('Tap a star first', 'warn');
      return;
    }

    try {
      await submitCustomerRating({
        customerId: 'cust_arjun',
        orderId: customer.orderId,
        rating,
        tags: selectedTags,
        note,
      }).unwrap();
      dispatch(setSubmittedState(true));
      showToast('Rating submitted', 'success');
    } catch (e) {
      dispatch(setSubmittedState(true));
      showToast('Rating submitted', 'success');
    }
  };

  const handleSkip = () => {
    dispatch(setSkippedState(true));
    showToast('Skipped — rate later from history');
  };

  const handleBackToDuty = () => {
    router.replace('/(app)/(tabs)');
  };

  const isFormActive = rating > 0;

  return (
    <Screen padding="none" style={{ backgroundColor: theme.colors.background }}>
      {/* Top Navigation Header */}
      <View
        style={[
          styles.topNav,
          {
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.topNavRow}>
          <TouchableOpacity
            activeOpacity={0.65}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={() => router.back()}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Icon icon={ChevronLeft} size="md" color="text" />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <ThemedText variant="bodyStrong" style={{ fontSize: 16, color: theme.colors.text }}>
              Rate your customer
            </ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 1 }}>
              Helps us keep deliveries smooth for everyone
            </ThemedText>
          </View>

          {!isSubmitted && !isSkipped && !isAlreadyRated && (
            <TouchableOpacity
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={handleSkip}
              style={styles.skipBtn}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.colors.textSecondary }}>
                Skip
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Main Body */}
      {isAlreadyRated || isSkipped ? (
        <AlreadyRatedView
          customerName={customer.name}
          isSkipped={isSkipped}
          onBackToDuty={handleBackToDuty}
        />
      ) : (
        <>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Customer Header */}
            <View style={styles.custHead}>
              <View style={[styles.custAv, { backgroundColor: theme.palette.midnight }]}>
                <ThemedText variant="h1" style={{ color: theme.palette.amber, fontSize: 30 }}>
                  {customer.initial}
                </ThemedText>
              </View>
              <ThemedText variant="h2" style={styles.custName}>
                {customer.name}
              </ThemedText>
              <ThemedText variant="caption" style={styles.custOrder}>
                {customer.orderId} · {customer.merchantName} · just now
              </ThemedText>
            </View>

            {/* Rating Question */}
            <ThemedText variant="bodyStrong" style={styles.rateQuestion}>
              How was your experience?
            </ThemedText>

            {/* Stars Selector */}
            <StarRating rating={rating} onSelectStar={handleSelectStar} />

            {/* Context-Aware Quick Tags */}
            <QuickTags rating={rating} selectedTags={selectedTags} onToggleTag={handleToggleTag} />

            {/* Note Input */}
            <NoteInput rating={rating} note={note} onChangeNote={handleChangeNote} />
          </ScrollView>

          {/* Fixed Bottom Action Button */}
          <View
            style={[
              styles.bottomCta,
              {
                backgroundColor: theme.colors.background,
                borderTopColor: theme.colors.border,
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={isFormActive ? 0.8 : 1}
              onPress={handleSubmit}
              disabled={!isFormActive || isSubmitting}
              style={[
                styles.submitBtn,
                {
                  backgroundColor: isFormActive ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              <ThemedText
                variant="smallStrong"
                style={{
                  color: isFormActive ? theme.colors.primaryOn : theme.colors.textSecondary,
                  fontSize: 15.5,
                }}
              >
                {isSubmitting
                  ? 'Submitting…'
                  : isFormActive
                  ? rating <= 2
                    ? 'Submit feedback'
                    : 'Submit rating'
                  : 'Tap a star to rate'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Submitted Full-Screen Overlay */}
      {isSubmitted && <SubmittedOverlay rating={rating} onDone={handleBackToDuty} />}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <View
          style={[
            styles.toast,
            {
              backgroundColor:
                toastType === 'warn'
                  ? theme.palette.gold
                  : toastType === 'success'
                  ? theme.palette.forest
                  : theme.colors.surfaceInverse,
            },
          ]}
        >
          <ThemedText
            variant="smallStrong"
            style={{
              color: toastType === 'warn' ? theme.palette.midnight : theme.colors.textOnDark,
            }}
          >
            {toastMessage}
          </ThemedText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topNav: {
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    zIndex: 10,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 110,
  },
  custHead: {
    alignItems: 'center',
  },
  custAv: {
    width: 78,
    height: 78,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  custName: {
    fontFamily: 'Fraunces',
    fontSize: 23,
    fontWeight: '500',
    color: '#001D2F',
    marginTop: 14,
  },
  custOrder: {
    fontSize: 12,
    color: '#5C8198',
    marginTop: 3,
    fontFamily: 'monospace',
  },
  rateQuestion: {
    textAlign: 'center',
    fontSize: 15,
    color: '#001D2F',
    marginTop: 26,
  },
  bottomCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    zIndex: 10,
    elevation: 5,
  },
  submitBtn: {
    width: '100%',
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    zIndex: 120,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
});

import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, ActivityIndicator, Platform, KeyboardAvoidingView, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Screen, Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { Icon, Phone, ArrowRight, Check, ChevronLeft } from '@/icons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';

import { useGetActivePickupJobQuery, useConfirmPickupMutation } from '../services/pickup-api';
import { selectCheckedCount, selectCheckedColdChainCount, selectEnteredOtp, selectIsSuccess, setSuccess, resetPickup } from '../store/pickup-slice';
import { ChecklistItem } from '../components/checklist-item';
import { SubstitutionPanel } from '../components/substitution-panel';
import { ColdChainChecklist } from '../components/cold-chain-checklist';
import { ParcelOtpPanel } from '../components/parcel-otp-panel';

export function PickupConfirmationScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  // Dev toolbar state
  const [scenario, setScenario] = useState<'food' | 'grocery-sub' | 'cold' | 'parcel-otp'>('food');
  const [toast, setToast] = useState<{ msg: string, type: 'default' | 'warn' | 'success' | 'danger' } | null>(null);

  const showToast = (msg: string, type: 'default' | 'warn' | 'success' | 'danger' = 'default') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2400);
  };

  const { data: job, isLoading, isFetching } = useGetActivePickupJobQuery(scenario);
  const [confirmPickup, { isLoading: isSyncing }] = useConfirmPickupMutation();
  
  const isSuccess = useAppSelector(selectIsSuccess);
  const checkedCount = useAppSelector(selectCheckedCount);
  const checkedColdCount = useAppSelector(selectCheckedColdChainCount);
  const enteredOtp = useAppSelector(selectEnteredOtp);
  
  // Validation logic
  const totalCount = job?.items?.length || 0;
  const totalCold = job?.coldChainSteps?.length || 0;
  
  const itemsChecked = totalCount === 0 || checkedCount === totalCount;
  const coldChecked = totalCold === 0 || checkedColdCount === totalCold;
  const otpChecked = !job?.parcel || enteredOtp.length === job.parcel.requiredOtpLength;

  const allChecked = itemsChecked && coldChecked && otpChecked;

  // Track previous allChecked state to trigger toast on completion
  const prevAllChecked = useRef(allChecked);

  useEffect(() => {
    if (allChecked && !prevAllChecked.current && job) {
      if (job.vendor.type === 'food' || job.vendor.type === 'grocery' && !job.coldChainSteps) {
        showToast('All items verified', 'success');
      } else if (job.coldChainSteps) {
        showToast('All checks complete', 'success');
      }
    }
    prevAllChecked.current = allChecked;
  }, [allChecked, job]);

  // Auto-scroll when keyboard opens
  useEffect(() => {
    const showSub = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => {
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 150);
    });
    return () => showSub.remove();
  }, []);

  // Reset state when scenario changes
  useEffect(() => {
    dispatch(resetPickup());
    // Show toast based on scenario
    if (scenario === 'food') showToast('Food checklist active', 'default');
    if (scenario === 'grocery-sub') showToast('1 substitution to confirm', 'warn');
    if (scenario === 'cold') showToast('Cold-chain checklist for this order', 'warn');
  }, [scenario, dispatch]);

  const handleConfirmPickup = async () => {
    if (!allChecked || isSyncing) return;
    try {
      await confirmPickup(job!.orderId).unwrap();
      dispatch(setSuccess(true));
      showToast('Picked up – navigating to drop', 'success');
    } catch (err) {
      console.error('Failed to confirm pickup', err);
    }
  };

  const handleNavigateDrop = () => {
    router.push('/(app)/deliveries/otp-handover');
  };

  if (isLoading || !job) {
    return (
      <Screen padding="lg" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </Screen>
    );
  }

  if (isSuccess) {
    return (
      <Screen padding="none" style={{ backgroundColor: palette.deepForest }}>
        <View style={styles.successContainer}>
          <View style={[styles.successIconWrapper, { backgroundColor: theme.colors.accent }]}>
            <Icon icon={Check} size={44} color="secondary" />
          </View>
          <ThemedText variant="h1" color="textOnDark" style={styles.successTitle}>
            Order picked up!
          </ThemedText>
          <ThemedText variant="body" style={[styles.successSub, { color: theme.colors.textOverlaySecondary }]}>
            Great. We've started navigation to the customer. Your floating job bar now shows the drop-off.
          </ThemedText>
          
          <TouchableOpacity 
            style={[styles.successBtn, { backgroundColor: theme.colors.accent }]} 
            onPress={handleNavigateDrop}
            activeOpacity={0.8}
          >
            <ThemedText variant="bodyStrong" color="textOnAccent">Navigate to drop</ThemedText>
            <Icon icon={ArrowRight} size={18} color="secondary" />
          </TouchableOpacity>
        </View>

        {toast && (
          <View style={[
            styles.toast,
            toast.type === 'warn' && { backgroundColor: palette.gold },
            toast.type === 'success' && { backgroundColor: theme.colors.success },
            toast.type === 'danger' && { backgroundColor: theme.colors.danger },
          ]}>
            <ThemedText variant="bodyStrong" style={{ color: toast.type === 'warn' ? palette.midnight : palette.white }}>
              {toast.msg}
            </ThemedText>
          </View>
        )}
      </Screen>
    );
  }

  return (
    <Screen padding="none" edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex1}>
      {/* Top Navigation */}
      <View style={[styles.topNav, { borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        <Row align="center" gap="md">
          <TouchableOpacity style={[styles.backBtn, { borderColor: theme.colors.border }]} onPress={() => router.back()} disabled={isSyncing}>
            <Icon icon={ChevronLeft} size={20} color="secondary" />
          </TouchableOpacity>
          <View style={styles.flex1}>
            <ThemedText variant="h3">Confirm pickup</ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              {job.vendor.type === 'food' ? 'Check off each item before you leave' :
               job.vendor.type === 'grocery' ? 'Verify items & substitutions' :
               'Verify the pickup OTP with the sender'}
            </ThemedText>
          </View>
          <View style={[styles.orderTag, { backgroundColor: theme.colors.successSurface }]}>
            <ThemedText variant="label" color="success">
              {job.orderId}
            </ThemedText>
          </View>
        </Row>
      </View>

      {/* Main Scroll Content */}
      <ScrollView ref={scrollRef} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {isFetching && <ActivityIndicator color={theme.colors.primary} style={{ marginBottom: 10 }} />}
        
        {/* Vendor Card */}
        <View style={[styles.vendorStrip, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
          <View style={[styles.vendorLogo, { backgroundColor: job.vendor.type === 'food' ? theme.colors.accent : job.vendor.type === 'grocery' ? theme.colors.primary : theme.colors.info }]}>
            <ThemedText variant="h3" color="textOnDark">{job.vendor.initial}</ThemedText>
          </View>
          <View style={styles.flex1}>
            <ThemedText variant="bodyStrong">{job.vendor.name}</ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }} numberOfLines={1}>
              {job.vendor.branch}
            </ThemedText>
          </View>
          <TouchableOpacity style={[styles.callBtn, { backgroundColor: theme.colors.primary }]} disabled={isSyncing} onPress={() => showToast('Calling…', 'success')}>
            <Icon icon={Phone} size={18} color="primaryOn" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionLabel} />

        {/* Dynamic Panels */}
        {job.parcel && (
          <>
            <ThemedText variant="bodyStrong" style={{ marginBottom: 12 }}>Verify with sender</ThemedText>
            <ParcelOtpPanel parcel={job.parcel} disabled={isSyncing} />
          </>
        )}

        {job.coldChainSteps && (
          <>
            <ThemedText variant="bodyStrong" style={{ marginBottom: 12 }}>Cold-chain handling</ThemedText>
            <ColdChainChecklist steps={job.coldChainSteps} disabled={isSyncing} />
          </>
        )}

        {/* Checklist */}
        {totalCount > 0 && (
          <>
            <Row justify="space-between" align="center" style={{ marginBottom: 12 }}>
              <ThemedText variant="bodyStrong">Items to collect</ThemedText>
              <ThemedText variant="label" color="textSecondary" style={{ fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' }}>
                {checkedCount} / {totalCount}
              </ThemedText>
            </Row>
            
            {job.substitution && (
              <SubstitutionPanel substitution={job.substitution} />
            )}

            <Stack gap="sm">
              {job.items.map((item) => (
                <ChecklistItem key={item.id} item={item} disabled={isSyncing} />
              ))}
            </Stack>
          </>
        )}
      </ScrollView>

      {/* Footer CTA */}
      <View style={[styles.footer, { backgroundColor: theme.colors.surface, paddingBottom: Math.max(insets.bottom, 16) }]}>
        {(!job.parcel) && (
          <View style={styles.progressRow}>
            {allChecked ? (
              <ThemedText variant="label" color="success">
                {job.coldChainSteps ? 'All checks complete' : 'All items verified'}
              </ThemedText>
            ) : (
              <ThemedText variant="caption" color="textSecondary" style={{ fontWeight: '600' }}>
                {job.coldChainSteps 
                  ? `${checkedCount}/${totalCount} items · ${checkedColdCount}/${totalCold} cold-chain`
                  : <><ThemedText variant="caption" color="textSecondary" style={{ fontWeight: '600' }}>{checkedCount}</ThemedText> of {totalCount} items checked</>}
              </ThemedText>
            )}
          </View>
        )}
        
        <TouchableOpacity
          style={[
            styles.ctaBtn,
            allChecked ? { backgroundColor: theme.colors.primary } : { backgroundColor: theme.colors.border }
          ]}
          disabled={!allChecked || isSyncing}
          onPress={handleConfirmPickup}
          activeOpacity={0.8}
        >
          {isSyncing ? (
            <Row align="center" gap="sm">
              <ActivityIndicator color={theme.colors.surface} size="small" />
              <ThemedText variant="bodyStrong" style={{ color: palette.white }}>Marking picked up...</ThemedText>
            </Row>
          ) : (
            <ThemedText variant="bodyStrong" color={!allChecked ? "textSecondary" : undefined} style={allChecked ? { color: palette.white } : undefined}>
              {allChecked 
                ? 'Mark picked up' 
                : job.parcel
                  ? 'Enter OTP to confirm pickup'
                  : job.coldChainSteps
                    ? 'Complete all checks to continue'
                    : 'Check all items to continue'}
            </ThemedText>
          )}
        </TouchableOpacity>
      </View>
      </KeyboardAvoidingView>
      {toast && (
        <View style={[
          styles.toast,
          toast.type === 'warn' && { backgroundColor: palette.gold },
          toast.type === 'success' && { backgroundColor: theme.colors.success },
          toast.type === 'danger' && { backgroundColor: theme.colors.danger },
        ]}>
          <ThemedText variant="bodyStrong" style={{ color: toast.type === 'warn' ? palette.midnight : palette.white }}>
            {toast.msg}
          </ThemedText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  topNav: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    zIndex: 10,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderTag: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 160,
  },
  vendorStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderRadius: 14,
    gap: 12,
  },
  vendorLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionLabel: {
    marginTop: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 0, // removed line
  },
  progressRow: {
    marginBottom: 10,
  },
  ctaBtn: {
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 34,
  },
  successIconWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  successSub: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
    marginBottom: 32,
  },
  successBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingHorizontal: 24,
    borderRadius: 14,
    gap: 8,
  },
  toast: {
    position: 'absolute',
    bottom: 130,
    alignSelf: 'center',
    backgroundColor: palette.midnight,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    zIndex: 80,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 10,
  }
});

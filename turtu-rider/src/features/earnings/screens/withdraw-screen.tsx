import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { Icon, ChevronLeft } from '@/icons';

import { 
  useGetWithdrawalStateQuery, 
  useRequestWithdrawalMutation 
} from '../services/earnings-api';

import { WithdrawBalanceBand } from '../components/withdraw-balance-band';
import { WithdrawAmountEntry } from '../components/withdraw-amount-entry';
import { WithdrawDestCard } from '../components/withdraw-dest-card';
import { WithdrawRules } from '../components/withdraw-rules';
import { WithdrawBanners } from '../components/withdraw-banners';
import { WithdrawSuccessOverlay } from '../components/withdraw-success-overlay';

export function WithdrawScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { data: state, isLoading } = useGetWithdrawalStateQuery();
  const [requestWithdrawal, { isLoading: isSubmitting }] = useRequestWithdrawalMutation();

  const [amountText, setAmountText] = useState('');
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayData, setOverlayData] = useState({ amount: '', requestId: '' });

  const amount = parseInt(amountText || '0', 10);
  const isLocked = state?.status !== 'ready' || isSubmitting;

  const validation = useMemo(() => {
    if (!state) return { state: 'idle' as const, message: '' };

    if (!amountText) {
      return { 
        state: 'idle' as const, 
        message: `Minimum ₹${(state.minAmountInPaise/100).toLocaleString('en-IN')} · maximum ₹${(state.maxAmountInPaise/100).toLocaleString('en-IN')} (your balance)` 
      };
    }
    if (amount < (state.minAmountInPaise / 100)) {
      return { 
        state: 'error' as const, 
        message: `Add ₹${((state.minAmountInPaise/100) - amount).toLocaleString('en-IN')} more — minimum withdrawal is ₹${(state.minAmountInPaise/100).toLocaleString('en-IN')}` 
      };
    }
    if (amount > (state.maxAmountInPaise / 100)) {
      return { 
        state: 'error' as const, 
        message: `You can withdraw at most ₹${(state.maxAmountInPaise/100).toLocaleString('en-IN')} (your balance)` 
      };
    }
    return { 
      state: 'ok' as const, 
      message: `₹${amount.toLocaleString('en-IN')} will be sent to admin for approval` 
    };
  }, [amount, amountText, state]);

  const handleMaxPress = () => {
    if (state && !isLocked) {
      setAmountText((state.maxAmountInPaise / 100).toString());
    }
  };

  const handleSubmit = async () => {
    if (validation.state !== 'ok' || isLocked || !state) return;
    
    try {
      const res = await requestWithdrawal({ amountInPaise: amount * 100 }).unwrap();
      setOverlayData({ amount: res.amountLabel, requestId: res.requestId });
      setShowOverlay(true);
    } catch (e) {
      // In a real app, handle error (e.g., toast)
      console.error(e);
    }
  };

  const getCtaText = () => {
    if (isSubmitting) return 'Sending request...';
    if (state?.status === 'cooldown') return `Available ${state.nextEligibleDateLabel}`;
    if (state?.status === 'pending') return 'Withdrawal in progress';
    if (!amountText) return 'Enter an amount';
    if (amount < (state.minAmountInPaise / 100)) return `Minimum is ₹${(state.minAmountInPaise / 100).toLocaleString('en-IN')}`;
    if (amount > (state.maxAmountInPaise / 100)) return 'Amount exceeds balance';
    return `Request ₹${amount.toLocaleString('en-IN')}`;
  };

  const isCtaDisabled = validation.state !== 'ok' || isLocked;

  if (isLoading || !state) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: '#F5F5F5' }]}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      
      {/* Top Nav */}
      <View style={[styles.nav, { backgroundColor: '#FFFFFF', borderBottomColor: theme.colors.border, paddingTop: Math.max(insets.top, 14) }]}>
        <TouchableOpacity 
          style={[styles.backBtn, { backgroundColor: '#F5F5F5', borderColor: theme.colors.border }]} 
          onPress={() => router.back()} 
          activeOpacity={0.8}
        >
          <Icon icon={ChevronLeft} size={20} color={theme.colors.text} />
        </TouchableOpacity>
        <View style={styles.navTitles}>
          <ThemedText style={styles.navTitle}>Withdraw earnings</ThemedText>
          <ThemedText style={[styles.navSub, { color: theme.colors.textMuted }]}>Request a payout to your bank</ThemedText>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <WithdrawBalanceBand amountInPaise={state.balanceInPaise} />
        
        <WithdrawAmountEntry
          amountText={amountText}
          onChangeAmount={setAmountText}
          onMaxPress={handleMaxPress}
          minAmountInPaise={state.minAmountInPaise}
          maxAmountInPaise={state.maxAmountInPaise}
          validationState={validation.state}
          validationMessage={validation.message}
          locked={isLocked}
        />

        <WithdrawDestCard
          destinationName={state.destinationName}
          destinationAccount={state.destinationAccount}
          onChangePress={() => {}}
          locked={isLocked}
        />

        <WithdrawRules />

        <WithdrawBanners 
          status={state.status} 
          nextEligibleDateLabel={state.nextEligibleDateLabel}
          pendingAmountLabel={state.pendingAmountLabel}
        />
      </ScrollView>

      <LinearGradient 
        colors={['rgba(245,245,245,0)', '#F5F5F5', '#F5F5F5']}
        locations={[0, 0.28, 1]}
        style={[styles.bottomCta, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity
          style={[
            styles.cta, 
            { backgroundColor: isCtaDisabled ? theme.colors.border : theme.colors.primary }
          ]}
          disabled={isCtaDisabled}
          onPress={handleSubmit}
          activeOpacity={0.9}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={[styles.ctaText, { color: isCtaDisabled ? theme.colors.textMuted : '#fff' }]}>
              {getCtaText()}
            </ThemedText>
          )}
        </TouchableOpacity>
      </LinearGradient>

      <WithdrawSuccessOverlay
        visible={showOverlay}
        amountLabel={overlayData.amount}
        requestId={overlayData.requestId}
        destinationName={state.destinationName}
        onClose={() => {
          setShowOverlay(false);
          router.back();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitles: {
    marginLeft: spacing.md,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  navSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  scroll: {
    padding: spacing.lg,
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
  },
  cta: {
    height: 54,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  ctaText: {
    fontSize: 15.5,
    fontWeight: '700',
  },
});

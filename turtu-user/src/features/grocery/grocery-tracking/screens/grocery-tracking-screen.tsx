import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast/ToastContext';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { OrderRepo } from '@/services/OrderRepo';
import { baseApi } from '@/services/api';

import { GroceryTrackingPhase, TrackingSubstitute } from '../types';
import { GroceryTrackingHeader } from '../components/grocery-tracking-header';
import { GroceryTrackingHero } from '../components/grocery-tracking-hero';
import { GroceryTrackingMap } from '../components/grocery-tracking-map';
import { GroceryTrackingTimeline } from '../components/grocery-tracking-timeline';
import { GrocerySubstitutionCard } from '../components/grocery-substitution-card';
import { GroceryPartnerCard } from '../components/grocery-partner-card';
import { GroceryRatingCard } from '../components/grocery-rating-card';
import { GroceryOrderSummary } from '../components/grocery-order-summary';
import { GroceryTrackingHelpCard, GroceryTrackingFooter } from '../components/grocery-tracking-support';
import { GroceryTrackingCancelBanner } from '../components/grocery-tracking-cancel-banner';

interface Props {
  orderId?: string;
  autoSubstitute?: boolean;
  couponCode?: string;
  couponDiscount?: number;
  onBack: () => void;
  onGoHome: () => void;
}

import { GrocerySubstitutionResult } from '../components/grocery-substitution-result';
import { selectSubstitutionPref } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';

export function GroceryTrackingScreen({ 
  orderId = '#LB89C3F4A', 
  couponCode,
  couponDiscount,
  onBack, 
  onGoHome 
}: Props) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const subPref = useAppSelector(selectSubstitutionPref);
  const dispatch = useAppDispatch();
  
  // Simulation State
  const [phase, setPhase] = useState<GroceryTrackingPhase>('confirmed');
  const [eta, setEta] = useState('18–22 min');
  const [subMsg, setSubMsg] = useState('We received your order and will start packing in a moment.');
  
  const [substitution, setSubstitution] = useState<TrackingSubstitute | null>(null);
  const [substitutionSummary, setSubstitutionSummary] = useState<{ type: 'applied' | 'declined', text: string, refundText: string, amountString?: string } | null>(null);

  // Phase Side Effects (Toasts)
  useEffect(() => {
    switch (phase) {
      case 'packing':
        setTimeout(() => toast.show('Your order is being packed', 'success'), 200);
        break;
      case 'action-needed':
        setTimeout(() => toast.show('Action needed: substitute available', 'warning'), 800);
        break;
      case 'out-for-delivery':
        setTimeout(() => toast.show('Vinay R. is on the way!', 'success'), 200);
        break;
      case 'delivered':
        setTimeout(() => toast.show('Order delivered! Rate your experience', 'success'), 200);
        break;
      case 'cancelled':
        setTimeout(() => toast.show(`Order cancelled · ₹${Math.round(bill.grandTotalInPaise / 100)} refund processing`, 'error'), 200);
        break;
    }
  }, [phase, bill.grandTotalInPaise]);

  // Sync phase with OrderRepo
  useEffect(() => {
    if (phase === 'delivered' && orderId) {
      OrderRepo.updateStatus(orderId, 'completed');
      dispatch(baseApi.util.invalidateTags([{ type: 'Orders', id: orderId }]));
    } else if (phase === 'cancelled' && orderId) {
      OrderRepo.updateStatus(orderId, 'cancelled');
      dispatch(baseApi.util.invalidateTags([{ type: 'Orders', id: orderId }]));
    }
  }, [phase, orderId, dispatch]);

  // MOCK PROGRESSION (For demo purposes)
  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = [];
    if (phase === 'confirmed') {
      timers.push(setTimeout(() => {
        setPhase('packing');
        setSubMsg('Store is packing your items.');
      }, 3000));
    } else if (phase === 'packing') {
      timers.push(setTimeout(() => {
        const subData = {
          originalItem: 'Amul Butter Salted',
          originalImage: require('@assets/images/grocery/prod_butter_v2.png'),
          originalPrice: 24500,
          originalWeight: '500g',
          suggestedItem: 'Britannia Salted',
          suggestedImage: require('@assets/images/grocery/prod_butter_v2.png'), // placeholder
          suggestedPrice: 23000,
          suggestedWeight: '500g',
          priceDiff: -1500,
        };

        if (subPref === 'auto') {
          // Fast-forward substitution
          setSubstitutionSummary({
            type: 'applied',
            text: 'Britannia replaces Amul Butter',
            refundText: '₹15 will be refunded to your UPI in 2-3 business days.',
            amountString: '₹15 refund',
          });
          setPhase('updated');
          setSubMsg('Packing rest of order · 1 substitution auto-applied.');
          setTimeout(() => toast.show('Cheaper sub auto-applied · ₹15 refunded', 'success'), 400);
        } else if (subPref === 'none') {
          // Decline substitution automatically
          setSubstitutionSummary({
            type: 'declined',
            text: 'Amul Butter removed',
            refundText: '₹245 will be refunded to your UPI in 2-3 business days.',
            amountString: '₹245 refund',
          });
          setPhase('updated');
          setSubMsg('Packing rest of order · 1 item unavailable.');
          setTimeout(() => toast.show('Item removed · ₹245 refund processed', 'warning'), 400);
        } else {
          // 'ask' preference
          setPhase('action-needed');
          setSubMsg('Picking your items · 1 substitution needs your input.');
          setSubstitution(subData);
        }
      }, 4000));
    } else if (phase === 'updated' || phase === 'declined') {
      timers.push(setTimeout(() => {
        setPhase('out-for-delivery');
        setSubMsg('Vinay is picking up your order.');
        setEta('8–10 min');
      }, 4000));
    } else if (phase === 'out-for-delivery') {
      timers.push(setTimeout(() => {
        setPhase('delivered');
        setSubMsg('Delivered to Koramangala 1st Block.');
      }, 5000));
    }
    return () => timers.forEach(clearTimeout);
  }, [phase, subPref]);

  const handleAcceptSub = () => {
    setSubstitution(null);
    setSubstitutionSummary({
      type: 'applied',
      text: 'Britannia replaces Amul Butter',
      refundText: '₹15 will be refunded to your UPI in 2-3 business days.',
      amountString: '₹15 refund',
    });
    setPhase('updated');
    setSubMsg('Packing rest of order · 1 substitution applied.');
    toast.show('Substitute accepted · ₹15 refund processed', 'success');
  };

  const handleDeclineSub = () => {
    setSubstitution(null);
    setSubstitutionSummary({
      type: 'declined',
      text: 'Amul Butter removed',
      refundText: '₹245 will be refunded to your UPI in 2-3 business days.',
      amountString: '₹245 refund',
    });
    setPhase('declined');
    setSubMsg('Packing rest of order · 1 item declined.');
    toast.show('Item declined · ₹245 refund processed', 'warning');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <GroceryTrackingHeader 
        phase={phase} 
        orderId={orderId} 
        etaString={eta}
        isDelayed={phase === 'packing'} 
        onBack={onBack}
        onHelp={() => console.log('Help clicked')}
      />

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <GroceryTrackingHero phase={phase} orderId={orderId} etaString={eta} />

        <GroceryTrackingMap phase={phase} />

        {substitution && phase === 'action-needed' && (
          <GrocerySubstitutionCard 
            substitute={substitution} 
            onAccept={handleAcceptSub}
            onDecline={handleDeclineSub}
          />
        )}

        {substitutionSummary && (phase === 'updated' || phase === 'declined') && (
          <GrocerySubstitutionResult type={subPref === 'auto' ? 'auto' : substitutionSummary.type === 'applied' ? 'accepted' : 'declined'} />
        )}

        <GroceryPartnerCard phase={phase} />

        <GroceryRatingCard phase={phase} />

        <GroceryTrackingCancelBanner phase={phase} />

        <GroceryTrackingTimeline 
          phase={phase} 
          subStatusMsg={subMsg}
          substitutionSummary={substitutionSummary}
        />

        <GroceryOrderSummary phase={phase} />

        <GroceryTrackingHelpCard 
          phase={phase}
          onHelp={() => console.log('Help')}
        />



      </ScrollView>

      <GroceryTrackingFooter 
        phase={phase}
        onHelp={() => console.log('Help')}
        onContinueShopping={onGoHome}
      />
    </View>
  );
}

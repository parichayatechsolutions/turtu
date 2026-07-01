/**
 * CartReviewScreen
 *
 * Orchestrates all cart state and coordinates sub-components:
 *   - RestaurantStrip: merchant identity + ETA
 *   - BelowMinimumBanner / SurgeBanner: contextual alerts
 *   - CartItemRow list: items with +/- steppers and unavailable states
 *   - ChefInstructionsInput: 200-char cooking notes
 *   - CouponSection: apply / remove / auto-invalidate coupons
 *   - TipSection: preset + custom tip chips
 *   - BillDetails: full itemised breakdown
 *   - Sticky bottom action bar with "Proceed to Checkout"
 *   - RestaurantConflictModal: prompted when a cross-restaurant add is attempted
 *
 * ETA polling: a 90-second interval increments ETA by 2 min to simulate
 * real-time updates (replaced by a WebSocket subscription in production).
 */
import { useCallback, useEffect, useState, useRef } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon, ArrowLeft, ArrowRight, Plus, Clock, ChevronRight, Edit3 } from '@/icons';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';

import {
  removeCoupon,
  applyCoupon,
  setTip,
  setChefInstructions,
  invalidateIneligibleCoupons,
  setEta,
} from '@/features/cart/store/cart-slice';
import { addToCart, removeFromCart, clearCart as legacyClearCart } from '@/features/restaurants/store/CartSlice';
import {
  selectCartItems,
  selectAppliedCoupons,
  selectTipInPaise,
  selectChefInstructions,
  selectSurgeActive,
  selectSurgeFeeInPaise,
  selectBillBreakdown,
  selectAvailableItemCount,
  selectEtaMinutes,
  selectBranchName,
  selectRestaurantName,
  selectRestaurantEmoji,
} from '@/features/cart/store/selectors';

import { RestaurantStrip } from '@/features/cart/components/restaurant-strip';
import { CartItemsCard } from '@/features/cart/components/cart-items-card';
import { CartActionBar } from '@/features/cart/components/cart-action-bar';
import { ChefInstructionsInput } from '@/features/cart/components/chef-instructions-input';
import { CouponSection } from '@/features/cart/components/coupon-section';
import { TipSection } from '@/features/cart/components/tip-section';
import { BillDetails } from '@/features/cart/components/bill-details';
import { BelowMinimumBanner } from '@/features/cart/components/below-minimum-banner';
import { SurgeBanner } from '@/features/cart/components/surge-banner';
import { RestaurantConflictModal } from '@/features/cart/components/restaurant-conflict-modal';
import { CouponModal, type AvailableCoupon } from '@/features/cart/components/coupon-modal';

const MOCK_AVAILABLE_COUPONS: AvailableCoupon[] = [
  { code: 'NEW50', discountInPaise: 15000, label: 'You saved ₹150 on this order', minimumOrderInPaise: 20000, isExclusive: true },
  { code: 'MEGHANA20', discountInPaise: 7800, label: 'Restaurant offer · ₹78 off', minimumOrderInPaise: 10000, isExclusive: false },
];

export function CartReviewScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  // ── Selectors ─────────────────────────────────────────────────────────────
  const items = useAppSelector(selectCartItems);
  const rawLegacyItems = useAppSelector((s: any) => s.cart.items);
  const appliedCoupons = useAppSelector(selectAppliedCoupons);
  const tipInPaise = useAppSelector(selectTipInPaise);
  const chefInstructions = useAppSelector(selectChefInstructions);
  const surgeActive = useAppSelector(selectSurgeActive);
  const surgeFeeInPaise = useAppSelector(selectSurgeFeeInPaise);
  const bill = useAppSelector(selectBillBreakdown);
  const itemCount = useAppSelector(selectAvailableItemCount);
  const etaMinutes = useAppSelector(selectEtaMinutes);
  const branchName = useAppSelector(selectBranchName);
  const restaurantName = useAppSelector(selectRestaurantName);
  const restaurantEmoji = useAppSelector(selectRestaurantEmoji);

  // ── Local UI state ─────────────────────────────────────────────────────────
  const [conflictModalVisible, setConflictModalVisible] = useState(false);
  const [couponModalVisible, setCouponModalVisible] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const instructionsY = useRef(0);

  // ── ETA live updates (mock polling) ───────────────────────────────────────
  // In production, replace with a WebSocket or SSE subscription.
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate ETA fluctuation: increment by 1-3 minutes every 90s
      const delta = Math.floor(Math.random() * 3) + 1;
      dispatch(setEta(etaMinutes + delta));
    }, 90_000);

    return () => clearInterval(interval);
  }, [dispatch, etaMinutes]);

  // ── Auto-invalidate coupons when items change (e.g. on mount/update) ──────
  useEffect(() => {
    dispatch(invalidateIneligibleCoupons(bill.itemTotalInPaise));
  }, [dispatch, bill.itemTotalInPaise]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  function cartKey(itemId: string, customisation?: any): string {
    if (!customisation) return itemId;
    const stableChoices = Object.keys(customisation.choices || {})
      .sort()
      .map((g) => `${g}:${[...(customisation.choices[g] || [])].sort().join(',')}`)
      .join('|');
    return `${itemId}::${stableChoices}::${customisation.spiceLevel ?? ''}`;
  }

  const handleIncrement = useCallback(
    (id: string) => {
      const legacyItem = rawLegacyItems.find((i: any) => cartKey(i.itemId, i.customisation) === id);
      if (legacyItem) {
        dispatch(addToCart({
          itemId: legacyItem.itemId,
          restaurantId: legacyItem.restaurantId,
          name: legacyItem.name,
          price: legacyItem.price,
          customisation: legacyItem.customisation
        }));
      }
    },
    [dispatch, rawLegacyItems],
  );

  const handleDecrement = useCallback(
    (id: string) => {
      const legacyItem = rawLegacyItems.find((i: any) => cartKey(i.itemId, i.customisation) === id);
      if (!legacyItem) return;

      if (legacyItem.qty === 1) {
        dispatch(removeFromCart({ itemId: legacyItem.itemId, customisation: legacyItem.customisation }));
        toast.show(`${legacyItem.name} removed from cart`, 'info');
      } else {
        dispatch(removeFromCart({ itemId: legacyItem.itemId, customisation: legacyItem.customisation }));
      }
    },
    [dispatch, rawLegacyItems, toast],
  );

  const handleRemoveUnavailable = useCallback(
    (id: string) => {
      const legacyItem = rawLegacyItems.find((i: any) => cartKey(i.itemId, i.customisation) === id);
      if (legacyItem) {
        // Repeatedly remove until qty is 0 to clear it out completely.
        for (let i = 0; i < legacyItem.qty; i++) {
          dispatch(removeFromCart({ itemId: legacyItem.itemId, customisation: legacyItem.customisation }));
        }
        toast.show('Unavailable item removed', 'success');
      }
    },
    [dispatch, rawLegacyItems, toast],
  );

  const handleRemoveCoupon = useCallback(
    (code: string) => {
      dispatch(removeCoupon(code));
      toast.show(`Coupon ${code} removed`, 'info');
    },
    [dispatch, toast],
  );

  const handleViewAllCoupons = useCallback(() => {
    setCouponModalVisible(true);
  }, []);

  const handleApplyCoupon = useCallback(
    (toApply: typeof MOCK_AVAILABLE_COUPONS[0]) => {
      const subtotal = bill.itemTotalInPaise;
      if (subtotal < toApply.minimumOrderInPaise) {
        toast.show(
          `Minimum order ₹${toApply.minimumOrderInPaise / 100} needed for ${toApply.code}`,
          'error',
        );
        return;
      }
      dispatch(applyCoupon(toApply));
      setCouponModalVisible(false);
      toast.show(`${toApply.code} applied! ${toApply.label}`, 'success');
    },
    [bill.itemTotalInPaise, dispatch, toast],
  );

  const handleTipChange = useCallback(
    (rupees: number) => {
      dispatch(setTip(rupees));
    },
    [dispatch],
  );

  const handleChefInstructions = useCallback(
    (text: string) => {
      dispatch(setChefInstructions(text));
    },
    [dispatch],
  );

  const handleAddMoreItems = useCallback(() => {
    // Navigate back to the restaurant detail screen
    router.back();
  }, [router]);

  const handlePlaceOrder = useCallback(() => {
    if (bill.belowMinimum) return;
    // Navigate to checkout
    router.push('/(app)/checkout' as any);
  }, [bill.belowMinimum, router]);

  const handleConflictClear = useCallback(() => {
    dispatch(legacyClearCart());
    setConflictModalVisible(false);
    toast.show('Cart cleared. Showing new restaurant menu', 'info');
  }, [dispatch, toast]);

  const isCheckoutDisabled = bill.belowMinimum || items.length === 0;
  const tipRupees = tipInPaise / 100;

  // ── Format helpers ─────────────────────────────────────────────────────────
  const fmtRupees = (paise: number) =>
    `₹${(paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: theme.colors.surface }}
    >
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 20,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 16 }}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backBtn,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.card,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            accessibilityLabel="Go back"
          >
            <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>

          <View style={styles.topNavText}>
            <ThemedText variant="h1" color="text">
              Cart
            </ThemedText>
            <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2 }}>
              Review order before checkout
            </ThemedText>
          </View>
        </View>

        <View style={{ marginTop: 24 }}>
          <RestaurantStrip
            emoji={restaurantEmoji}
            restaurantName={restaurantName}
            branchName={branchName}
            etaMinutes={etaMinutes}
          />
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 150 }, // Room at the bottom of the list
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
        {bill.belowMinimum ? (
          <BelowMinimumBanner shortfallRupees={bill.shortfallInPaise / 100} />
        ) : null}

        {surgeActive ? (
          <SurgeBanner surgeFeeRupees={surgeFeeInPaise / 100} />
        ) : null}

        <CartItemsCard
          items={items}
          itemCount={itemCount}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRemoveUnavailable={handleRemoveUnavailable}
          onAddMoreItems={handleAddMoreItems}
        />

        <Card 
          shadow="cardMd" 
          style={{ marginBottom: theme.spacing.md }}
          onLayout={(e) => { instructionsY.current = e.nativeEvent.layout.y }}
        >
          <Row align="center" gap="sm" style={{ marginBottom: 12 }}>
            <Icon icon={Edit3} size="sm" color={theme.colors.steel} style={{ marginTop: -1 }} />
            <ThemedText variant="bodyStrong" color="text">
              Cooking instructions for the chef
            </ThemedText>
          </Row>
          <ChefInstructionsInput
            value={chefInstructions}
            onChange={handleChefInstructions}
            onFocus={() => {
              setTimeout(() => {
                scrollRef.current?.scrollTo({ y: Math.max(0, instructionsY.current - 20), animated: true });
              }, 250);
            }}
          />
        </Card>

        <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
          <Row align="center" justify="space-between" style={{ marginBottom: 12 }}>
            <ThemedText variant="bodyStrong" color="text">
              Apply coupons
            </ThemedText>
            <Pressable
              onPress={handleViewAllCoupons}
              hitSlop={8}
              accessibilityLabel="View all available coupons"
            >
              <ThemedText
                variant="small"
                style={{ color: theme.colors.primary, fontWeight: '700' }}
              >
                View All
              </ThemedText>
            </Pressable>
          </Row>

          <CouponSection
            appliedCoupons={appliedCoupons}
            onViewAll={handleViewAllCoupons}
            onRemoveCoupon={handleRemoveCoupon}
          />
        </Card>

        <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
          <View style={{ marginBottom: 12 }}>
            <ThemedText variant="bodyStrong" color="text">
              Tip your delivery partner
            </ThemedText>
            <ThemedText variant="caption" color="textMuted" style={{ marginTop: 2 }}>
              100% goes to your partner
            </ThemedText>
          </View>

          <TipSection
            activeTipRupees={tipRupees}
            onTipChange={handleTipChange}
          />
        </Card>

        <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
          <ThemedText variant="bodyStrong" color="text" style={{ marginBottom: 12 }}>
            Bill details
          </ThemedText>
          <BillDetails bill={bill} />
        </Card>

        <Card shadow="card" style={{ marginBottom: theme.spacing.md }}>
          <Row align="flex-start" gap="sm">
            <Icon icon={Clock} size="sm" color={theme.colors.steel} style={{ marginTop: 2 }} />
            <ThemedText
              variant="caption"
              color="textMuted"
              style={{ flex: 1, lineHeight: 18 }}
            >
              <ThemedText variant="caption" color="text" style={{ fontWeight: '600' }}>
                Cancellation policy:{' '}
              </ThemedText>
              Orders cannot be cancelled once packed by the restaurant. In case
              of unexpected delays, a refund will be processed if applicable.{' '}
              <ThemedText
                variant="caption"
                style={{ color: '#0066cc', fontWeight: '600', textDecorationLine: 'underline' }}
                onPress={() => Alert.alert('Cancellation Policy', 'Orders cannot be cancelled once packed by the restaurant. In case of unexpected delays, a refund will be processed if applicable. Contact support for further assistance.')}
              >
                Read more
              </ThemedText>
            </ThemedText>
          </Row>
        </Card>
        </ScrollView>

      <CartActionBar
        bill={bill}
        appliedCoupons={appliedCoupons}
        isCheckoutDisabled={isCheckoutDisabled}
        onPlaceOrder={handlePlaceOrder}
      />
      </KeyboardAvoidingView>

      <CouponModal
        visible={couponModalVisible}
        onClose={() => setCouponModalVisible(false)}
        coupons={MOCK_AVAILABLE_COUPONS}
        appliedCoupons={appliedCoupons}
        onApply={handleApplyCoupon}
      />

      <RestaurantConflictModal
        visible={conflictModalVisible}
        currentRestaurantName={restaurantName}
        newRestaurantName="Empire Restaurant"
        onClearAndAdd={handleConflictClear}
        onCancel={() => setConflictModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topNavText: {
    flex: 1,
    minWidth: 0,
  },
  tipBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexShrink: 0,
  },
  backBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    flexShrink: 0,
  },
  scrollContent: {
    padding: 16,
  },
  modalOverlay: {},
  modalContent: {},
  couponItem: {},
});

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Platform, Pressable, Share, BackHandler } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme, spacing } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowRight, Home, Package, Store } from '@/icons';

import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectActiveStoreGroups, selectLocalCartGrandTotal, selectLocalCartTotalItems } from '@/features/local-stores/store/cart-selectors';
import { clearLocalCart } from '@/features/local-stores/store/local-store-cart-slice';

import { OrderConfirmedHero } from '@/features/local-stores/order-confirmed/components/order-confirmed-hero';
import { StoreStatusCard, StoreOrderStatus } from '@/features/local-stores/order-confirmed/components/store-status-card';
import { RejectHandlingCard } from '@/features/local-stores/order-confirmed/components/reject-handling-card';
import { BillTotalCard } from '@/features/local-stores/order-confirmed/components/bill-total-card';
import { ShareStrip } from '@/features/local-stores/order-confirmed/components/share-strip';
import { ReorderCard } from '@/features/local-stores/order-confirmed/components/reorder-card';
import { ShareSheetModal } from '@/features/local-stores/order-confirmed/components/share-sheet-modal';

type Props = {
  orderId: string;
  totalTipInPaise?: string;
  isCOD?: boolean;
};

export function LocalStoreOrderConfirmedScreen({ orderId, totalTipInPaise, isCOD }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const storeGroups = useAppSelector(selectActiveStoreGroups);
  const cartGrandTotal = useAppSelector(selectLocalCartGrandTotal);

  // Clear local cart and handle back press when leaving this screen
  useEffect(() => {
    const onBackPress = () => {
      router.dismissAll();
      return true; // prevent default back action
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);

    return () => {
      dispatch(clearLocalCart());
      backHandler.remove();
    };
  }, [dispatch, router]);
  
  // Local state for mocked timers & status
  const [storeStates, setStoreStates] = useState<Record<string, { status: StoreOrderStatus, timerSec: number }>>({});

  useEffect(() => {
    // Initialize mock state
    const initial: Record<string, { status: StoreOrderStatus, timerSec: number }> = {};
    storeGroups.forEach(g => {
      initial[g.storeId] = { status: 'awaiting', timerSec: 300 };
    });
    setStoreStates(initial);
  }, [storeGroups]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStoreStates(prev => {
        const next = { ...prev };
        let anyActive = false;
        Object.keys(next).forEach(storeId => {
          if (next[storeId].status === 'awaiting') {
            const nextSec = next[storeId].timerSec - 1;
            if (nextSec <= 0) {
              next[storeId] = { status: 'timeout', timerSec: 0 };
            } else {
              next[storeId] = { status: 'awaiting', timerSec: nextSec };
              anyActive = true;
            }
          }
        });
        if (!anyActive) clearInterval(interval);
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const rejectedCount = Object.values(storeStates).filter(s => s.status === 'rejected' || s.status === 'timeout').length;
  const deliveredCount = Object.values(storeStates).filter(s => s.status === 'delivered').length;
  const awaitingCount = Object.values(storeStates).filter(s => s.status === 'awaiting').length;

  // Derive refunded amount
  let refundedInPaise = 0;
  storeGroups.forEach(g => {
    const s = storeStates[g.storeId];
    if (s && (s.status === 'rejected' || s.status === 'timeout')) {
      const sub = g.items.reduce((acc, item) => acc + item.qty * item.unitPriceInPaise, 0);
      refundedInPaise += sub; // Simplified refund calc
    }
  });

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <OrderConfirmedHero
        orderId={orderId}
        totalStores={storeGroups.length}
        rejectedCount={rejectedCount}
        deliveredCount={deliveredCount}
        awaitingCount={awaitingCount}
        isCOD={isCOD}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 140 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.explainer}>
          <View style={[styles.explainerIcon, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Store} size={16} color={theme.colors.success} />
          </View>
          <ThemedText style={{ flex: 1, fontSize: 11, color: theme.colors.textSecondary }}>
            <ThemedText variant="smallStrong">{storeGroups.length} independent fulfilments</ThemedText> · Each store accepts, prepares, and delivers separately
          </ThemedText>
        </View>

        {rejectedCount > 0 && <RejectHandlingCard isCOD={isCOD} />}

        <View style={styles.sectionTitleRow}>
          <ThemedText style={styles.sectionTitle}>Your <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, color: theme.colors.primary }}>{storeGroups.length} stores</ThemedText></ThemedText>
          <ThemedText style={styles.sectionMeta}>{awaitingCount > 0 ? `${awaitingCount} awaiting confirmation` : 'All stores updated'}</ThemedText>
        </View>

        {storeGroups.map(g => {
          const s = storeStates[g.storeId] || { status: 'awaiting', timerSec: 300 };
          const handlePress = () => {
            setStoreStates(prev => {
              const current = prev[g.storeId]?.status || 'awaiting';
              let next: StoreOrderStatus = 'accepted';
              if (current === 'awaiting') next = 'accepted';
              else if (current === 'accepted') next = 'out-for-delivery';
              else if (current === 'out-for-delivery') next = 'delivered';
              else return prev; // no-op if already delivered, rejected, or timeout

              return { ...prev, [g.storeId]: { status: next, timerSec: 0 } };
            });
          };

          return (
            <StoreStatusCard
              key={g.storeId}
              storeGroup={g}
              status={s.status}
              timerSec={s.timerSec}
              onReject={() => setStoreStates(prev => ({ ...prev, [g.storeId]: { status: 'rejected', timerSec: 0 } }))}
              onPress={handlePress}
              isCOD={isCOD}
            />
          );
        })}

        <BillTotalCard
          totalPaidInPaise={cartGrandTotal + parseInt(totalTipInPaise || '0', 10)}
          totalTipInPaise={parseInt(totalTipInPaise || '0', 10)}
          refundedInPaise={refundedInPaise}
          storesCount={storeGroups.length}
          rejectedCount={rejectedCount}
          onPress={() => {}}
          isCOD={isCOD}
        />

        <ShareStrip onPress={async () => {
          try {
            await Share.share({ message: 'Track my Turtu order: https://turtu.com/track/LBM4XK29P' });
          } catch (e) { console.log(e); }
        }} />

        <ReorderCard onPress={() => {}} />

      </ScrollView>

      {/* Sticky Bottom */}
      <View style={[styles.stickyBottom, { paddingBottom: Math.max(insets.bottom, 16), borderTopColor: theme.colors.border }]}>
        <Pressable onPress={() => router.dismissAll()} style={({ pressed }) => [styles.secondaryBtn, { borderColor: theme.colors.border, opacity: pressed ? 0.8 : 1 }]}>
          <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>DONE</ThemedText>
        </Pressable>
        <Pressable onPress={() => router.push('/local-store-tracking' as any)} style={({ pressed }) => [styles.primaryBtn, { backgroundColor: theme.colors.text, opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <ThemedText variant="smallStrong" style={{ color: theme.colors.background }}>TRACK ORDERS</ThemedText>
          <Icon icon={ArrowRight} size={16} color={theme.colors.background} strokeWidth={2.5} />
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.md,
  },
  explainer: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    elevation: 1,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },
  explainerIcon: {
    width: 28, height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontFamily: 'Fraunces-Medium',
    fontSize: 16,
    color: '#001D2F',
  },
  sectionMeta: {
    fontSize: 10.5,
    color: '#5C8198',
    fontWeight: '600',
  },
  stickyBottom: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: 'white',
    padding: spacing.md,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 8,
    elevation: 16,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
  },
  secondaryBtn: {
    flex: 1,
    height: 50,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtn: {
    flex: 1.4,
    height: 50,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    elevation: 8,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
});

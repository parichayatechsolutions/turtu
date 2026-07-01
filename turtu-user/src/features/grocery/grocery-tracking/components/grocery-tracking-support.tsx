import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, HelpCircle, ChevronRight, MessageSquare } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface SupportProps {
  phase: GroceryTrackingPhase;
  onHelp: () => void;
  onContinueShopping: () => void;
}

import { useAppSelector } from '@/store/hooks';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';

export function GroceryTrackingHelpCard({ phase, onHelp }: { phase: GroceryTrackingPhase, onHelp: () => void }) {
  const theme = useTheme();
  const bill = useAppSelector(selectGroceryBillBreakdown);

  const isCancelled = phase === 'cancelled';
  const isDelivered = phase === 'delivered';

  return (
    <Pressable onPress={onHelp} style={({pressed}) => [styles.helpCard, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.backdrop }, pressed && { backgroundColor: theme.colors.surfaceMuted, transform: [{ scale: 0.99 }] }]}>
      <View style={[styles.helpIcon, { backgroundColor: theme.colors.surfaceMuted }]}>
        <Icon icon={HelpCircle} size={20} color={theme.colors.info} />
      </View>
      <View style={styles.helpText}>
        <ThemedText style={[styles.helpTitle, { color: theme.colors.text }]}>
          {isCancelled ? 'Refund support' : isDelivered ? 'Issue with this order?' : 'Need help with this order?'}
        </ThemedText>
        <ThemedText style={[styles.helpSub, { color: theme.colors.textSecondary }]}>
          {isCancelled 
            ? `Track ₹${Math.round(bill.grandTotalInPaise / 100)} refund · Open a ticket` 
            : isDelivered 
            ? 'Report missing item · Get help · 24 hr window' 
            : 'Cancel for free for 2 minutes · Contact support anytime'}
        </ThemedText>
      </View>
      <Icon icon={ChevronRight} size={20} color={theme.colors.textSecondary} />
    </Pressable>
  );
}

export function GroceryTrackingFooter({ phase, onHelp, onContinueShopping }: SupportProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  const isCancelled = phase === 'cancelled';
  const isDelivered = phase === 'delivered';

  return (
    <>
      <View style={{ height: 80 }} />
      <View style={[styles.actionBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(16, insets.bottom) }]}>
        <View style={styles.actionBarInner}>
          <Pressable onPress={onHelp} style={({pressed}) => [styles.actionBtn, styles.actionBtnOutline, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, pressed && { opacity: 0.7 }]}>
            <ThemedText style={[styles.actionBtnOutlineText, { color: theme.colors.text }]}>Help</ThemedText>
          </Pressable>
          <Pressable onPress={onContinueShopping} style={({pressed}) => [styles.actionBtn, styles.actionBtnDark, { backgroundColor: theme.colors.primary }, pressed && { opacity: 0.8 }]}>
            <Row align="center" gap="xs">
              <ThemedText style={[styles.actionBtnDarkText, { color: theme.colors.primaryOn }]}>
                {isDelivered ? 'Reorder' : isCancelled ? 'Order again' : 'Continue Shopping'}
              </ThemedText>
              <Icon icon={ChevronRight} size={16} color={theme.colors.primaryOn} strokeWidth={2.6} />
            </Row>
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  helpCard: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  helpIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpText: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  helpSub: {
    fontSize: 10,
    marginTop: 1,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingTop: 12,
  },
  actionBarInner: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
  },
  actionBtn: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnOutline: {
    flex: 1,
    borderWidth: 1.5,
  },
  actionBtnOutlineText: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  actionBtnDark: {
    flex: 2,
  },
  actionBtnDarkText: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  }
});

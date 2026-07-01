import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, TextInput } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, Tag, Check, ChevronRight } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectPromoApplied } from '@/features/PickAndDrop/PriceQuote/store/selectors';
import { setPromoApplied } from '@/features/PickAndDrop/PriceQuote/store/PriceQuoteSlice';
import { useToast } from '@/components/ui/toast';
import { PromoSheet } from '@/features/PickAndDrop/PriceQuote/components/PromoSheet';

export function PromoCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const promoApplied = useAppSelector(selectPromoApplied);
  const toast = useToast();
  
  const [sheetVisible, setSheetVisible] = useState(false);

  const handleApply = (code: string) => {
    if (code === 'FIRSTPARCEL') {
      dispatch(setPromoApplied(true));
      toast.show('Promo FIRSTPARCEL applied!', 'success');
    }
  };

  const handleRemove = () => {
    dispatch(setPromoApplied(false));
    toast.show('Promo removed', 'info');
  };

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Icon icon={Tag} size={18} color="primary" />
          <ThemedText variant="h3" style={{ color: theme.colors.text }}>
            Offers & <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>Promos</ThemedText>
          </ThemedText>
        </View>
        {!promoApplied && (
          <TouchableOpacity onPress={() => setSheetVisible(true)} activeOpacity={0.8} style={[styles.viewOffersBtn, { backgroundColor: theme.colors.successSurface }]}>
            <ThemedText variant="labelStrong" style={{ color: theme.colors.primary, fontSize: 12 }}>
              1 Offer available
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>

      {!promoApplied ? (
        <TouchableOpacity 
          style={[styles.applyRow, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}
          onPress={() => setSheetVisible(true)}
          activeOpacity={0.8}
        >
          <View style={styles.applyContent}>
            <View style={[styles.percentIconWrap, { backgroundColor: theme.colors.surfaceMuted }]}>
              <ThemedText variant="h3" style={{ color: theme.colors.textSecondary }}>%</ThemedText>
            </View>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.textSecondary }}>
              Select a promo code
            </ThemedText>
          </View>
          <Icon icon={ChevronRight} size={20} color="textSecondary" />
        </TouchableOpacity>
      ) : (
        <View style={[styles.appliedBox, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.primary }]}>
          <View style={styles.appliedContent}>
            <View style={[styles.successIconWrap, { backgroundColor: theme.colors.primary }]}>
              <Icon icon={Check} size={14} color="surface" strokeWidth={3} />
            </View>
            <View>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.primary, fontSize: 13 }}>
                'FIRSTPARCEL' applied
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.primary, fontSize: 11, opacity: 0.9 }}>
                You're saving ₹40 on this booking
              </ThemedText>
            </View>
          </View>
          <TouchableOpacity onPress={handleRemove} style={styles.removeBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <ThemedText variant="labelStrong" style={{ color: theme.colors.danger }}>REMOVE</ThemedText>
          </TouchableOpacity>
        </View>
      )}

      <PromoSheet 
        visible={sheetVisible} 
        onClose={() => setSheetVisible(false)} 
        onApply={handleApply} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    padding: pickAndDropSize.cardPaddingSmall,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  viewOffersBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
  },
  applyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderWidth: 1,
    borderRadius: radii.md,
    borderStyle: 'dashed',
  },
  applyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  percentIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appliedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderWidth: 1,
    borderRadius: radii.md,
    borderStyle: 'dashed',
  },
  appliedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  successIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeBtn: {
    paddingHorizontal: spacing.xs,
  },
});

import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, AlertTriangle, ShieldCheck } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSelectedTier } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { setTier } from '@/features/PickAndDrop/ItemTypeValue/store/ItemTypeValueSlice';
import { useToast } from '@/components/ui/toast';
import type { ValueTier } from '@/features/PickAndDrop/types';

const VALUE_TIERS: ValueTier[] = [
  { id: 'free', range: 'Up to ₹500', cap: '₹500', fee: 0, tag: 'FREE COVER', desc: 'Basic cover · For everyday parcels and documents', feeLabel: 'No charge' },
  { id: '2k', range: '₹500 – ₹2,000', cap: '₹2,000', fee: 15, tag: 'POPULAR', desc: 'Phones · Mid-range electronics · Branded clothes', feeLabel: 'Cover fee' },
  { id: '5k', range: '₹2,000 – ₹5,000', cap: '₹5,000', fee: 30, desc: 'Laptops · Tablets · Higher-end electronics', feeLabel: 'Cover fee' },
  { id: '10k', range: '₹5,000 – ₹10,000', cap: '₹10,000', fee: 60, desc: 'Premium electronics · Designer items', feeLabel: 'Cover fee' },
  { id: 'high', range: 'Above ₹10,000', cap: 'declared value', fee: 100, desc: 'High-value items · Premium handling included', feeLabel: 'Cover fee' },
];

export function DeclaredValueTiers() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const selectedTier = useAppSelector(selectSelectedTier);
  const toast = useToast();

  const handleSelect = (tier: ValueTier) => {
    dispatch(setTier(tier.id));
    if (tier.fee === 0) {
      toast.show('Free basic cover · Up to ₹500', 'success');
    } else {
      toast.show(`Covered up to ${tier.cap} · +₹${tier.fee} cover fee`, 'success');
    }
  };

  const activeTier = VALUE_TIERS.find(t => t.id === selectedTier);

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          What's the parcel <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>worth</ThemedText>?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXs }}>
          Pick your declared value · <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Compensation is capped at the amount you declare</ThemedText>
        </ThemedText>
      </View>

      <View style={styles.list}>
        {VALUE_TIERS.map((tier) => {
          const isSelected = selectedTier === tier.id;

          return (
            <TouchableOpacity
              key={tier.id!}
              activeOpacity={0.8}
              onPress={() => handleSelect(tier)}
              style={[
                styles.tierItem,
                { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
                isSelected && { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.primary }
              ]}
            >
              <View style={[styles.radio, { borderColor: isSelected ? theme.colors.primary : theme.colors.border, backgroundColor: isSelected ? theme.colors.primary : theme.colors.background }]}>
                {isSelected && <View style={[styles.radioInner, { backgroundColor: theme.colors.background }]} />}
              </View>

              <View style={styles.tierText}>
                <View style={styles.tierRow1}>
                  <ThemedText variant="smallStrong" style={{ color: isSelected ? theme.colors.primary : theme.colors.text }}>
                    {tier.range}
                  </ThemedText>
                  {tier.tag && (
                    <View style={[styles.tag, { backgroundColor: tier.id === 'free' ? theme.colors.primary : theme.colors.warning }]}>
                      <ThemedText variant="captionStrong" style={{ color: tier.id === 'free' ? theme.colors.background : theme.colors.text, fontSize: 9 }}>
                        {tier.tag}
                      </ThemedText>
                    </View>
                  )}
                </View>
                <ThemedText variant="caption" style={{ color: isSelected ? theme.colors.primary : theme.colors.textSecondary }}>
                  {tier.desc}
                </ThemedText>
              </View>

              <View style={styles.tierFee}>
                <ThemedText 
                  variant="bodyStrong" 
                  style={[{ color: isSelected ? theme.colors.primary : theme.colors.text }, tier.fee === 0 && { color: theme.colors.primary, fontStyle: 'italic', fontSize: 14 }]}
                >
                  {tier.fee === 0 ? 'Included' : `+₹${tier.fee}`}
                </ThemedText>
                <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 9, marginTop: pickAndDropSize.gapXxs }}>
                  {tier.feeLabel}
                </ThemedText>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {selectedTier && activeTier && (
        <View style={[styles.coverCallout, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
          <Icon icon={ShieldCheck} size={14} color="primary" strokeWidth={2.4} />
          <ThemedText variant="caption" style={{ color: theme.colors.primary, flex: 1 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {activeTier.fee === 0 ? 'Free basic cover up to ₹500' : `Covered up to ${activeTier.cap}`}
            </ThemedText> in case of damage, loss or theft. Compensation requires photo evidence within 24 hours.
          </ThemedText>
        </View>
      )}

      {selectedTier === 'high' && (
        <View style={[styles.highValueWarn, { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warning }]}>
          <Icon icon={AlertTriangle} size={14} color="warning" strokeWidth={2.4} />
          <ThemedText variant="caption" style={{ color: theme.colors.warning, flex: 1 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>High-value parcel. </ThemedText> 
            Bring ID at pickup · OTP-based delivery is mandatory · Photo proof required at every stop.
          </ThemedText>
        </View>
      )}

      <View style={[styles.disclaimer, { backgroundColor: theme.colors.background }]}>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
          <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Compensation cap: </ThemedText>
          If your parcel is lost or damaged, our maximum payout is the declared value you choose. Under-declaring saves cover fee but limits your protection.{' '}
          <ThemedText variant="captionStrong" style={{ color: theme.colors.info, textDecorationLine: 'underline' }}>Read full terms</ThemedText>
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  list: {
    gap: spacing.sm,
  },
  tierItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.md,
  },
  radio: {
    width: pickAndDropSize.emojiLg,
    height: pickAndDropSize.emojiLg,
    borderWidth: pickAndDropSize.borderWidthBadge,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: radii.pill,
  },
  tierText: {
    flex: 1,
  },
  tierRow1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapSm,
    marginBottom: pickAndDropSize.gapXxs,
    flexWrap: 'wrap',
  },
  tag: {
    paddingVertical: 2,
    paddingHorizontal: pickAndDropSize.gapSm,
    borderRadius: radii.xs,
  },
  tierFee: {
    alignItems: 'flex-end',
  },
  coverCallout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: spacing.sm,
  },
  highValueWarn: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.md,
    borderWidth: pickAndDropSize.borderWidthThin,
    marginTop: spacing.sm,
  },
  disclaimer: {
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.sm,
    marginTop: spacing.md,
  },
});

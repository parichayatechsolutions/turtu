import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, AlertCircle } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectParcelSize, selectIsFragile, selectParcelsCount } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { selectSelectedTier } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectPromoApplied, selectSurgeApplied } from '@/features/PickAndDrop/PriceQuote/store/selectors';

const SIZES_BASE: Record<string, number> = {
  small: 40,
  medium: 60,
  large: 100,
  xl: 180,
};

const SIZE_SHORT: Record<string, string> = {
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
  xl: 'XL',
};

const TIER_FEES: Record<string, number> = {
  free: 0,
  '2k': 15,
  '5k': 30,
  '10k': 60,
  high: 100,
};

export function PriceBreakdownCard() {
  const theme = useTheme();

  const size = useAppSelector(selectParcelSize);
  const isFragile = useAppSelector(selectIsFragile);
  const parcelsCount = useAppSelector(selectParcelsCount);
  const selectedTier = useAppSelector(selectSelectedTier);
  const drops = useAppSelector(selectDrops);
  const promoApplied = useAppSelector(selectPromoApplied);
  const surgeApplied = useAppSelector(selectSurgeApplied);

  const basePrice = SIZES_BASE[size] || 60;
  const additionalParcelCharge = parcelsCount > 1 ? (parcelsCount - 1) * Math.round(basePrice * 0.5) : 0;
  const extraStopsCount = Math.max(0, drops.length - 1);
  const extraStopsCharge = extraStopsCount * 15;
  const fragileCharge = isFragile ? 20 : 0;
  const coverFee = selectedTier ? TIER_FEES[selectedTier] || 0 : 0;
  const surgeCharge = surgeApplied ? 30 : 0;
  const discount = promoApplied ? 40 : 0;

  const subtotal = basePrice + additionalParcelCharge + extraStopsCharge + fragileCharge + coverFee + surgeCharge - discount;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          Price <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>breakdown</ThemedText>
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 4 }}>
          Transparent pricing · No hidden charges
        </ThemedText>
      </View>

      <View style={styles.row}>
        <View>
          <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>{SIZE_SHORT[size]} · 5–10 km</ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
            Per <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>standard tier rate</ThemedText>
          </ThemedText>
        </View>
        <ThemedText variant="bodyStrong">₹{basePrice}</ThemedText>
      </View>

      {parcelsCount > 1 && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>Multiple parcels</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{parcelsCount - 1} extra</ThemedText> · 50% base rate
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong">+₹{additionalParcelCharge}</ThemedText>
        </View>
      )}

      {extraStopsCount > 0 && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>Multi-stop add-on</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{extraStopsCount} extra stop{extraStopsCount > 1 ? 's' : ''}</ThemedText> · ₹15 each
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong">+₹{extraStopsCharge}</ThemedText>
        </View>
      )}

      {isFragile && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>Fragile handling</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              Padded handling · vertical loading
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong">+₹{fragileCharge}</ThemedText>
        </View>
      )}

      {coverFee > 0 && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>Cover fee</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Tier: {selectedTier}</ThemedText> declared value
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong">+₹{coverFee}</ThemedText>
        </View>
      )}

      {surgeApplied && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>Demand surcharge</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              High demand in your area
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong">+₹{surgeCharge}</ThemedText>
        </View>
      )}

      {promoApplied && (
        <View style={styles.row}>
          <View>
            <ThemedText variant="bodyStrong" style={{ fontSize: 12.5 }}>First-time parcel discount</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 10 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>FIRSTPARCEL</ThemedText> applied
            </ThemedText>
          </View>
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.primary }}>-₹{discount}</ThemedText>
        </View>
      )}

      <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

      <View style={styles.row}>
        <ThemedText variant="bodyStrong" style={{ fontSize: 12.5, color: theme.colors.textSecondary }}>Subtotal</ThemedText>
        <ThemedText variant="bodyStrong">₹{subtotal}</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText variant="bodyStrong" style={{ fontSize: 12.5, color: theme.colors.textSecondary }}>GST · 18%</ThemedText>
        <ThemedText variant="bodyStrong">₹{gst}</ThemedText>
      </View>

      <View style={[styles.totalRow, { borderTopColor: theme.colors.border }]}>
        <View>
          <ThemedText variant="h3">To pay</ThemedText>
          {promoApplied && (
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary, fontSize: 10 }}>SAVED ₹{discount}</ThemedText>
          )}
        </View>
        <ThemedText variant="h1" style={{ fontSize: 26 }}>₹{total}</ThemedText>
      </View>

      <View style={[styles.policyStrip, { backgroundColor: theme.colors.background }]}>
        <Icon icon={AlertCircle} size={16} color="textSecondary" />
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, flex: 1, lineHeight: 16, fontSize: 10.5 }}>
          <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Cancellation:</ThemedText> Free before partner assigned · ₹20 fee after assignment but before pickup · Not allowed after pickup.
        </ThemedText>
      </View>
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
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: pickAndDropSize.chipPaddingV,
  },
  divider: {
    height: pickAndDropSize.borderWidthThin,
    marginVertical: pickAndDropSize.gapSm,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    marginTop: pickAndDropSize.gapSm,
    borderTopWidth: pickAndDropSize.borderWidthThick,
    borderStyle: 'dashed',
  },
  policyStrip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.sm,
    marginTop: spacing.md,
  },
});

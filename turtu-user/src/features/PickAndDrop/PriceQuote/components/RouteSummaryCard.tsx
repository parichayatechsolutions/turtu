import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, MapPin, Package, ShieldCheck } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectPickup, selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectParcelSize, selectIsFragile } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { selectSelectedTier } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { selectDistanceKm } from '@/features/PickAndDrop/PriceQuote/store/selectors';

const SIZE_LABELS: Record<string, string> = {
  small: 'Small · up to 5 kg',
  medium: 'Medium · up to 10 kg',
  large: 'Large · up to 20 kg',
  xl: 'Extra Large · up to 50 kg'
};

export function RouteSummaryCard() {
  const theme = useTheme();
  
  const pickup = useAppSelector(selectPickup);
  const drops = useAppSelector(selectDrops);
  const size = useAppSelector(selectParcelSize);
  const isFragile = useAppSelector(selectIsFragile);
  const coverTier = useAppSelector(selectSelectedTier);
  const distanceKm = useAppSelector(selectDistanceKm);
  
  const minutes = Math.round(distanceKm * 3);

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.distanceBadge, { backgroundColor: theme.colors.text }]}>
        <Icon icon={MapPin} size={11} color="warning" strokeWidth={2.4} />
        <ThemedText variant="labelStrong" style={{ color: theme.colors.warning, fontSize: 11, letterSpacing: 0.4 }}>
          {distanceKm} km · {minutes} min route
        </ThemedText>
      </View>

      <View style={styles.routeStops}>
        <View style={[styles.routeLine, { backgroundColor: theme.colors.primary }]} />
        
        <View style={styles.routeStop}>
          <View style={[styles.routePin, { backgroundColor: theme.colors.primary, borderColor: theme.colors.surface }]}>
            <Icon icon={MapPin} size={12} color="surface" />
          </View>
          <View style={styles.routeContent}>
            <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 10, letterSpacing: 0.6 }}>PICKUP</ThemedText>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 13 }} numberOfLines={1}>
              {pickup?.placeRaw || 'Koramangala 1st Block'}
            </ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 11 }}>
              {pickup?.name || 'Sender'} · {pickup?.phone || 'No phone'}
            </ThemedText>
          </View>
        </View>
        
        {drops.length > 0 ? drops.map((drop, idx) => (
          <View key={idx} style={styles.routeStop}>
            <View style={[styles.routePin, { backgroundColor: theme.colors.danger, borderColor: theme.colors.surface }]}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.surface, fontSize: 12 }}>
                {drops.length > 1 ? idx + 1 : 1}
              </ThemedText>
            </View>
            <View style={styles.routeContent}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 10, letterSpacing: 0.6 }}>DROP</ThemedText>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 13 }} numberOfLines={1}>
                {drop.placeRaw}
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 11 }}>
                {drop.name} · {drop.phone}
              </ThemedText>
            </View>
          </View>
        )) : (
          <View style={styles.routeStop}>
            <View style={[styles.routePin, { backgroundColor: theme.colors.danger, borderColor: theme.colors.surface }]}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.surface, fontSize: 12 }}>1</ThemedText>
            </View>
            <View style={styles.routeContent}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 10, letterSpacing: 0.6 }}>DROP</ThemedText>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 13 }} numberOfLines={1}>
                Manyata Tech Park, Hebbal
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 11 }}>
                Priya Sharma · +91 9876543220
              </ThemedText>
            </View>
          </View>
        )}
      </View>

      <View style={[styles.summaryChips, { borderTopColor: theme.colors.border }]}>
        <View style={[styles.chip, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <Icon icon={Package} size={11} color="text" />
          <ThemedText variant="captionStrong" style={{ color: theme.colors.text, fontSize: 11 }}>
            {SIZE_LABELS[size] || 'Medium · up to 10 kg'}
          </ThemedText>
        </View>
        
        {isFragile && (
          <View style={[styles.chip, { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warning }]}>
            <Icon icon={Package} size={11} color="warning" />
            <ThemedText variant="captionStrong" style={{ color: theme.colors.warning, fontSize: 11 }}>
              Fragile
            </ThemedText>
          </View>
        )}
        
        {coverTier && coverTier !== 'free' && (
          <View style={[styles.chip, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
            <Icon icon={ShieldCheck} size={11} color="primary" />
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary, fontSize: 11 }}>
              Cover applied
            </ThemedText>
          </View>
        )}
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
  distanceBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radii.sm,
    marginBottom: spacing.sm,
  },
  routeStops: {
    position: 'relative',
    paddingVertical: spacing.xs,
  },
  routeLine: {
    position: 'absolute',
    left: 14,
    top: 28,
    bottom: 28,
    width: 2,
    opacity: 0.5,
  },
  routeStop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  routePin: {
    width: pickAndDropSize.iconMd,
    height: pickAndDropSize.iconMd,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: pickAndDropSize.borderWidthBadge,
    zIndex: 1,
  },
  routeContent: {
    flex: 1,
  },
  summaryChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingTop: spacing.sm,
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.chipPaddingV,
    paddingVertical: pickAndDropSize.chipPaddingV,
    paddingHorizontal: pickAndDropSize.chipPaddingH,
    borderRadius: radii.pill,
    borderWidth: pickAndDropSize.borderWidthThin,
  },
});

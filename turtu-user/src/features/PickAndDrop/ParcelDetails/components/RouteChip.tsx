import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, palette, shadows } from '@/theme';
import { Icon, MapPin, ArrowRight } from '@/icons';

import { useAppSelector } from '@/store/hooks';
import { selectPickup, selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';

export function RouteChip() {
  const theme = useTheme();
  const pickup = useAppSelector(selectPickup);
  const drops = useAppSelector(selectDrops);

  const pickupName = pickup?.placeRaw.split(',')[0] || 'Pickup';
  const dropName = drops.length > 0 ? drops[0].placeRaw.split(',')[0] : 'Drop';

  return (
    <View style={[styles.chip, { backgroundColor: theme.colors.surface }, shadows.card]}>
      <View style={[styles.pin, { backgroundColor: theme.colors.successSurface }]}>
        <Icon icon={MapPin} size={14} color="primary" strokeWidth={2.4} />
      </View>
      
      <View style={styles.textWrap}>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.text }} numberOfLines={1}>
          {pickupName}
        </ThemedText>
      </View>
      
      <Icon icon={ArrowRight} size={16} color="textSecondary" strokeWidth={2.4} />
      
      <View style={[styles.textWrap, { alignItems: 'flex-end' }]}>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.text, textAlign: 'right' }} numberOfLines={1}>
          {dropName}
        </ThemedText>
      </View>
      
      <View style={[styles.pin, { backgroundColor: palette.codBg }]}>
        <Icon icon={MapPin} size={14} color="danger" strokeWidth={2.4} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radii.card,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pin: {
    width: 26,
    height: 26,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
});

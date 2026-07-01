/**
 * StoreGroupHeader
 *
 * Renders the top header row inside a store group card:
 *   [logo] Name · Neighbourhood · distance · rating   [ETA badge]
 *
 * PRD 9.6.2 – per-store identity row with independent ETA badges.
 */
import { View, StyleSheet, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type StoreGroupHeaderProps = {
  name: string;
  emoji: string;
  logoImage?: any;
  neighbourhood: string;
  distanceKm: number;
  rating: number;
  etaMinutes: number;
  storeId: string;
};

/** Per-store logo background tints — matching the HTML spec. */
const LOGO_BG: Record<string, string[]> = {
  magnolia: ['#F5E6D3', '#C9A87C'],
  glens:    ['#FFE9A8', '#DE980D'],
  sapna:    ['#C2B5F4', '#6E5BC5'],
};

export function StoreGroupHeader({
  name,
  emoji,
  logoImage,
  neighbourhood,
  distanceKm,
  rating,
  etaMinutes,
  storeId,
}: StoreGroupHeaderProps) {
  const theme = useTheme();
  // Quick fallback mapping based on storeId to preserve the PRD 9.6.2 gradients
  const bgFrom = LOGO_BG[storeId]?.[0] ?? '#E1E4EC';

  return (
    <View style={[styles.row, { backgroundColor: theme.colors.background, borderBottomWidth: 1, borderBottomColor: theme.colors.border }]}>
      {/* Logo */}
      <View style={[styles.logo, { backgroundColor: bgFrom, overflow: 'hidden' }]}>
        {logoImage ? (
          <Image source={logoImage} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
        ) : (
          <ThemedText style={styles.logoEmoji}>{emoji}</ThemedText>
        )}
      </View>

      {/* Info */}
      <View style={styles.info}>
        <ThemedText variant="smallStrong" color="text" numberOfLines={1}>
          {name}
        </ThemedText>
        <View style={styles.metaRow}>
          <ThemedText variant="micro" color="textSecondary">
            <ThemedText variant="microStrong" color="text">{neighbourhood}</ThemedText>
            {' · '}
            <ThemedText variant="microStrong" color="text">{distanceKm.toFixed(1)} km</ThemedText>
            {' · '}
            {rating} ★
          </ThemedText>
        </View>
      </View>

      {/* ETA Badge */}
      <View style={[styles.etaBadge, { backgroundColor: theme.colors.secondary }]}>
        <Icon icon={Clock} size={9} color={theme.palette.amber} strokeWidth={2.5} />
        <ThemedText style={[styles.etaText, { color: theme.colors.textOnDark }]}>
          {etaMinutes} MIN
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  logoEmoji: {
    fontSize: 18,
    lineHeight: 22,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  metaRow: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  etaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 1,
    paddingVertical: spacing.xs,
    borderRadius: radii.md,
    flexShrink: 0,
  },
  etaText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});

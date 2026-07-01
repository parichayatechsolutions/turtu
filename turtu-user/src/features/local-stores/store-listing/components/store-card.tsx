import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Star, Heart } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreListingItem } from '@/features/local-stores/types';



type StoreCardProps = {
  store: StoreListingItem;
  onPress: (store: StoreListingItem) => void;
  onToggleBookmark: (id: string) => void;
};

export function StoreCard({ store, onPress, onToggleBookmark }: StoreCardProps) {
  const theme = useTheme();
  const isClosed = store.status === 'closed';

  /* Status pill colours from theme */
  const statusBg =
    store.status === 'open'
      ? theme.colors.successSurface
      : store.status === 'closing'
        ? theme.colors.warningSurface
        : theme.colors.dangerSurface;
  const statusText =
    store.status === 'open'
      ? theme.colors.success
      : store.status === 'closing'
        ? theme.colors.warning
        : theme.colors.danger;
  const statusDot =
    store.status === 'open'
      ? theme.colors.primary
      : store.status === 'closing'
        ? theme.colors.warning
        : theme.colors.danger;

  /* Rating pill colours from theme */
  const ratingBg =
    store.ratingTier === 'high'
      ? theme.colors.primary
      : store.ratingTier === 'mid'
        ? theme.colors.warning
        : theme.colors.steel;
  const ratingTextColor =
    store.ratingTier === 'mid' ? theme.colors.textOnAccent : theme.colors.textOnDark;

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      disabled={isClosed}
      onPress={() => onPress(store)}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: store.isSponsored ? theme.colors.border : 'transparent',
          borderWidth: store.isSponsored ? 1.5 : 0,
          opacity: isClosed ? 0.65 : 1,
          ...theme.shadows.card,
        },
      ]}
    >
      {/* Thumbnail */}
      <View
        style={[
          styles.thumb,
          { backgroundColor: '#F5F5F5' },
          !store.image && {
            borderWidth: 1.5,
            borderStyle: 'dashed',
            borderColor: theme.colors.border,
          },
        ]}
      >
        {store.image ? (
          <Image
            source={store.image}
            style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
          />
        ) : (
          <>
            <View style={[styles.fallbackLogo, { backgroundColor: theme.colors.surface }]}>
              <ThemedText variant="h3" style={{ color: theme.colors.text, fontSize: 16 }}>
                {store.name.charAt(0).toUpperCase()}
              </ThemedText>
            </View>
            <ThemedText
              variant="label"
              style={{ color: theme.colors.textSecondary, marginTop: 2, fontSize: 8 }}
              numberOfLines={1}
            >
              {store.name.toUpperCase().slice(0, 9)}
            </ThemedText>
          </>
        )}

        {store.isSponsored && (
          <View style={[styles.sponsoredTag, { backgroundColor: theme.palette.inkOverlayMid }]}>
            <ThemedText variant="label" style={{ color: theme.colors.accent, fontSize: 8 }}>
              ⚡ SPONSORED
            </ThemedText>
          </View>
        )}
      </View>

      {/* Info block */}
      <View style={styles.info}>
        {/* Name row — bookmark sits absolute top-right so give the name clearance */}
        <View style={styles.nameRow}>
          <ThemedText variant="h3" style={styles.name} numberOfLines={1}>
            {store.name}
          </ThemedText>

          {store.isNew && (
            <View style={[styles.newBadge, { backgroundColor: theme.colors.accent }]}>
              <ThemedText variant="label" style={{ color: theme.colors.textOnAccent, fontSize: 9 }}>
                NEW
              </ThemedText>
            </View>
          )}
        </View>

        <Row align="center" gap="xs" style={{ marginBottom: 4 }}>
          {store.image && (
            <Image source={store.image} style={{ width: 14, height: 14 }} contentFit="contain" />
          )}
          <ThemedText variant="caption" color="textSecondary" numberOfLines={1} style={{ flex: 1 }}>
            {store.tags}
          </ThemedText>
        </Row>

        {/* Meta: time · distance · status */}
        <View style={styles.metaRow}>
          <ThemedText variant="caption" color="textSecondary">
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {store.deliveryMinutes}
            </ThemedText>{' '}
            min
          </ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.border }}>·</ThemedText>
          <ThemedText variant="caption" color="textSecondary">
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {store.distanceKm.toFixed(1)}
            </ThemedText>{' '}
            km · {store.neighbourhood}
          </ThemedText>
        </View>

        {/* Status on its own new line */}
        <View style={{ flexDirection: 'row', marginTop: 4 }}>
          <View style={[styles.statusPill, { backgroundColor: statusBg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusDot }]} />
            <ThemedText variant="label" style={{ color: statusText, fontSize: 9 }}>
              {store.statusLabel}
            </ThemedText>
          </View>
        </View>



        {/* Bottom: min order + free delivery */}
        <View style={styles.bottomRow}>
          <View
            style={[
              styles.minOrderChip,
              { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
            ]}
          >
            <ThemedText variant="caption" style={{ color: theme.colors.text }}>
              Min{' '}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                ₹{store.minOrderInPaise / 100}
              </ThemedText>
            </ThemedText>
          </View>

          {store.hasFreeDelivery && (
            <View
              style={[
                styles.freeChip,
                {
                  backgroundColor: theme.colors.successSurface,
                  borderColor: theme.colors.successBorder,
                },
              ]}
            >
              <ThemedText variant="captionStrong" style={{ color: theme.colors.primaryHover }}>
                Free delivery
              </ThemedText>
            </View>
          )}

          {store.isNew && (
            <ThemedText variant="caption" color="textSecondary">
              Reviews unlock at{' '}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                5 ratings
              </ThemedText>
            </ThemedText>
          )}
        </View>
      </View>

      {/* Bookmark — absolute top-right */}
      <TouchableOpacity
        onPress={() => onToggleBookmark(store.id)}
        activeOpacity={0.7}
        style={[
          styles.bookmark,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Icon icon={Heart} size={14} color={store.isBookmarked ? 'danger' : 'textSecondary'} fill={store.isBookmarked ? theme.colors.danger : 'transparent'} />
      </TouchableOpacity>

      {/* Rating pill — absolute bottom-right, clear of bookmark */}
      {!store.isNew && store.rating !== null && (
        <View style={[styles.ratingPill, { backgroundColor: ratingBg }]}>
          <Icon icon={Star} size={9} color="surface" fill={theme.colors.surface} />
          <ThemedText variant="captionStrong" style={{ color: ratingTextColor, fontSize: 11 }}>
            {store.rating.toFixed(1)}
          </ThemedText>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  thumb: {
    width: 88,
    height: 88,
    borderRadius: 12,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbEmoji: {
    fontSize: 36,
  },
  fallbackLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sponsoredTag: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    // Right padding clears the absolute bookmark button (28px wide + 12px inset)
    paddingRight: 36,
  },
  name: {
    flex: 1,
    fontSize: 15,
    letterSpacing: -0.01,
  },
  ratingPill: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  newBadge: {
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    flexShrink: 0,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 2,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    marginTop: 2,
  },
  minOrderChip: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  freeChip: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  bookmark: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

});

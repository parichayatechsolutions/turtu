import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Clock, ChevronRight, MapPin, Camera } from '@/icons';
import { useTheme } from '@/theme';
import type { StoreDetail, StoreTimingStatus } from '@/features/local-stores/types';

type StoreIdentityCardProps = {
  store: StoreDetail;
  onPressHours: () => void;
  onPressPhotos: () => void;
};

export function StoreIdentityCard({ store, onPressHours, onPressPhotos }: StoreIdentityCardProps) {
  const theme = useTheme();

  const { status, todayOpen, todayClose, closesInMinutes, todayDayName, quickInfo } = store;

  /* Timing block variant */
  const isClosing = status === 'closing';
  const isClosed = status === 'closed';

  const timingBg = isClosed
    ? theme.colors.dangerSurface
    : isClosing
      ? theme.colors.warningSurface
      : theme.colors.successSurface;

  const timingBorder = isClosed
    ? theme.colors.dangerBorder
    : isClosing
      ? theme.colors.warningBorder
      : theme.colors.successBorder;

  const timingIconBg = isClosed
    ? theme.colors.danger
    : isClosing
      ? theme.colors.warning
      : theme.colors.primary;

  const timingTextColor = isClosed
    ? theme.colors.danger
    : isClosing
      ? theme.colors.warning
      : theme.palette.pine;

  /* Readable close countdown */
  const h = Math.floor(closesInMinutes / 60);
  const m = closesInMinutes % 60;
  const closesInStr = h > 0 ? `${h}h ${m}m` : `${m}m`;

  const timingStatusLabel = isClosed
    ? `Closed · Opens ${todayOpen}`
    : isClosing
      ? `Closing soon — ${todayClose}`
      : `Open until ${todayClose} today`;

  const timingSubLabel = isClosed ? (
    <ThemedText style={[styles.timingSub, { color: timingTextColor }]}>
      Tap for weekly hours
    </ThemedText>
  ) : (
    <ThemedText style={[styles.timingSub, { color: timingTextColor }]}>
      Closes in <ThemedText style={[styles.timingSub, { color: timingTextColor, fontWeight: '700' }]}>{closesInStr}</ThemedText> · Tap for weekly hours
    </ThemedText>
  );

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          ...theme.shadows.card,
          elevation: 0,
          borderColor: theme.colors.border,
        },
      ]}
    >
      {/* Name + rating pill */}
      <View style={styles.row1}>
        <View style={styles.nameWrap}>
          <ThemedText
            variant="h1"
            style={[styles.storeName, { fontFamily: theme.fontFamilies.display }]}
          >
            {store.name}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.catLabel}>
            {store.tags}
          </ThemedText>
        </View>

        <View style={[styles.ratingPill, { backgroundColor: theme.colors.primary }]}>
          <View style={styles.ratingTopRow}>
            <Icon icon={Star} size={11} color="textOnDark" fill={theme.colors.textOnDark} />
            <ThemedText
              variant="captionStrong"
              style={[styles.ratingNum, { color: theme.colors.textOnDark }]}
            >
              {store.rating.toFixed(1)}
            </ThemedText>
          </View>
          <ThemedText
            style={[styles.ratingCount, { color: theme.colors.textOnDark }]}
          >
            {store.reviewCount.toLocaleString('en-IN')} reviews
          </ThemedText>
        </View>
      </View>

      {/* Today timing — tappable to open weekly schedule sheet */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPressHours}
        style={[
          styles.timingBlock,
          { backgroundColor: timingBg, borderColor: timingBorder },
        ]}
      >
        <View style={[styles.timingIcon, { backgroundColor: timingIconBg }]}>
          <Icon icon={Clock} size={16} color="textOnDark" />
        </View>

        <View style={styles.timingText}>
          <ThemedText
            variant="bodyStrong"
            style={[styles.timingStatus, { color: timingTextColor }]}
          >
            {timingStatusLabel}
          </ThemedText>
          {timingSubLabel}
        </View>

        <Icon icon={ChevronRight} size={14} color={isClosed ? 'danger' : isClosing ? 'warning' : 'primary'} />
      </TouchableOpacity>

      {/* Meta strip: delivery / min order / delivery fee */}
      <View style={[styles.metaStrip, { borderTopColor: theme.colors.border }]}>
        <View style={styles.metaCell}>
          <ThemedText style={[styles.metaLabel, { color: theme.colors.textMuted }]}>
            DELIVERY
          </ThemedText>
          <ThemedText variant="bodyStrong" style={[styles.metaValue, { color: theme.colors.text }]}>
            {quickInfo.deliveryMinutes} min
          </ThemedText>
        </View>

        <View style={[styles.metaCell, styles.metaCellBorder, { borderLeftColor: theme.colors.border }]}>
          <ThemedText style={[styles.metaLabel, { color: theme.colors.textMuted }]}>
            MIN ORDER
          </ThemedText>
          <ThemedText variant="bodyStrong" style={[styles.metaValue, { color: theme.colors.text }]}>
            ₹{quickInfo.minOrderInPaise / 100}
          </ThemedText>
        </View>

        <View style={[styles.metaCell, styles.metaCellBorder, { borderLeftColor: theme.colors.border }]}>
          <ThemedText style={[styles.metaLabel, { color: theme.colors.textMuted }]}>
            DELIVERY FEE
          </ThemedText>
          <ThemedText
            variant="bodyStrong"
            style={[
              styles.metaValue,
              { color: quickInfo.hasFreeDelivery ? theme.colors.primary : theme.colors.text },
            ]}
          >
            {quickInfo.hasFreeDelivery ? 'FREE' : '₹40'}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 18,
    padding: 16,
    elevation: 0,
    borderWidth: 1,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  nameWrap: {
    flex: 1,
    minWidth: 0,
  },
  storeName: {
    fontSize: 22,
    letterSpacing: -0.01,
    marginBottom: 2,
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  ratingPill: {
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    minWidth: 56,
    gap: 1,
  },
  ratingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingNum: {
    fontSize: 13,
  },
  ratingCount: {
    fontSize: 9,
    fontWeight: '600',
    opacity: 0.85,
  },
  timingBlock: {
    marginTop: 4,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timingIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  timingText: {
    flex: 1,
  },
  timingStatus: {
    fontSize: 13,
    lineHeight: 18,
  },
  timingSub: {
    fontSize: 10.5,
    opacity: 0.85,
    marginTop: 1,
  },
  metaStrip: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
  metaCell: {
    flex: 1,
    alignItems: 'center',
  },
  metaCellBorder: {
    borderLeftWidth: 1,
  },
  metaLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.06,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  metaValue: {
    fontSize: 12,
  },
});

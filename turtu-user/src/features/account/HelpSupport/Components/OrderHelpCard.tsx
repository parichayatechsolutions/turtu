import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import type { RecentOrder } from '@/features/account/HelpSupport/Types';

type OrderHelpCardProps = {
  order: RecentOrder;
  onPress: (order: RecentOrder) => void;
};

export function OrderHelpCard({ order, onPress }: OrderHelpCardProps) {
  const theme = useTheme();
  const isLive = order.status === 'LIVE';
  const merchantDisplay = order.merchantNames.join(' + ');

  const typeLabel =
    order.type === 'multi-store'
      ? `${order.merchantNames.length}-store live order`
      : order.type === 'food'
        ? 'Food · Delivered'
        : 'Grocery · Delivered';

  return (
    <Pressable
      onPress={() => onPress(order)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse },
        pressed && styles.cardPressed,
      ]}
      accessibilityLabel={`Help with order ${order.id}`}
      accessibilityRole="button"
    >
      <View
        style={[
          styles.iconWrap,
          isLive ? { backgroundColor: theme.palette.frost } : { backgroundColor: theme.palette.codBg },
        ]}
      >
        <ThemedText variant="body" style={styles.emoji}>{isLive ? '🛍' : '🍔'}</ThemedText>
        {isLive && <View style={[styles.liveDot, { backgroundColor: theme.palette.forest, borderColor: theme.palette.white }]} />}
      </View>

      <View style={styles.info}>
        <View style={styles.vertRow}>
          <ThemedText variant="caption" color="textSecondary" style={styles.vertLabel}>
            {typeLabel}
          </ThemedText>
          <View
            style={[
              styles.statusBadge,
              isLive
                ? { backgroundColor: theme.palette.frost }
                : { backgroundColor: theme.palette.paper },
            ]}
          >
            <ThemedText
              variant="label"
              style={[
                styles.statusText,
                { color: isLive ? theme.palette.pine : theme.palette.slate },
              ]}
            >
              {isLive
                ? `${order.liveCount ?? ''} LIVE`
                : 'YESTERDAY'}
            </ThemedText>
          </View>
        </View>

        <ThemedText
          variant="smallStrong"
          color="text"
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.name}
        >
          {merchantDisplay}
        </ThemedText>

        <ThemedText variant="captionStrong" color="textSecondary">
          #{order.id} · {order.amountDisplay} ·{' '}
          <ThemedText variant="captionStrong" color="text">
            {order.timeDisplay}
          </ThemedText>
        </ThemedText>
      </View>

      <Icon icon={ChevronRight} color={theme.palette.slate} size={14} strokeWidth={2.4} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    shadowOpacity: 0.08,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  liveDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderWidth: 2,
    borderRadius: 5,
  },
  emoji: {
    fontSize: 18,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  vertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  vertLabel: {
    fontSize: 9,
  },
  statusBadge: {
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  statusText: {
    fontSize: 9,
  },
  name: {
    marginBottom: 2,
  },
});

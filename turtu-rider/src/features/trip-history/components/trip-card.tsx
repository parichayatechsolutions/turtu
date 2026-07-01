import React from 'react';
import { StyleSheet, View, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, UtensilsCrossed, ShoppingCart, Package, Store } from '@/icons';
import type { TripItem } from '../types';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface TripCardProps {
  trip: TripItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function TripCard({ trip, isExpanded, onToggleExpand }: TripCardProps) {
  const theme = useTheme();

  const handlePress = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggleExpand();
  };

  const getGradientColors = (): [string, string] => {
    switch (trip.category) {
      case 'food':
        return ['#E8612C', '#C94A1B'];
      case 'grocery':
        return [theme.palette.forest, theme.palette.pine];
      case 'parcel':
        return ['#3A6EA5', '#2A5280'];
      case 'store':
        return ['#8B5C9E', '#6B4080'];
      default:
        return [theme.palette.forest, theme.palette.pine];
    }
  };

  const renderIcon = () => {
    switch (trip.category) {
      case 'food':
        return <Icon icon={UtensilsCrossed} size="md" color="primaryOn" />;
      case 'grocery':
        return <Icon icon={ShoppingCart} size="md" color="primaryOn" />;
      case 'parcel':
        return <Icon icon={Package} size="md" color="primaryOn" />;
      case 'store':
        return <Icon icon={Store} size="md" color="primaryOn" />;
      default:
        return <Icon icon={Package} size="md" color="primaryOn" />;
    }
  };

  const isCancelled = trip.status === 'cancelled';

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      onPress={handlePress}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.topRow}>
        <LinearGradient colors={getGradientColors()} style={styles.iconBadge}>
          {renderIcon()}
        </LinearGradient>

        <View style={styles.infoCol}>
          <ThemedText variant="bodyStrong" numberOfLines={1} style={{ color: theme.colors.text }}>
            {trip.merchantName}
          </ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 2 }}>
            {trip.orderId} · {trip.category}
          </ThemedText>
        </View>

        <View style={styles.rightCol}>
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 15 }}>
            {trip.earningsStr}
          </ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 2 }}>
            {trip.timeStr}
          </ThemedText>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: isCancelled
                  ? theme.palette.dangerSurface
                  : theme.colors.successSurface,
              },
            ]}
          >
            <ThemedText
              variant="caption"
              style={{
                fontSize: 9.5,
                fontWeight: '700',
                color: isCancelled ? theme.colors.danger : theme.colors.success,
              }}
            >
              {isCancelled ? 'Cancelled' : 'Delivered'}
            </ThemedText>
          </View>
        </View>
      </View>

      {isExpanded && (
        <View style={styles.detailWrap}>
          <View style={[styles.divider, { backgroundColor: theme.colors.divider }]} />

          {/* Route timeline */}
          <View style={styles.routeRow}>
            <View style={styles.railCol}>
              <View style={[styles.dot, { backgroundColor: theme.palette.amber }]} />
              <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
              <View style={[styles.dot, { backgroundColor: theme.palette.forest }]} />
            </View>
            <View style={styles.routeBody}>
              <ThemedText variant="caption" style={styles.roleText}>
                PICKUP
              </ThemedText>
              <ThemedText variant="smallStrong" style={{ color: theme.colors.text, marginBottom: 8 }}>
                {trip.merchantName}
              </ThemedText>
              <ThemedText variant="caption" style={styles.roleText}>
                DROP
              </ThemedText>
              <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
                {trip.dropAddress}
              </ThemedText>
            </View>
          </View>

          {/* Stats grid */}
          <View style={styles.statsRow}>
            <View style={[styles.statBox, { backgroundColor: theme.colors.background }]}>
              <ThemedText variant="smallStrong" style={styles.statVal}>
                {trip.distanceStr}
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 9.5 }}>
                Distance
              </ThemedText>
            </View>
            <View style={[styles.statBox, { backgroundColor: theme.colors.background }]}>
              <ThemedText variant="smallStrong" style={styles.statVal}>
                {trip.durationStr}
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 9.5 }}>
                Time
              </ThemedText>
            </View>
            <View style={[styles.statBox, { backgroundColor: theme.colors.background }]}>
              <ThemedText variant="smallStrong" style={styles.statVal}>
                {trip.itemsCountStr}
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 9.5 }}>
                Items
              </ThemedText>
            </View>
            <View style={[styles.statBox, { backgroundColor: theme.colors.background }]}>
              <ThemedText variant="smallStrong" style={styles.statVal}>
                {trip.earningsStr}
              </ThemedText>
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 9.5 }}>
                Earned
              </ThemedText>
            </View>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 13,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    flex: 1,
  },
  rightCol: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: 7,
    borderRadius: 999,
    marginTop: 4,
  },
  detailWrap: {
    marginTop: 12,
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  routeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  railCol: {
    alignItems: 'center',
    paddingTop: 3,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  line: {
    width: 2,
    flex: 1,
    minHeight: 16,
    marginVertical: 2,
  },
  routeBody: {
    flex: 1,
  },
  roleText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#5C8198',
    textTransform: 'uppercase',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    borderRadius: 9,
    padding: 8,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 12.5,
  },
});

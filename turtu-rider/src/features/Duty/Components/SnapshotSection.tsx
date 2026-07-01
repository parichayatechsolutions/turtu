import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, Clock, Truck, RefreshCw } from '@/icons';
import { useTheme, palette, radii } from '@/theme';
import { fontFamilies } from '@/theme/typography';

type Props = {
  earnedStr: string;
  tripsStr: string;
  onlineTimeStr: string;
  isError: boolean;
  isOnline: boolean;
  onRetry: () => void;
};

export function SnapshotSection({ earnedStr, tripsStr, onlineTimeStr, isError, isOnline, onRetry }: Props) {
  const theme = useTheme();
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <View>
      {/* Section header */}
      <View style={styles.sectionHeader}>
        <Text variant="labelStrong" color="text" style={styles.sectionTitle}>TODAY{'\''}S EARNINGS</Text>
        <Text variant="label" color="textSecondary" style={styles.dateLabel}>{today}</Text>
      </View>

      {/* Grid */}
      <View style={styles.grid}>
        {/* Hero earnings card */}
        <View style={[styles.heroCard, { backgroundColor: palette.midnight }]}>
          {/* Amber glow orb */}
          <View style={styles.heroGlowOrb} pointerEvents="none" />
          <Text variant="labelStrong" style={styles.heroLabel}>EARNED TODAY</Text>
          <View style={styles.heroValueRow}>
            <Text style={styles.heroCurrency}>₹</Text>
            <Text style={styles.heroValue}>{earnedStr}</Text>
          </View>
          {isError ? (
            <TouchableOpacity style={styles.retryRow} onPress={onRetry} activeOpacity={0.7}>
              <Icon icon={RefreshCw} size="xs" color="textOnDark" />
              <Text variant="bodySmall" style={styles.retryText}>Tap to retry</Text>
            </TouchableOpacity>
          ) : isOnline ? (
            <Text variant="bodySmall" style={styles.heroSub}>
              Across <Text variant="bodySmallStrong" style={[styles.strongText, { color: palette.white }]}>{tripsStr} trips</Text> today
            </Text>
          ) : (
            <Text variant="bodySmall" style={styles.heroSub}>Go online to start earning</Text>
          )}
        </View>

        {/* Trips card */}
        <View style={[styles.statCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <View style={[styles.statIco, { backgroundColor: palette.frost }]}>
            <Icon icon={Truck} size="sm" color="primary" strokeWidth={1.75} />
          </View>
          <Text variant="heroTitle" style={[styles.statNum, { color: theme.colors.text }]}>
            {tripsStr}
          </Text>
          <Text variant="caption" style={[styles.statLbl, { color: theme.colors.textSecondary }]}>Trips today</Text>
        </View>

        {/* Online time card */}
        <View style={[styles.statCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <View style={[styles.statIco, { backgroundColor: palette.frost }]}>
            <Icon icon={Clock} size="sm" color="primary" strokeWidth={1.75} />
          </View>
          <Text variant="heroTitle" style={[styles.statNum, { color: theme.colors.text }]}>
            {onlineTimeStr}
          </Text>
          <Text variant="caption" style={[styles.statLbl, { color: theme.colors.textSecondary }]}>Online time</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  sectionTitle: {},
  dateLabel: { textTransform: 'none', letterSpacing: 0 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11 },

  heroCard: {
    width: '100%',
    borderRadius: radii.cardLg,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  heroGlowOrb: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: palette.amberAlpha25,
  },
  heroLabel: {
    color: palette.whiteOverlay85,
  },
  heroValueRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 },
  heroCurrency: {
    color: palette.amber,
    fontFamily: fontFamilies.body,
    fontSize: 24,
    paddingTop: 4,
  },
  heroValue: {
    color: palette.amber,
    fontFamily: fontFamilies.display,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.36,
  },
  heroSub: { color: palette.whiteOverlay85, marginTop: 4 },
  retryRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  retryText: { color: palette.whiteOverlay85 },
  strongText: { color: palette.white },

  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radii.cardLg,
    padding: 15,
    minWidth: '45%',
  },
  statIco: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  statNum: {
    color: palette.midnight,
  },
  statLbl: { marginTop: 1 },
});

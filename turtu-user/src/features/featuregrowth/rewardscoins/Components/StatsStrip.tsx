import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { GoldCoinMini } from './CoinMini';
import { type ActivityItem } from '@/features/featuregrowth/Types';

interface StatsStripProps {
  onStatPress: () => void;
  activities: ActivityItem[];
}

export function StatsStrip({ onStatPress, activities }: StatsStripProps) {
  const theme = useTheme();

  // Sum of credit transactions
  const earned = activities
    .filter((a) => a.type === 'credit')
    .reduce((sum, a) => sum + a.amount, 0);

  // Sum of debit transactions
  const spent = activities
    .filter((a) => a.type === 'debit')
    .reduce((sum, a) => sum + a.amount, 0);

  // Derived savings: ₹342 starting base + ₹1 saved per 10 coins spent
  const saved = Math.round(342 + spent * 0.1);

  return (
    <View
      style={[
        styles.statsCard,
        {
          backgroundColor: theme.colors.surface,
          marginHorizontal: theme.spacing.lg,
          borderRadius: theme.radii.cardLg,
          paddingVertical: pickAndDropSize.cardPadding,
          ...theme.shadows.card,
          marginBottom: pickAndDropSize.cardPadding,
        },
      ]}
    >
      <TouchableOpacity onPress={onStatPress} activeOpacity={0.7} style={styles.statCell}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <ThemedText variant="h3" style={{ color: theme.colors.success }}>
            + {earned.toLocaleString()}
          </ThemedText>
          <GoldCoinMini size={14} />
        </View>
        <ThemedText variant="microStrong" color="textSecondary" style={{ marginTop: 2 }}>
          EARNED
        </ThemedText>
        <ThemedText variant="micro" color="textMuted">
          THIS MONTH
        </ThemedText>
      </TouchableOpacity>

      <View style={[styles.statDivider, { backgroundColor: theme.colors.border }]} />

      <TouchableOpacity onPress={onStatPress} activeOpacity={0.7} style={styles.statCell}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <ThemedText variant="h3" style={{ color: theme.colors.steel }}>
            - {spent.toLocaleString()}
          </ThemedText>
          <GoldCoinMini size={14} />
        </View>
        <ThemedText variant="microStrong" color="textSecondary" style={{ marginTop: 2 }}>
          SPENT
        </ThemedText>
        <ThemedText variant="micro" color="textMuted">
          THIS MONTH
        </ThemedText>
      </TouchableOpacity>

      <View style={[styles.statDivider, { backgroundColor: theme.colors.border }]} />

      <TouchableOpacity onPress={onStatPress} activeOpacity={0.7} style={styles.statCell}>
        <ThemedText variant="h3" style={{ color: theme.palette.gold }}>
          ₹{saved.toLocaleString()}
        </ThemedText>
        <ThemedText variant="microStrong" color="textSecondary" style={{ marginTop: 2 }}>
          SAVED
        </ThemedText>
        <ThemedText variant="micro" color="textMuted">
          LIFETIME
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  stylesStatsCard: {
    // Left for documentation
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  statDivider: {
    width: 1,
    height: 32,
  },
});

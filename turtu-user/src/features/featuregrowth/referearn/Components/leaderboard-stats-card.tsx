import { View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import type { LeaderboardStats } from '../types/leaderboard';

interface LeaderboardStatsCardProps {
  stats?: LeaderboardStats;
  onTierPress: () => void;
}

export function LeaderboardStatsCard({ stats, onTierPress }: LeaderboardStatsCardProps) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
      <View style={styles.cell}>
        <ThemedText style={[styles.statNum, { color: theme.palette.gold }]}>
          {stats?.totalReferrals ?? '-'}
        </ThemedText>
        <ThemedText style={styles.statLabel}>REFERRALS</ThemedText>
      </View>

      <View style={[styles.cell, { borderLeftColor: theme.colors.divider, borderLeftWidth: 1 }]}>
        <ThemedText style={[styles.statNum, { color: theme.palette.forest }]}>
          {stats ? `₹${stats.earnedInPaise / 100}` : '-'}
        </ThemedText>
        <ThemedText style={styles.statLabel}>EARNED</ThemedText>
      </View>

      <View style={[styles.cell, { borderLeftColor: theme.colors.divider, borderLeftWidth: 1 }]}>
        <Pressable onPress={onTierPress} style={styles.tierBadgeWrap}>
          <LinearGradient
            colors={
              stats?.tier === 'gold'
                ? [theme.palette.amber, theme.palette.gold]
                : stats?.tier === 'bronze'
                  ? ['#C9A87C', '#8B7355']
                  : [theme.palette.mist, theme.palette.slate] // silver default
            }
            style={styles.tierBadgeBg}
          >
            <ThemedText style={styles.tierBadgeText}>
              {stats?.tier === 'gold' ? '🥇 GOLD' : stats?.tier === 'bronze' ? '🥉 BRONZE' : '🥈 SILVER'}
            </ThemedText>
          </LinearGradient>
        </Pressable>
        <ThemedText style={[styles.statLabel, { marginTop: 6 }]}>TIER</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 14,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    flexDirection: 'row',
    elevation: 4,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    zIndex: 5,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  statNum: {
    fontFamily: 'Fraunces',
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 26,
  },
  statLabel: {
    fontSize: 9.5,
    color: '#5C8198', // slate
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: 0.4,
  },
  tierBadgeWrap: {
    height: 26,
    justifyContent: 'center',
  },
  tierBadgeBg: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 100,
  },
  tierBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});

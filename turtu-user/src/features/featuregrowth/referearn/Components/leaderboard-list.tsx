import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { LeaderboardEntry } from '../types/leaderboard';

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
  onPressProfile: (id: string) => void;
}

export function LeaderboardList({ entries, onPressProfile }: LeaderboardListProps) {
  const theme = useTheme();

  // Show only rank 4 and below
  const listEntries = entries.filter((e) => e.rank > 3).sort((a, b) => a.rank - b.rank);

  if (listEntries.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>Full ranking</ThemedText>
        <ThemedText style={styles.headerSub}>5 below podium</ThemedText>
      </View>
      
      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        {listEntries.map((entry, index) => {
          const isYou = entry.isCurrentUser;
          const isLast = index === listEntries.length - 1;

          // Same gradient logic as podium for avatar
          const getAvatarGradient = (colorClass: string): readonly [string, string, ...string[]] => {
            if (colorClass === 'av-arjun') return [theme.palette.steel, theme.palette.midnight];
            if (colorClass === 'av-riya') return ['#C2B5F4', '#6E5BC5'];
            if (colorClass === 'av-tanvi') return ['#FFE9A8', theme.palette.gold];
            if (colorClass === 'av-akash') return ['#B8C0CC', '#7B8694'];
            if (colorClass === 'av-pooja') return [theme.palette.frost, theme.palette.sage];
            return [theme.palette.steel, theme.palette.midnight];
          };

          return (
            <Pressable 
              key={entry.id}
              style={({ pressed }) => [
                styles.row,
                !isLast && { borderBottomWidth: 1, borderBottomColor: theme.colors.divider },
                pressed && { backgroundColor: theme.palette.paper }
              ]}
              onPress={() => onPressProfile(entry.user.id)}
            >
              {isYou && (
                <LinearGradient
                  colors={['rgba(255,192,31,0.10)', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.youHighlight}
                />
              )}
              {isYou && <View style={[styles.youBorder, { backgroundColor: theme.palette.gold }]} />}

              <ThemedText style={[styles.rank, isYou && { color: theme.palette.gold }]}>
                {entry.rank.toLocaleString('en-IN')}
              </ThemedText>

              <LinearGradient
                colors={getAvatarGradient(entry.user.avatarColorClass)}
                style={styles.avatar}
              >
                <ThemedText style={[
                  styles.avatarText, 
                  { color: ['av-tanvi', 'av-pooja'].includes(entry.user.avatarColorClass) ? theme.palette.midnight : 'white' }
                ]}>
                  {entry.user.avatarInitials}
                </ThemedText>
              </LinearGradient>

              <View style={styles.info}>
                <View style={styles.nameRow}>
                  <ThemedText style={styles.name} numberOfLines={1}>{entry.user.name}</ThemedText>
                  {isYou && (
                    <View style={[styles.youPill, { backgroundColor: theme.palette.gold }]}>
                      <ThemedText style={[styles.youPillText, { color: theme.palette.midnight }]}>YOU</ThemedText>
                    </View>
                  )}
                  <View style={[
                    styles.tierBadge, 
                    entry.tier === 'silver' ? { backgroundColor: 'rgba(184,192,204,0.3)' } : { backgroundColor: 'rgba(201,168,124,0.18)' }
                  ]}>
                    <ThemedText style={[
                      styles.tierBadgeText,
                      { color: entry.tier === 'silver' ? '#7B8694' : '#8B7355' }
                    ]}>
                      {entry.tier === 'silver' ? '🥈 SILVER' : '🥉 BRONZE'}
                    </ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.meta} numberOfLines={1}>
                  <ThemedText style={styles.metaBold}>₹{entry.earnedInPaise / 100}</ThemedText> earned · joined {entry.joinDate}
                </ThemedText>
              </View>

              <View style={styles.refs}>
                <ThemedText style={[styles.refsNum, isYou && { color: theme.palette.gold }]}>
                  {entry.referrals}
                </ThemedText>
                <ThemedText style={styles.refsLabel}>REFS</ThemedText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 8,
    marginTop: 14,
  },
  headerTitle: {
    fontSize: 10.5,
    color: '#5C8198',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  headerSub: {
    fontSize: 10,
    color: '#5C8198',
    fontWeight: '500',
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
    position: 'relative',
  },
  youHighlight: {
    ...StyleSheet.absoluteFillObject,
  },
  youBorder: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  rank: {
    fontFamily: 'Fraunces',
    fontSize: 16,
    fontWeight: '600',
    color: '#5C8198',
    width: 32,
    textAlign: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: 'Fraunces',
    fontSize: 14,
    fontWeight: '600',
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
  },
  youPill: {
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  youPillText: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  tierBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  tierBadgeText: {
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  meta: {
    fontSize: 10.5,
    color: '#5C8198',
  },
  metaBold: {
    fontWeight: '700',
  },
  refs: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  refsNum: {
    fontFamily: 'Fraunces',
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 18,
  },
  refsLabel: {
    fontSize: 9,
    color: '#5C8198',
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 0.4,
  },
});

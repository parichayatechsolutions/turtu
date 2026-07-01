import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { LeaderboardEntry } from '../types/leaderboard';

interface LeaderboardPodiumProps {
  entries: LeaderboardEntry[];
  onPressProfile: (id: string) => void;
}

export function LeaderboardPodium({ entries, onPressProfile }: LeaderboardPodiumProps) {
  const theme = useTheme();
  
  // Need exactly top 3
  const first = entries.find((e) => e.rank === 1);
  const second = entries.find((e) => e.rank === 2);
  const third = entries.find((e) => e.rank === 3);

  if (!first && !second && !third) return null;

  const renderPlace = (entry: LeaderboardEntry | undefined, place: 1 | 2 | 3) => {
    if (!entry) {
      return <View style={styles.placeWrap} />;
    }

    const isFirst = place === 1;
    const isSecond = place === 2;
    const isThird = place === 3;

    // Based on design, avatars have gradient colors defined in HTML classes
    const getAvatarGradient = (colorClass: string): readonly [string, string, ...string[]] => {
      if (colorClass === 'av-karthik') return [theme.palette.amber, theme.palette.gold];
      if (colorClass === 'av-neha') return [theme.palette.sage, theme.palette.forest];
      if (colorClass === 'av-sanjay') return ['#FCE4D6', '#B85450'];
      return [theme.palette.steel, theme.palette.midnight];
    };

    const medalText = isFirst ? '🥇' : isSecond ? '🥈' : '🥉';
    const medalGradient = (isFirst 
      ? [theme.palette.amber, theme.palette.gold] 
      : isSecond 
      ? ['#B8C0CC', '#7B8694'] 
      : ['#C9A87C', '#8B7355']) as readonly [string, string, ...string[]];

    const standGradient = medalGradient; // Stand uses same color scheme as medal
    const standHeight = isFirst ? 70 : isSecond ? 50 : 36;
    const avatarSize = isFirst ? 64 : 52;
    const avatarFontSize = isFirst ? 24 : 20;

    return (
      <Pressable 
        style={styles.placeWrap} 
        onPress={() => onPressProfile(entry.user.id)}
      >
        <View style={styles.avatarWrap}>
          <LinearGradient
            colors={getAvatarGradient(entry.user.avatarColorClass)}
            style={[styles.avatar, { width: avatarSize, height: avatarSize, borderRadius: avatarSize/2 }]}
          >
            <ThemedText style={[styles.avatarText, { fontSize: avatarFontSize, color: isFirst ? theme.palette.midnight : 'white' }]}>
              {entry.user.avatarInitials}
            </ThemedText>
          </LinearGradient>
          <LinearGradient
            colors={medalGradient}
            style={[
              styles.medal, 
              isFirst ? { width: 26, height: 26, right: -2, bottom: -2 } : {}
            ]}
          >
            <ThemedText style={styles.medalIcon}>{medalText}</ThemedText>
          </LinearGradient>
        </View>

        <ThemedText 
          style={[styles.name, isFirst && { fontSize: 13 }]} 
          color="text"
          numberOfLines={1}
        >
          {entry.user.name}
        </ThemedText>
        <ThemedText style={styles.refs} color="warning">
          {entry.referrals} REFS · ₹{entry.earnedInPaise / 100}
        </ThemedText>

        <LinearGradient
          colors={standGradient}
          style={[styles.stand, { height: standHeight }]}
        >
          <ThemedText style={[styles.standNum, isFirst && { fontSize: 28, color: theme.palette.midnight }]}>
            {place}
          </ThemedText>
        </LinearGradient>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle} color="textSecondary">🏆 Top referrers</ThemedText>
        <ThemedText style={styles.headerSub} color="textSecondary">this period</ThemedText>
      </View>
      <LinearGradient
        colors={['#FFF8E1', '#FFFFFF'] as readonly [string, string, ...string[]]}
        locations={[0, 0.7]}
        style={[styles.podiumCard, { shadowColor: theme.palette.midnight }]}
      >
        <LinearGradient
          colors={['rgba(255,192,31,0.25)', 'transparent']}
          style={styles.podiumGlow}
        />
        <View style={styles.podiumRow}>
          <View style={{ flex: 1, alignItems: 'center' }}>
            {renderPlace(second, 2)}
          </View>
          <View style={{ flex: 1.15, alignItems: 'center' }}>
            {renderPlace(first, 1)}
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            {renderPlace(third, 3)}
          </View>
        </View>
      </LinearGradient>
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
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '500',
  },
  podiumCard: {
    marginHorizontal: 16,
    borderRadius: 16,
    paddingTop: 18,
    paddingHorizontal: 12,
    paddingBottom: 12,
    position: 'relative',
    overflow: 'hidden',
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  podiumGlow: {
    position: 'absolute',
    top: 0,
    left: '20%',
    right: '20%',
    height: 100,
    borderBottomLeftRadius: 100,
    borderBottomRightRadius: 100,
  },
  podiumRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 6,
    zIndex: 2,
  },
  placeWrap: {
    width: '100%',
    alignItems: 'center',
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  avatarText: {
    fontFamily: 'Fraunces_600SemiBold',
    fontWeight: '600',
  },
  medal: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  medalIcon: {
    fontSize: 13,
  },
  name: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 2,
  },
  refs: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  stand: {
    marginTop: 8,
    width: '100%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  standNum: {
    fontFamily: 'Fraunces_700Bold',
    fontWeight: '700',
    fontSize: 22,
    color: 'white',
  },
});

import { StyleSheet, View, TouchableOpacity, Platform } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { ArrowUp, ArrowDown } from '@/icons';
import { type ActivityItem } from '@/features/featuregrowth/Types';
import { GoldCoinMini } from './CoinMini';

interface RecentActivityProps {
  activities: ActivityItem[];
  onSeeAllPress: () => void;
}

export function RecentActivity({ activities, onSeeAllPress }: RecentActivityProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeaderRow}>
        <ThemedText variant="labelStrong" color="textSecondary">
          RECENT ACTIVITY
        </ThemedText>
        <TouchableOpacity onPress={onSeeAllPress}>
          <ThemedText variant="microStrong" style={{ color: theme.colors.primary }}>
            SEE ALL
          </ThemedText>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.activityCard,
          {
            backgroundColor: theme.colors.surface,
            marginHorizontal: theme.spacing.lg,
            borderRadius: theme.radii.cardLg,
            ...theme.shadows.card,
          },
        ]}
      >
        {activities.slice(0, 4).map((act, index) => {
          const isEarn = act.type === 'credit';
          return (
            <View
              key={act.id}
              style={[
                styles.activityRow,
                { borderBottomColor: theme.colors.border },
                index === 3 && { borderBottomWidth: 0 },
              ]}
            >
              <View
                style={[
                  styles.activityIconCircle,
                  {
                    backgroundColor: isEarn
                      ? theme.colors.successSurface
                      : theme.colors.dangerSurface,
                  },
                ]}
              >
                {isEarn ? (
                  <ArrowUp size={14} color={theme.colors.success} />
                ) : (
                  <ArrowDown size={14} color={theme.colors.danger} />
                )}
              </View>

              <View style={styles.activityInfo}>
                <ThemedText variant="bodySmallStrong" color="text" numberOfLines={1}>
                  {act.title}
                </ThemedText>
                <ThemedText
                  variant="micro"
                  color="textSecondary"
                  style={{
                    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
                    marginTop: 2,
                  }}
                >
                  {act.date} · {act.meta || (isEarn ? 'EARNED' : 'REDEEMED')}
                </ThemedText>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <ThemedText
                  variant="bodySmallStrong"
                  style={[
                    { fontFamily: 'Fraunces_600SemiBold' },
                    isEarn ? { color: theme.colors.success } : { color: theme.colors.danger },
                  ]}
                >
                  {isEarn ? '+' : '-'} {act.amount.toLocaleString()}
                </ThemedText>
                <GoldCoinMini size={13} />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  activityCard: {
    overflow: 'hidden',
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
  },
  activityIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activityInfo: {
    flex: 1,
  },
});

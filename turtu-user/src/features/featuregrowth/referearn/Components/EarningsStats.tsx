import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useAppSelector } from '@/store/hooks';
import { selectEarned, selectPending, selectInvitedCount } from '@/features/featuregrowth/Store/Selectors';

interface EarningsStatsProps {
  onStatPress: () => void;
}

export function EarningsStats({ onStatPress }: EarningsStatsProps) {
  const theme = useTheme();
  const earned = useAppSelector(selectEarned);
  const pending = useAppSelector(selectPending);
  const invited = useAppSelector(selectInvitedCount);

  return (
    <View style={[styles.container, { marginBottom: pickAndDropSize.cardPadding }]}>
      <ThemedText
        variant="labelStrong"
        color="textSecondary"
        style={[styles.sectionTitle, {
          marginHorizontal: theme.spacing.lg,
          marginBottom: theme.spacing.sm,
        }]}
      >
        YOUR EARNINGS
      </ThemedText>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            marginHorizontal: theme.spacing.lg,
            borderRadius: theme.radii.cardLg,
            paddingVertical: pickAndDropSize.cardPadding,
            paddingHorizontal: theme.spacing.sm,
            ...theme.shadows.card,
          },
        ]}
      >
        {/* Earned */}
        <TouchableOpacity
          onPress={onStatPress}
          activeOpacity={0.7}
          style={styles.cell}
        >
          <ThemedText
            variant="h2"
            style={[styles.num, { color: theme.colors.success, marginBottom: theme.spacing.xs }]}
          >
            ₹{earned}
          </ThemedText>
          <ThemedText variant="microStrong" color="textSecondary">
            Earned
          </ThemedText>
        </TouchableOpacity>

        {/* Divider 1 */}
        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

        {/* Pending */}
        <TouchableOpacity
          onPress={onStatPress}
          activeOpacity={0.7}
          style={styles.cell}
        >
          <ThemedText
            variant="h2"
            style={[styles.num, { color: theme.colors.warning, marginBottom: theme.spacing.xs }]}
          >
            ₹{pending}
          </ThemedText>
          <ThemedText variant="microStrong" color="textSecondary">
            Pending
          </ThemedText>
        </TouchableOpacity>

        {/* Divider 2 */}
        <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

        {/* Friends Invited */}
        <TouchableOpacity
          onPress={onStatPress}
          activeOpacity={0.7}
          style={styles.cell}
        >
          <ThemedText variant="h2" style={[styles.num, { color: theme.colors.text, marginBottom: theme.spacing.xs }]}>
            {invited}
          </ThemedText>
          <ThemedText variant="microStrong" color="textSecondary">
            Invited
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  sectionTitle: {
    fontSize: 10.5,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  num: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 22,
    lineHeight: 26,
  },
  divider: {
    width: 1,
    height: 32,
  },
});

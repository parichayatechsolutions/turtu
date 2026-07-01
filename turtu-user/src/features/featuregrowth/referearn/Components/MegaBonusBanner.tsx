import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, pickAndDropSize } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Star, ChevronRight } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectFriends } from '@/features/featuregrowth/Store/Selectors';

interface MegaBonusBannerProps {
  onPress: () => void;
}

export function MegaBonusBanner({ onPress }: MegaBonusBannerProps) {
  const theme = useTheme();
  const friends = useAppSelector(selectFriends);

  const joinedCount = friends.filter((f) => f.status !== 'invited').length;
  const targetCount = 6;
  const progressPercent = Math.min((joinedCount / targetCount) * 100, 100);
  const remaining = Math.max(targetCount - joinedCount, 0);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        styles.outerContainer,
        {
          marginHorizontal: theme.spacing.lg,
          marginBottom: pickAndDropSize.cardPadding,
          borderRadius: theme.radii.cardLg,
          ...theme.shadows.card,
        },
      ]}
    >
      <LinearGradient
        colors={theme.gradients.heroStrip}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.container,
          {
            borderRadius: theme.radii.cardLg,
            padding: pickAndDropSize.cardPadding,
          },
        ]}
      >
        <View
          style={[
            styles.iconBadge,
            {
              backgroundColor: theme.palette.amber,
              width: pickAndDropSize.icon44,
              height: pickAndDropSize.icon44,
              borderRadius: theme.radii.card,
              marginRight: theme.spacing.md,
            },
          ]}
        >
          <Star size={20} color={theme.palette.midnight} />
        </View>

        <View style={[styles.details, { marginRight: theme.spacing.sm }]}>
          <ThemedText variant="bodySmallStrong" color="textOnDark">
            {remaining > 0
              ? `Refer ${remaining} more for `
              : 'Mega-bonus unlocked! '}
            <ThemedText
              variant="bodySmallStrong"
              style={{ color: theme.palette.amber }}
            >
              ₹500 mega-bonus
            </ThemedText>
          </ThemedText>

          <ThemedText
            variant="micro"
            style={{ color: 'rgba(255, 255, 255, 0.75)', marginTop: 2 }}
          >
            {joinedCount} of {targetCount} friends joined this month
          </ThemedText>

          <View
            style={[
              styles.progressBar,
              { backgroundColor: 'rgba(255, 255, 255, 0.15)' },
            ]}
          >
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${progressPercent}%`,
                  backgroundColor: theme.palette.amber,
                },
              ]}
            />
          </View>

          <ThemedText
            variant="microStrong"
            style={{
              color: theme.palette.amber,
              fontFamily: 'JetBrainsMono_700Bold',
              marginTop: 4,
            }}
          >
            {Math.round(progressPercent)}% · UNLOCKS APR 30
          </ThemedText>
        </View>

        <ChevronRight
          size={16}
          color={theme.palette.amber}
        />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outerContainer: {},
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBadge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  details: {
    flex: 1,
  },
  progressBar: {
    height: 6,
    borderRadius: 100,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 100,
  },
});

/**
 * RestaurantStrip
 *
 * Displays the merchant identity chip at the top of the cart (logo, name,
 * branch, ETA). Long branch names truncate with an ellipsis so the ETA
 * text is always readable on the right.
 */
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type Props = {
  emoji: string;
  restaurantName: string;
  branchName: string;
  etaMinutes: number;
};

export function RestaurantStrip({ emoji, restaurantName, branchName, etaMinutes }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.strip,
        {
          backgroundColor: theme.colors.background,
          borderRadius: theme.radii.card,
        },
      ]}
    >
      <View
        style={[
          styles.logoWrap,
          {
            borderRadius: theme.radii.md,
            backgroundColor: theme.colors.accent + '33', // 20% amber tint
          },
        ]}
      >
        <ThemedText style={styles.logoEmoji}>{emoji}</ThemedText>
      </View>

      <View style={styles.textBlock}>
        <ThemedText variant="bodyStrong" color="text" numberOfLines={1}>
          {restaurantName}
        </ThemedText>

        <View style={styles.metaRow}>
          <ThemedText
            variant="small"
            color="textMuted"
            numberOfLines={1}
            style={styles.branchName}
          >
            {branchName}
          </ThemedText>

          <View
            style={[styles.dot, { backgroundColor: theme.colors.border }]}
          />

          <ThemedText
            variant="small"
            color="textMuted"
            style={styles.eta}
            numberOfLines={1}
          >
            Delivery in{' '}
            <ThemedText variant="small" color="text" style={styles.etaBold}>
              {etaMinutes} min
            </ThemedText>
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
  },
  logoWrap: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  logoEmoji: {
    fontSize: 18,
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  branchName: {
    flexShrink: 1,
    flexGrow: 0,
    minWidth: 0,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 99,
    flexShrink: 0,
  },
  eta: {
    flexShrink: 0,
  },
  etaBold: {
    fontWeight: '700',
  },
});

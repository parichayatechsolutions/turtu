/**
 * BelowMinimumBanner
 *
 * Amber gradient banner shown at the top of the scroll body when the cart
 * subtotal is below the restaurant's minimum order value.
 * Hidden entirely when the minimum is met.
 */
import { View, StyleSheet } from 'react-native';
import { palette } from '@/theme/colors';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle } from '@/icons';
import { useTheme } from '@/theme';

type Props = {
  shortfallRupees: number;
  minimumRupees?: number;
};

export function BelowMinimumBanner({ shortfallRupees, minimumRupees = 99 }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.banner,
        {
          // Amber gradient approximated with a solid amber surface — LinearGradient
          // can be dropped in later without any logic change.
          backgroundColor: theme.colors.accent,
          borderRadius: theme.radii.cardLg,
        },
      ]}
    >
      <View
        style={[
          styles.iconWrap,
          { borderRadius: theme.radii.md, backgroundColor: 'rgba(0,29,47,0.12)' },
        ]}
      >
        <Icon icon={AlertCircle} size="sm" color={palette.midnight} />
      </View>

      <View style={styles.text}>
        <ThemedText variant="bodyStrong" style={styles.title}>
          Add ₹{shortfallRupees} more to checkout
        </ThemedText>
        <ThemedText variant="caption" style={styles.sub}>
          Minimum order value at this restaurant is ₹{minimumRupees}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    marginBottom: 12,
  },
  iconWrap: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  text: {
    flex: 1,
  },
  title: {
    color: palette.midnight,
  },
  sub: {
    color: palette.midnight,
    opacity: 0.8,
    marginTop: 1,
  },
});

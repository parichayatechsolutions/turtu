/**
 * GroceryBelowMinimumBanner
 *
 * Red banner shown when the cart subtotal is below the minimum order value.
 * Matches LB_S03_16_GroceryCart.html reference.
 */
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle } from '@/icons';
import { useTheme, type Theme, spacing, radii } from '@/theme';


type Props = {
  shortfallRupees: number;
  minimumRupees?: number;
};

export function GroceryBelowMinimumBanner({ shortfallRupees, minimumRupees = 99 }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.banner}>
      <View style={styles.iconWrap}>
        <Icon icon={AlertCircle} size="sm" color={theme.colors.textOnDark} />
      </View>

      <View style={styles.text}>
        <ThemedText variant="bodyStrong" style={styles.title}>
          Add ₹{shortfallRupees} more to checkout
        </ThemedText>
        <ThemedText variant="caption" style={styles.sub}>
          Minimum grocery order is <ThemedText style={styles.subBold}>₹{minimumRupees}</ThemedText>
        </ThemedText>
      </View>
    </View>
  );
}

function getStyles(theme: Theme) {
  return StyleSheet.create({
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      padding: spacing.md,
      marginBottom: spacing.md,
      backgroundColor: theme.colors.dangerSurface,
      borderWidth: 1,
      borderColor: theme.colors.dangerBorder,
      borderRadius: 14
    },
    iconWrap: {
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      backgroundColor: theme.colors.danger,
      borderRadius: radii.md
    },
    text: {
      flex: 1
    },
    title: {
      color: theme.colors.danger,
      fontSize: 13,
      fontWeight: '700'
    },
    sub: {
      color: theme.colors.danger,
      opacity: 0.85,
      marginTop: 2,
      fontSize: 11
    },
    subBold: {
      fontWeight: '700',
      color: theme.colors.danger,
      fontSize: 11
    }
  });
}

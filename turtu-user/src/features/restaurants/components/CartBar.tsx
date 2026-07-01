import { Pressable, View, StyleSheet } from 'react-native';
import { palette } from '@/theme/colors';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, ShoppingCart, ChevronRight } from '@/icons';

type Props = {
  count: number;
  total: number;
  onPress: () => void;
};

export function CartBar({ count, total, onPress }: Props) {
  const theme = useTheme();

  if (count === 0) return null;

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.colors.background }]}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.bar,
          {
            backgroundColor: palette.midnight, opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
      <View style={[styles.icon, { backgroundColor: theme.colors.primary }]}>
        <Icon icon={ShoppingCart} size="sm" color={palette.white} />
      </View>

      <View style={styles.flex1}>
        <ThemedText variant="caption" style={{ color: theme.colors.textOverlaySecondary }}>
          {count} item{count === 1 ? '' : 's'}
        </ThemedText>
        <ThemedText variant="bodyStrong" style={{ color: palette.white }}>
          ₹{total}
        </ThemedText>
      </View>

      <Row align="center" gap="xs">
        <ThemedText variant="smallStrong" style={{ color: palette.amber }}>
          View Cart
        </ThemedText>
        <Icon icon={ChevronRight} size="sm" color={palette.amber} />
      </Row>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    zIndex: 25,
  },
  bar: {
    borderRadius: radii.cardLg, padding: spacing.md,
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    shadowColor: palette.midnight, shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4, shadowRadius: 24, elevation: 16,
  },
  icon: { width: 36, height: 36, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  flex1: { flex: 1 },
});

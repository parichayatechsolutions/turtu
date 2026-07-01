import { StyleSheet, View } from 'react-native';
import { Icon, Package } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';

type MultiStopStripProps = {
  dropCount: number;
};

export function MultiStopStrip({ dropCount }: MultiStopStripProps) {
  const theme = useTheme();

  if (dropCount < 2) return null;

  const extraStops = dropCount - 1;
  const extraCharge = extraStops * 15;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.accent }]}>
      <View style={[styles.iconWrapper, { backgroundColor: theme.colors.accentGlow }]}>
        <Icon icon={Package} size="sm" color={theme.colors.secondary} />
      </View>
      <ThemedText variant="small" style={[styles.text, { color: theme.colors.secondary }]}>
        <ThemedText variant="small" style={{ fontWeight: '700', color: theme.colors.secondary }}>
          Multi-stop booking
        </ThemedText>{' '}
        · +₹{extraCharge} for {extraStops} extra stop{extraStops === 1 ? '' : 's'}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconWrapper: {
    width: pickAndDropSize.iconSm,
    height: pickAndDropSize.iconSm,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    fontWeight: '600',
  },
});

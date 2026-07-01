import { StyleSheet, View } from 'react-native';
import { Icon, Check } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';

export function CityNoticeStrip() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.successSurface }]}>
      <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primary }]}>
        <Icon icon={Check} size="sm" color="white" />
      </View>
      <ThemedText variant="small" style={{ color: theme.colors.success, flex: 1, fontWeight: '600' }}>
        <ThemedText variant="small" style={{ color: theme.colors.text, fontWeight: '700' }}>
          Bengaluru only
        </ThemedText>{' '}
        · Intercity coming soon · Up to 3 drops per booking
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
});

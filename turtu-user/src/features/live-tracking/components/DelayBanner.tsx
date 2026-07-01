import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, WifiOff } from '@/icons';
import { palette } from '@/theme/colors';
import { radii, shadows, spacing } from '@/theme/spacing';

type Props = { visible: boolean };

export function DelayBanner({ visible }: Props) {
  if (!visible) return null;

  return (
    <View style={styles.banner}>
      <View style={styles.iconWrap}>
        <Icon icon={WifiOff} size="xs" color={palette.midnight} strokeWidth={2.4} />
      </View>
      <View style={styles.text}>
        <ThemedText variant="smallStrong" style={{ color: palette.midnight }}>
          Location updates paused
        </ThemedText>
        <ThemedText variant="caption" style={{ color: palette.midnight, opacity: 0.75 }}>
          Showing last known position. Reconnecting...
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    bottom: spacing.md, left: spacing.lg, right: spacing.lg,
    backgroundColor: palette.gold,
    borderRadius: radii.card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    zIndex: 6,
    ...shadows.amber,
  },
  iconWrap: {
    width: 28, height: 28,
    backgroundColor: palette.mapInkOverlay,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  text: { flex: 1 },
});

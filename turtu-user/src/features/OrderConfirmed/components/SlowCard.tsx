import { Pressable, StyleSheet, View } from 'react-native';
import { palette } from '@/theme/colors';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, Clock } from '@/icons';

type Props = {
  onContactSupport: () => void;
};

export function SlowCard({ onContactSupport }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.warningSurface,
          borderColor: palette.warningBorder,
        },
      ]}
    >
      <Row align="flex-start" gap="sm">
        <View style={[styles.iconBox, { backgroundColor: palette.gold }]}>
          <Icon icon={Clock} size="sm" color={palette.white} strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="smallStrong" style={styles.title}>
            Restaurant taking longer than usual
          </ThemedText>
          <ThemedText variant="small" style={styles.sub}>
            It's been{' '}
            <ThemedText variant="smallStrong" style={styles.sub}>8 minutes</ThemedText>. We'll auto-cancel and refund in{' '}
            <ThemedText variant="smallStrong" style={styles.sub}>2 minutes</ThemedText> if there's no response.
          </ThemedText>
          <Pressable
            onPress={onContactSupport}
            style={({ pressed }) => [
              styles.supportBtn,
              { backgroundColor: palette.gold, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <ThemedText variant="smallStrong" style={{ color: palette.white }}>
              Contact Support
            </ThemedText>
          </Pressable>
        </View>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radii.card,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  iconBox: {
    width: 32, height: 32,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  title: {
    color: palette.brownAlert,
    marginBottom: spacing.xs,
  },
  sub: {
    color: palette.brownAlert,
    lineHeight: 18,
  },
  supportBtn: {
    alignSelf: 'flex-start',
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginTop: spacing.sm,
  },
});

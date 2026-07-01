import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import { Icon, XCircle } from '@/icons';

type Props = {
  restaurantName: string;
  refundAmount: number;
  onChooseAlternative: () => void;
  onViewRefund: () => void;
};

export function RejectedCard({ restaurantName, refundAmount, onChooseAlternative, onViewRefund }: Props) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.dangerSurface,
          borderColor: theme.colors.dangerBorder,
        },
      ]}
    >
      <Row align="flex-start" gap="sm">
        <View style={[styles.iconBox, { backgroundColor: theme.colors.danger }]}>
          <Icon icon={XCircle} size="sm" color={theme.palette.white} strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="smallStrong" style={{ color: theme.colors.danger, marginBottom: spacing.xs }}>
            Order cancelled by restaurant
          </ThemedText>
          <ThemedText variant="small" style={{ color: theme.colors.danger, lineHeight: 18, marginBottom: spacing.md }}>
            Sorry, {restaurantName} couldn't accept your order. Your{' '}
            <ThemedText variant="smallStrong" style={{ color: theme.colors.danger }}>
              refund of ₹{refundAmount.toLocaleString('en-IN')}
            </ThemedText>{' '}
            has been initiated and will reflect in 5–7 business days.
          </ThemedText>
          <Row gap="sm">
            <Pressable
              onPress={onChooseAlternative}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: theme.colors.danger, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.palette.white }}>
                Choose Alternative
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={onViewRefund}
              style={({ pressed }) => [
                styles.btn,
                styles.btnSecondary,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.dangerBorder,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.colors.danger }}>
                View Refund
              </ThemedText>
            </Pressable>
          </Row>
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
    width: 36, height: 36,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  btn: {
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  btnSecondary: {
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
});

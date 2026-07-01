import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, XCircle } from '@/icons';
import { palette } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';
import { useTheme } from '@/theme';

type Props = {
  restaurantName: string;
  refundAmount: number;
  onChooseAlternative: () => void;
  onViewRefund: () => void;
};

export function CancelledCard({ restaurantName, refundAmount, onChooseAlternative, onViewRefund }: Props) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder }]}>
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: palette.danger }]}>
          <Icon icon={XCircle} size="sm" color={palette.white} strokeWidth={2.4} />
        </View>
        <View style={styles.textBlock}>
          <ThemedText variant="bodyStrong" style={{ color: palette.danger }}>
            Order cancelled by restaurant
          </ThemedText>
          <ThemedText variant="small" style={{ color: palette.danger, lineHeight: 20 }}>
            {restaurantName} couldn't fulfil your order. Your{' '}
            <ThemedText variant="smallStrong" style={{ color: palette.danger }}>
              refund of ₹{refundAmount.toLocaleString('en-IN')}
            </ThemedText>
            {' '}has been initiated and will reflect in 5–7 business days.
          </ThemedText>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable onPress={onChooseAlternative} style={({ pressed }) => [styles.btn, { backgroundColor: palette.danger }, pressed && { opacity: 0.85 }]}>
          <ThemedText variant="smallStrong" style={{ color: palette.white }}>Choose Alternative</ThemedText>
        </Pressable>
        <Pressable onPress={onViewRefund} style={({ pressed }) => [styles.btn, styles.btnSecondary, { backgroundColor: palette.white, borderColor: theme.colors.dangerBorder }, pressed && { opacity: 0.85 }]}>
          <ThemedText variant="smallStrong" style={{ color: palette.danger }}>View Refund</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:    { borderRadius: radii.cardLg, padding: spacing.md, marginTop: spacing.md, borderWidth: 1, gap: spacing.md },
  row:     { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  iconBox: { width: 36, height: 36, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  textBlock: { flex: 1, gap: spacing.xs },
  actions: { flexDirection: 'row', gap: spacing.sm },
  btn:     { flex: 1, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: radii.md },
  btnSecondary: { borderWidth: 1 },
});

import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';

type Props = {
  amount: number;
};

export function CashbackCard({ amount }: Props) {
  const theme = useTheme();

  return (
    <LinearGradient
      colors={[theme.palette.amber, theme.palette.gold]}
      style={[styles.card, { ...theme.shadows.amber }]}
    >
      <View pointerEvents="none" style={styles.orbTopRight} />
      <View pointerEvents="none" style={styles.orbBottomLeft} />

      <Row align="center" gap="md" style={{ position: 'relative', zIndex: 2 }}>
        <View style={styles.iconBox}>
          <ThemedText style={{ fontSize: 32 }}>🎁</ThemedText>
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText
            variant="h2"
            style={{ color: theme.palette.midnight, fontSize: 18, lineHeight: 22 }}
          >
            ₹{amount} cashback unlocked!
          </ThemedText>
          <ThemedText variant="small" style={{ color: theme.palette.midnight, opacity: 0.85, lineHeight: 18, marginTop: 4 }}>
            First order bonus added to your{' '}
            <ThemedText variant="smallStrong" style={{ color: theme.palette.midnight }}>Turtu Wallet</ThemedText>.
            {' '}Use it on your next order.
          </ThemedText>
        </View>
        <ThemedText
          variant="h1"
          style={{ color: theme.palette.midnight, fontSize: 22, flexShrink: 0 }}
        >
          +₹{amount}
        </ThemedText>
      </Row>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: spacing.lg,
    marginTop: spacing.md,
    overflow: 'hidden',
    position: 'relative',
  },
  orbTopRight: {
    position: 'absolute',
    top: -30, right: -30,
    width: 110, height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  orbBottomLeft: {
    position: 'absolute',
    bottom: -20, left: -20,
    width: 80, height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0,29,47,0.05)',
  },
  iconBox: {
    width: 56, height: 56,
    borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(0,29,47,0.15)',
    flexShrink: 0,
  },
});

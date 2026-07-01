import { View, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type StickyFooterProps = {
  insets: { bottom: number };
  grandTotal: number;
  totalStores: number;
  paymentMethodLabel: string;
  isProcessing: boolean;
  isSuccess: boolean;
  onPlaceOrder: () => void;
};

const fmt = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

export function StickyFooter({
  insets,
  grandTotal,
  totalStores,
  paymentMethodLabel,
  isProcessing,
  isSuccess,
  onPlaceOrder,
}: StickyFooterProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.stickyBottom,
        {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          paddingBottom: Math.max(insets.bottom, 24),
          ...theme.shadows.sheet,
        },
      ]}
    >
      <View style={styles.stickyInfo}>
        <ThemedText variant="micro" color="textSecondary" style={styles.stickyLabel}>
          TOTAL
        </ThemedText>
        <ThemedText style={[styles.stickyTotal, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          {fmt(grandTotal)}
        </ThemedText>
        <ThemedText variant="micro" color="textSecondary" style={styles.stickySub}>
          <ThemedText variant="microStrong" color="text">{totalStores}</ThemedText>
          {' deliveries · '}
          {paymentMethodLabel}
        </ThemedText>
      </View>

      <Pressable
        onPress={onPlaceOrder}
        disabled={isProcessing || isSuccess}
        style={({ pressed }) => [
          styles.placeOrderBtn,
          {
            backgroundColor: isSuccess ? theme.palette.forest : isProcessing ? theme.colors.steel : theme.colors.text,
            opacity: pressed && !isProcessing && !isSuccess ? 0.96 : 1,
            transform: [{ scale: pressed && !isProcessing && !isSuccess ? 0.98 : 1 }],
          },
        ]}
      >
        {isProcessing && <ActivityIndicator color="white" size="small" />}
        {(!isProcessing || isSuccess) && (
          <>
            <ThemedText style={styles.placeOrderLabel}>
              {isSuccess ? 'ORDER PLACED!' : 'PLACE ORDER'}
            </ThemedText>
            {isSuccess && <Icon icon={ChevronRight} size={16} color="white" strokeWidth={2.5} />}
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    zIndex: 10,
  },
  stickyInfo: {
    flexShrink: 0,
  },
  stickyLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
  },
  stickyTotal: {
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 26,
    marginVertical: 1,
  },
  stickySub: {
    marginTop: 2,
  },
  placeOrderBtn: {
    flex: 1,
    height: 50,
    borderRadius: radii.cardMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 4,
  },
  placeOrderLabel: {
    color: 'white',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});

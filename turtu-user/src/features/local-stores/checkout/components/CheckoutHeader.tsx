import { View, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type CheckoutHeaderProps = {
  insets: { top: number };
  totalStores: number;
  totalItems: number;
  grandTotal: number;
};

export function CheckoutHeader({ insets, totalStores, totalItems, grandTotal }: CheckoutHeaderProps) {
  const theme = useTheme();
  const router = useRouter();

  const fmt = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

  return (
    <View
      style={[
        styles.topNav,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
          paddingTop: insets.top + 12,
        },
      ]}
    >
      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [
          styles.iconBtn,
          {
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
        accessibilityLabel="Go back"
      >
        <Icon icon={ArrowLeft} size="sm" color="text" strokeWidth={2.5} />
      </Pressable>

      <View style={styles.navText}>
        <ThemedText style={[styles.navTitle, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          Checkout
        </ThemedText>
        <ThemedText variant="micro" color="textSecondary" style={styles.navSub}>
          <ThemedText variant="microStrong" color="text">{totalStores}</ThemedText>
          {' stores · '}
          {totalItems} items · <ThemedText variant="microStrong" color="text">{fmt(grandTotal)}</ThemedText>
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    zIndex: 5,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: radii.cardMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    flexShrink: 0,
  },
  navText: {
    flex: 1,
    minWidth: 0,
  },
  navTitle: {
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  navSub: {
    marginTop: 2,
  },
});

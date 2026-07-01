import { View, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Home, ChevronRight, Store } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { LocalStoreCartAddress } from '@/features/local-stores/types/cart-types';

type AddressCardProps = {
  address: LocalStoreCartAddress;
  totalStores: number;
  onPress: () => void;
};

export function AddressCard({ address, totalStores, onPress }: AddressCardProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.sectionTitle}>
        <ThemedText style={[styles.sectionTitleText, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, color: theme.palette.forest }}>Single</ThemedText> delivery address
        </ThemedText>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
        <Pressable
          style={({ pressed }) => [
            styles.addrRow,
            pressed && { opacity: 0.7 },
          ]}
          onPress={onPress}
        >
          <View style={[styles.addrIcon, { backgroundColor: theme.colors.text }]}>
            <Icon icon={Home} size={16} color={theme.palette.amber} strokeWidth={2.4} />
          </View>
          <View style={styles.addrText}>
            <View style={[styles.addrTag, { backgroundColor: theme.palette.frost }]}>
              <ThemedText style={[styles.addrTagText, { color: theme.palette.pine }]}>
                HOME · DEFAULT
              </ThemedText>
            </View>
            <ThemedText variant="smallStrong" color="text" style={styles.addrLine}>
              {address.line1}
            </ThemedText>
            <ThemedText variant="micro" color="textSecondary" style={styles.addrSub}>
              {address.line2}
            </ThemedText>
          </View>
          <Icon icon={ChevronRight} size={14} color={theme.colors.textSecondary} strokeWidth={2.4} style={styles.addrArrow} />
        </Pressable>

        <View style={[styles.addrMetaRow, { borderTopColor: theme.colors.border }]}>
          <Icon icon={Store} size={12} color={theme.colors.textSecondary} strokeWidth={2.4} />
          <ThemedText variant="micro" color="textSecondary">
            One address · <ThemedText variant="microStrong" color="text">{totalStores} separate deliveries</ThemedText> · Each store's own partner
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.cardLg,
    padding: spacing.md,
  },
  addrRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  addrIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  addrText: {
    flex: 1,
    minWidth: 0,
  },
  addrTag: {
    borderRadius: radii.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  addrTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  addrLine: {
    marginBottom: 1,
  },
  addrSub: {
    lineHeight: 16,
  },
  addrArrow: {
    flexShrink: 0,
    marginTop: 6,
  },
  addrMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderStyle: 'dashed',
  },
});

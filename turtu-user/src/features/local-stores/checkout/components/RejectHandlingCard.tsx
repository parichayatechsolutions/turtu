import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, RotateCw } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

type RejectHandlingCardProps = {
  highlighted?: boolean;
};

export function RejectHandlingCard({ highlighted }: RejectHandlingCardProps) {
  const theme = useTheme();

  return (
    <View style={[
      styles.card, 
      { backgroundColor: theme.palette.frost, borderColor: theme.palette.sage },
      highlighted && { borderColor: theme.palette.forest, borderWidth: 2 } // Mock highlight
    ]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.palette.forest }]}>
        <Icon icon={RotateCw} size={20} color="white" strokeWidth={2.2} />
      </View>
      <View style={styles.textWrap}>
        <ThemedText style={[styles.title, { fontFamily: theme.fontFamilies.display, color: theme.palette.pine }]}>
          If a store rejects your order
        </ThemedText>
        <ThemedText style={[styles.desc, { color: theme.palette.pine }]}>
          That store's items are <ThemedText style={{ fontWeight: '700', color: theme.palette.pine }}>refunded automatically</ThemedText> · Other stores proceed normally with their own delivery. You'll only pay for what's accepted.
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderRadius: radii.cardLg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
    marginBottom: 4,
  },
  desc: {
    fontSize: 11,
    opacity: 0.9,
    lineHeight: 16,
  },
});

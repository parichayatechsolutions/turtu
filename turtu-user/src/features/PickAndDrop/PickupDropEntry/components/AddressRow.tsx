import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Icon, Edit3, X, MapPin, Plus, AlertCircle } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import type { ContactAddress } from '@/features/PickAndDrop/types';

type AddressRowProps = {
  address?: ContactAddress;
  type: 'pickup' | 'drop' | 'empty';
  index?: number;
  onEdit?: () => void;
  onRemove?: () => void;
  onPress?: () => void;
  isError?: boolean;
};

export function AddressRow({
  address,
  type,
  index = 0,
  onEdit,
  onRemove,
  onPress,
  isError,
}: AddressRowProps) {
  const theme = useTheme();

  if (type === 'empty') {
    return (
      <TouchableOpacity
        style={[styles.container, styles.emptyContainer, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
        activeOpacity={0.7}
        onPress={onPress}
      >
        <View style={[styles.pin, styles.emptyPin, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
          <Icon icon={Plus} size="sm" color="textSecondary" />
        </View>
        <View style={styles.content}>
          <ThemedText variant="bodyStrong">Where should we drop?</ThemedText>
          <ThemedText variant="small" color="textSecondary">
            Enter receiver name, phone and address
          </ThemedText>
        </View>
      </TouchableOpacity>
    );
  }

  if (!address) return null;

  let pinStyle = {};
  let pinContent = null;
  let labelBadgeStyle = {};

  if (type === 'pickup') {
    pinStyle = { backgroundColor: theme.colors.successSurface };
    pinContent = <Icon icon={MapPin} size="sm" color="primary" />;
  } else {
    if (index === 0) {
      pinStyle = { backgroundColor: theme.colors.dangerSurface };
      pinContent = <ThemedText style={{ color: theme.colors.danger, fontWeight: '700' }}>1</ThemedText>;
      labelBadgeStyle = { backgroundColor: theme.colors.danger };
    } else if (index === 1) {
      pinStyle = { backgroundColor: theme.colors.warningSurface };
      pinContent = <ThemedText style={{ color: theme.colors.warning, fontWeight: '700' }}>2</ThemedText>;
      labelBadgeStyle = { backgroundColor: theme.colors.warning, color: theme.colors.text };
    } else {
      pinStyle = { backgroundColor: theme.colors.infoSurface };
      pinContent = <ThemedText style={{ color: theme.colors.info, fontWeight: '700' }}>3</ThemedText>;
      labelBadgeStyle = { backgroundColor: theme.colors.info };
    }
  }

  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.7} onPress={onPress}>
      <View style={[styles.pin, pinStyle]}>
        {pinContent}
      </View>
      <View style={styles.content}>
        <View style={styles.row1}>
          <ThemedText variant="bodyStrong">{isError ? 'Self' : address.name}</ThemedText>
          {type === 'drop' && (
            <View style={[styles.dropBadge, labelBadgeStyle]}>
              <ThemedText style={{ fontSize: 9, fontWeight: '700', color: index === 1 ? theme.colors.text : 'white' }}>
                DROP {index + 1}
              </ThemedText>
            </View>
          )}
        </View>
        <ThemedText variant="small" color="textSecondary" style={styles.phone}>
          {address.phone}
        </ThemedText>
        <ThemedText variant="small" color="textSecondary" style={styles.place}>
          {(isError || address.label) && (
            <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
              {isError ? 'Same as Pickup' : address.label} ·{' '}
            </ThemedText>
          )}
          {address.placeRaw}
        </ThemedText>

        {isError && (
          <View style={[styles.errorBox, { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder, paddingLeft: spacing.lg }]}>
            <Icon icon={AlertCircle} size={18} color={theme.colors.danger} />
            <ThemedText variant="smallStrong" style={{ color: theme.colors.danger, flex: 1 }}>
              Drop address can't be same as pickup. Pick a different location.
            </ThemedText>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        {onEdit && (
          <TouchableOpacity style={styles.actionBtn} onPress={onEdit}>
            <Icon icon={Edit3} size="sm" color="textSecondary" />
          </TouchableOpacity>
        )}
        {onRemove && (
          <TouchableOpacity style={styles.actionBtn} onPress={onRemove}>
            <Icon icon={X} size="sm" color="textSecondary" />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
  },
  emptyContainer: {
    padding: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderStyle: 'dashed',
  },
  pin: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.iconXl,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyPin: {
    borderWidth: pickAndDropSize.borderWidthThick,
    borderStyle: 'dashed',
  },
  content: {
    flex: 1,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: pickAndDropSize.gapXs,
  },
  phone: {
    marginBottom: pickAndDropSize.gapXxs,
  },
  place: {
    lineHeight: 18,
  },
  dropBadge: {
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    paddingVertical: pickAndDropSize.pillPaddingV,
    borderRadius: radii.xs,
  },
  errorBox: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapXs,
  },
  actionBtn: {
    width: pickAndDropSize.iconMd,
    height: pickAndDropSize.iconMd,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.sm,
  },
});

import { Modal, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Icon, X, MapPin, ChevronRight } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import type { ContactAddress } from '@/features/PickAndDrop/types';

type SwapSheetProps = {
  visible: boolean;
  drops: ContactAddress[];
  onClose: () => void;
  onSelectDrop: (index: number) => void;
};

export function SwapSheet({ visible, drops, onClose, onSelectDrop }: SwapSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]} activeOpacity={1} onPress={onClose}>
        <TouchableWithoutFeedback>
          <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

            <View style={styles.header}>
              <ThemedText variant="h2">Swap pickup with</ThemedText>
              <TouchableOpacity style={[styles.closeBtn, { backgroundColor: theme.colors.surface }]} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </TouchableOpacity>
            </View>

            <ThemedText variant="body" color="textSecondary" style={styles.desc}>
              You have multiple drop locations. Choose which one you want to make the pickup location.
            </ThemedText>

            {drops.map((drop, i) => {
              let pinStyle = {};
              let pinContent = null;

              if (i === 0) {
                pinStyle = { backgroundColor: theme.colors.dangerSurface };
                pinContent = <ThemedText style={{ color: theme.colors.danger, fontWeight: '700' }}>1</ThemedText>;
              } else if (i === 1) {
                pinStyle = { backgroundColor: theme.colors.warningSurface };
                pinContent = <ThemedText style={{ color: theme.colors.warning, fontWeight: '700' }}>2</ThemedText>;
              } else {
                pinStyle = { backgroundColor: theme.colors.infoSurface };
                pinContent = <ThemedText style={{ color: theme.colors.info, fontWeight: '700' }}>3</ThemedText>;
              }

              return (
                <TouchableOpacity
                  key={`swap-drop-${i}`}
                  style={[styles.contactRow, { borderBottomColor: theme.colors.divider }]}
                  onPress={() => onSelectDrop(i)}
                >
                  <View style={[styles.pin, pinStyle]}>
                    {pinContent}
                  </View>
                  <View style={styles.contactInfo}>
                    <ThemedText variant="bodyStrong">{drop.name}</ThemedText>
                    <ThemedText variant="small" color="textSecondary">
                      {drop.placeRaw.split(',')[0]}
                    </ThemedText>
                  </View>
                  <Icon icon={ChevronRight} size="sm" color="textSecondary" />
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    maxHeight: '80%',
  },
  handle: {
    width: pickAndDropSize.iconXl,
    height: spacing.xs,
    borderRadius: radii.xxs,
    alignSelf: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  desc: {
    marginBottom: spacing.lg,
  },
  closeBtn: {
    width: spacing['3xl'],
    height: spacing['3xl'],
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: pickAndDropSize.borderWidthThin,
  },
  pin: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.iconXl,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
});

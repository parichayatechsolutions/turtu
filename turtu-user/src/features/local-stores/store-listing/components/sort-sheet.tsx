import { Modal, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Stack, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme } from '@/theme';
import type { SortKey } from '@/features/local-stores/types';

type SortOption = {
  key: SortKey;
  title: string;
  sub: string;
};

const SORT_OPTIONS: SortOption[] = [
  { key: 'relevance', title: 'Relevance', sub: 'Best match for you · Default' },
  { key: 'distance', title: 'Distance', sub: 'Nearest first' },
  { key: 'rating', title: 'Rating', sub: 'Highest rated first' },
  { key: 'time', title: 'Delivery time', sub: 'Fastest delivery first' },
  { key: 'min-order', title: 'Minimum order', sub: 'Lowest minimum first' },
];

type SortSheetProps = {
  visible: boolean;
  selected: SortKey;
  onSelect: (key: SortKey) => void;
  onClose: () => void;
};

export function SortSheet({ visible, selected, onSelect, onClose }: SortSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.flex1} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

          <Row align="center" justify="space-between" style={styles.header}>
            <ThemedText variant="h3">Sort by</ThemedText>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
            >
              <Icon icon={X} size="sm" color="textSecondary" />
            </TouchableOpacity>
          </Row>

          <Stack gap="xs" style={styles.list}>
            {SORT_OPTIONS.map((opt) => {
              const isSelected = opt.key === selected;
              return (
                <TouchableOpacity
                  key={opt.key}
                  activeOpacity={0.7}
                  onPress={() => { onSelect(opt.key); onClose(); }}
                  style={[
                    styles.optionRow,
                    {
                      borderRadius: theme.radii.card,
                      backgroundColor: isSelected
                        ? theme.colors.successSurface
                        : 'transparent',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                        backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
                      },
                    ]}
                  >
                    {isSelected && (
                      <View style={[styles.radioInner, { backgroundColor: theme.colors.surface }]} />
                    )}
                  </View>
                  <View style={styles.flex1}>
                    <ThemedText
                      variant="bodyStrong"
                      style={{ color: isSelected ? theme.colors.primaryHover : theme.colors.text }}
                    >
                      {opt.title}
                    </ThemedText>
                    <ThemedText
                      variant="caption"
                      style={{ color: isSelected ? theme.colors.primaryHover : theme.colors.textSecondary }}
                    >
                      {opt.sub}
                    </ThemedText>
                  </View>
                </TouchableOpacity>
              );
            })}
          </Stack>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    justifyContent: 'flex-end',
  },
  flex1: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 32,
    maxHeight: '70%',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

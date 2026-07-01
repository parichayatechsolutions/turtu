import { Modal, ScrollView, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme } from '@/theme';
import type { ActiveFilters } from '@/features/local-stores/types';

type FilterSection = {
  title: string;
  chips: { key: keyof ActiveFilters; label: string }[];
};

const FILTER_SECTIONS: FilterSection[] = [
  {
    title: 'Availability',
    chips: [
      { key: 'openNow', label: 'Open now' },
      { key: 'openLate', label: 'Open late' },
      { key: 'openWeekend', label: 'Open weekends' },
    ],
  },
  {
    title: 'Quality',
    chips: [
      { key: 'rating4Plus', label: '4+ rating' },
      { key: 'rating45Plus', label: '4.5+ rating' },
      { key: 'trustedStore', label: 'Trusted store' },
    ],
  },
  {
    title: 'Delivery',
    chips: [
      { key: 'freeDelivery', label: 'Free delivery' },
      { key: 'under30Min', label: 'Under 30 min' },
      { key: 'walkingDistance', label: 'Walking distance' },
    ],
  },
  {
    title: 'Min order',
    chips: [
      { key: 'minOrderAny', label: 'Any' },
      { key: 'minOrderUnder100', label: 'Under ₹100' },
      { key: 'minOrderUnder200', label: 'Under ₹200' },
    ],
  },
];

type FilterSheetProps = {
  visible: boolean;
  filters: ActiveFilters;
  onToggle: (key: keyof ActiveFilters, value: boolean) => void;
  onClear: () => void;
  onApply: () => void;
  onClose: () => void;
};

export function FilterSheet({
  visible,
  filters,
  onToggle,
  onClear,
  onApply,
  onClose,
}: FilterSheetProps) {
  const theme = useTheme();

  const activeCount = FILTER_SECTIONS.flatMap((s) => s.chips).filter(
    ({ key }) => filters[key] as boolean,
  ).length;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.flex1} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

          <Row align="center" justify="space-between" style={styles.header}>
            <ThemedText variant="h3">Filters</ThemedText>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]}
            >
              <Icon icon={X} size="sm" color="textSecondary" />
            </TouchableOpacity>
          </Row>

          <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
            {FILTER_SECTIONS.map((section) => (
              <View key={section.title} style={styles.section}>
                <ThemedText variant="label" color="textSecondary" style={styles.sectionLabel}>
                  {section.title}
                </ThemedText>
                <View style={styles.chipWrap}>
                  {section.chips.map(({ key, label }) => {
                    const isOn = filters[key] as boolean;
                    return (
                      <TouchableOpacity
                        key={key}
                        activeOpacity={0.75}
                        onPress={() => onToggle(key, !isOn)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: isOn
                              ? theme.colors.secondary
                              : theme.colors.surface,
                            borderColor: isOn
                              ? theme.colors.secondary
                              : theme.colors.border,
                          },
                        ]}
                      >
                        {isOn && (
                          <ThemedText
                            variant="captionStrong"
                            style={{ color: theme.colors.accent }}
                          >
                            ✓{' '}
                          </ThemedText>
                        )}
                        <ThemedText
                          variant="captionStrong"
                          style={{
                            color: isOn ? theme.colors.textOnDark : theme.colors.text,
                          }}
                        >
                          {label}
                        </ThemedText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Action row */}
          <Row
            gap="sm"
            style={[styles.actionRow, { borderTopColor: theme.colors.border }]}
          >
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onClear}
              style={[
                styles.actionBtn,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderWidth: 1.5 },
              ]}
            >
              <ThemedText variant="labelStrong" style={{ color: theme.colors.text }}>
                Clear all
              </ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onApply}
              style={[styles.actionBtn, { backgroundColor: theme.colors.secondary, ...theme.shadows.dark }]}
            >
              <ThemedText variant="labelStrong" style={{ color: theme.colors.textOnDark }}>
                Apply{activeCount > 0 ? ` (${activeCount})` : ''}
              </ThemedText>
            </TouchableOpacity>
          </Row>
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
  flex1: { flex: 1 },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '75%',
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
    paddingTop: 14,
    paddingBottom: 14,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 12,
  },
  sectionLabel: {
    marginBottom: 8,
    marginTop: 4,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1.5,
  },
  actionRow: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
    borderTopWidth: 1,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import { ScrollView, TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, SlidersHorizontal, Filter, X } from '@/icons';
import { useTheme } from '@/theme';
import type { ActiveFilters } from '@/features/local-stores/types';

type QuickChipKey = keyof Pick<
  ActiveFilters,
  'openNow' | 'freeDelivery' | 'rating4Plus' | 'sponsored' | 'isNew'
>;

const QUICK_CHIPS: { key: QuickChipKey; label: string }[] = [
  { key: 'openNow', label: 'Open now' },
  { key: 'freeDelivery', label: 'Free delivery' },
  { key: 'rating4Plus', label: '4+ rating' },
  { key: 'sponsored', label: 'Sponsored' },
  { key: 'isNew', label: 'New' },
];

const SORT_LABELS: Record<ActiveFilters['sortBy'], string> = {
  relevance: 'Relevance',
  distance: 'Distance',
  rating: 'Rating',
  time: 'Delivery time',
  'min-order': 'Min order',
};

type FilterStripProps = {
  filters: ActiveFilters;
  onPressSortPill: () => void;
  onToggleChip: (key: keyof ActiveFilters, value: boolean) => void;
  onPressMoreFilters: () => void;
};

export function FilterStrip({
  filters,
  onPressSortPill,
  onToggleChip,
  onPressMoreFilters,
}: FilterStripProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
      ]}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Sort pill */}
        <TouchableOpacity
          onPress={onPressSortPill}
          activeOpacity={0.75}
          style={[styles.sortPill, { backgroundColor: theme.colors.secondary }]}
        >
          <Icon icon={SlidersHorizontal} size={13} color="surface" />
          <ThemedText variant="captionStrong" style={{ color: theme.colors.secondaryOn }}>
            {SORT_LABELS[filters.sortBy]}
          </ThemedText>
        </TouchableOpacity>

        {/* Quick-toggle filter chips */}
        {QUICK_CHIPS.map(({ key, label }) => {
          const isOn = filters[key] as boolean;
          return (
            <TouchableOpacity
              key={key}
              activeOpacity={0.75}
              onPress={() => onToggleChip(key, !isOn)}
              style={[
                styles.chip,
                {
                  backgroundColor: isOn ? theme.colors.secondary : theme.colors.surface,
                  borderColor: isOn ? theme.colors.secondary : theme.colors.border,
                },
              ]}
            >
              {isOn && (
                <ThemedText variant="captionStrong" style={{ color: theme.colors.accent }}>
                  ✓{' '}
                </ThemedText>
              )}
              <ThemedText
                variant="captionStrong"
                style={{ color: isOn ? theme.colors.secondaryOn : theme.colors.text }}
              >
                {label}
              </ThemedText>
              {isOn && <Icon icon={X} size={11} color="surface" style={{ marginLeft: 2 }} />}
            </TouchableOpacity>
          );
        })}

        {/* More filters button */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={onPressMoreFilters}
          style={[styles.chip, { backgroundColor: theme.colors.surfaceMuted, borderColor: 'transparent' }]}
        >
          <Icon icon={Filter} size={12} color="textSecondary" />
          <ThemedText variant="captionStrong" color="textSecondary">
            More
          </ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
  },
  scroll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sortPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexShrink: 0,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1.5,
    flexShrink: 0,
  },
});

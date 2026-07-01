import React from 'react';
import { ScrollView, TouchableOpacity, StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import type { TripCategoryFilter } from '../types';

interface TripFilterChipsProps {
  selectedCategory: TripCategoryFilter;
  onSelectCategory: (category: TripCategoryFilter) => void;
}

type FilterOption = {
  key: TripCategoryFilter;
  label: string;
  emoji?: string;
};

const FILTERS: FilterOption[] = [
  { key: 'all', label: 'All' },
  { key: 'food', label: 'Food', emoji: '🍔' },
  { key: 'grocery', label: 'Grocery', emoji: '🛒' },
  { key: 'parcel', label: 'Parcel', emoji: '📦' },
  { key: 'store', label: 'Stores', emoji: '🏬' },
];

export function TripFilterChips({ selectedCategory, onSelectCategory }: TripFilterChipsProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {FILTERS.map((item) => {
          const isSelected = selectedCategory === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.65}
              hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
              onPress={() => onSelectCategory(item.key)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              <ThemedText
                variant="smallStrong"
                style={{
                  color: isSelected ? theme.colors.primaryOn : theme.colors.textSecondary,
                  fontSize: 12.5,
                }}
              >
                {item.emoji ? `${item.emoji} ${item.label}` : item.label}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

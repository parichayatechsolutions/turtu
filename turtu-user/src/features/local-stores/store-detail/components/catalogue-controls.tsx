import { View, StyleSheet } from 'react-native';
import { TouchableOpacity, ScrollView } from 'react-native-gesture-handler';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { StoreProduct } from '@/features/local-stores/types';

export type CatalogueControlsProps = {
  storeName: string;
  productCategories: string[];
  products: StoreProduct[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  onPressSearch: () => void;
  catLabels: Record<string, string>;
};

export function CatalogueControls({
  storeName,
  productCategories,
  products,
  activeCategory,
  setActiveCategory,
  onPressSearch,
  catLabels,
}: CatalogueControlsProps) {
  const theme = useTheme();

  return (
    <View style={[styles.controls, { backgroundColor: theme.colors.background }]}>
      {/* Search bar */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPressSearch}
        style={[
          styles.searchBar,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Icon icon={Search} size={14} color="textSecondary" />
        <ThemedText variant="caption" color="textSecondary" style={styles.searchText}>
          Search in <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{storeName}</ThemedText>...
        </ThemedText>
      </TouchableOpacity>

      {/* Category pill row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.pillsRow, { paddingHorizontal: spacing.lg }]}
      >
        {productCategories.map((cat) => {
          const isActive = cat === activeCategory;
          const count = cat === 'all' ? products.length : products.filter((p) => p.category === cat).length;
          return (
            <TouchableOpacity
              key={cat}
              activeOpacity={0.75}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.pill,
                isActive
                  ? { backgroundColor: theme.colors.secondary, borderColor: theme.colors.secondary }
                  : { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
              ]}
            >
              <ThemedText
                variant="labelStrong"
                style={[
                  styles.pillText,
                  { color: isActive ? theme.colors.textOnDark : theme.colors.text },
                ]}
              >
                {catLabels[cat] ?? cat}
              </ThemedText>
              <View
                style={[
                  styles.pillCount,
                  {
                    backgroundColor: isActive
                      ? theme.palette.amberAlpha25
                      : theme.palette.midnightAlpha10,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.pillCountText,
                    { color: isActive ? theme.colors.accent : theme.colors.textSecondary },
                  ]}
                >
                  {count}
                </ThemedText>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
  },
  searchBar: {
    marginHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1.5,
    borderRadius: radii.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
  },
  searchText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '500',
  },
  pillsRow: {
    gap: spacing.sm,
    paddingBottom: spacing.xs,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1.5,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs, // Reduced to decrease height
    flexShrink: 0,
  },
  pillText: {
    fontSize: 11.5,
  },
  pillCount: {
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  pillCountText: {
    fontSize: 9,
    fontWeight: '700',
  },
});

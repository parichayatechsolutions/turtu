import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize } from '@/theme';
import { Icon, Check } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSelectedCategory } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { setCategory } from '@/features/PickAndDrop/ItemTypeValue/store/ItemTypeValueSlice';
import { useToast } from '@/components/ui/toast';
import type { ItemCategory } from '@/features/PickAndDrop/types';

import { Image } from 'expo-image';

export const ITEM_CATEGORIES: ItemCategory[] = [
  { id: 'documents', image: require('@assets/images/categories/documents.png'), name: 'Documents' },
  { id: 'electronics', image: require('@assets/images/categories/electronics.png'), name: 'Electronics' },
  { id: 'clothes', image: require('@assets/images/categories/clothes.png'), name: 'Clothes' },
  { id: 'food', image: require('@assets/images/categories/food.png'), name: 'Food' },
  { id: 'gift', image: require('@assets/images/categories/gift.png'), name: 'Gift' },
  { id: 'medicine', image: require('@assets/images/categories/medicine.png'), name: 'Medicine' },
  { id: 'glass', image: require('@assets/images/categories/glass.png'), name: 'Glass' },
  { id: 'books', image: require('@assets/images/categories/books.png'), name: 'Books' },
  { id: 'other', image: require('@assets/images/categories/other.png'), name: 'Other' },
];

export function ItemCategoryGrid() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const selectedCategory = useAppSelector(selectSelectedCategory);
  const toast = useToast();

  const handleSelect = (category: ItemCategory) => {
    dispatch(setCategory(category.id));
    toast.show(`${category.name} selected`, 'info');
  };

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          What <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>type</ThemedText> of item?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXs }}>
          Helps us route to the right partner and recommend handling
        </ThemedText>
      </View>

      <View style={styles.grid}>
        {ITEM_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;

          return (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.8}
              onPress={() => handleSelect(cat)}
              style={[
                styles.tile,
                { backgroundColor: theme.colors.background },
                isSelected && {
                  backgroundColor: theme.colors.surfaceMuted, // or a gradient
                  borderColor: theme.colors.primary,
                  ...shadows.cardMd
                }
              ]}
            >
              {isSelected && (
                <View style={[styles.checkBadge, { backgroundColor: theme.colors.primary }]}>
                  <Icon icon={Check} size={10} color="background" strokeWidth={3.5} />
                </View>
              )}
              <View style={styles.imageBox}>
                <Image source={cat.image} style={styles.categoryImage} contentFit="contain" />
              </View>
              <ThemedText
                variant="captionStrong"
                style={[
                  styles.name,
                  { color: isSelected ? theme.colors.primary : theme.colors.text }
                ]}
              >
                {cat.name}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tile: {
    width: '31%', // close to 3 per row with gap
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: 'transparent',
    borderRadius: radii.card,
    paddingVertical: pickAndDropSize.cardPaddingSmall,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  checkBadge: {
    position: 'absolute',
    top: pickAndDropSize.gapXs,
    right: pickAndDropSize.gapXs,
    width: 16,
    height: 16,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageBox: {
    width: spacing['15'], // 60px
    height: spacing['15'], // 60px
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    textAlign: 'center',
  },
});

import { View, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Stack, Row } from '@/components/layout';
import { GroceryCategory } from '@/features/grocery/types/index';

interface GroceryCategoriesProps {
  categories: GroceryCategory[];
  onCategoryPress: (category: GroceryCategory) => void;
}

export function GroceryCategories({ categories, onCategoryPress }: GroceryCategoriesProps) {
  const theme = useTheme();

  return (
    <Stack gap="md">
      <Row justify="space-between" align="center" style={{ paddingHorizontal: theme.spacing.lg }}>
        <ThemedText variant="h3">
          Shop by <ThemedText variant="h3" style={{ color: theme.colors.primary, fontFamily: theme.typography.displayItalic.fontFamily }}>category</ThemedText>
        </ThemedText>
      </Row>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, marginHorizontal: -4 }}>
        {categories.map((cat, index) => {
          // If it's Holi Specials, we show a 'NEW' badge
          const isNew = cat.isNew;
          
          return (
            <View key={cat.id} style={{ width: '25%', padding: 4 }}>
              <Pressable
                onPress={() => onCategoryPress(cat)}
                style={({ pressed }) => ({
                  backgroundColor: theme.colors.surface,
                  borderRadius: 14,
                  paddingVertical: 4,
                  paddingHorizontal: 6,
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: 92,
                  gap: 4,
                  shadowColor: theme.colors.text,
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.04,
                  shadowRadius: 6,
                  elevation: 2,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                  position: 'relative'
                })}
              >
                {isNew && (
                  <View style={{ position: 'absolute', top: 4, right: 4, backgroundColor: theme.colors.danger, paddingHorizontal: 4, paddingVertical: 1, borderRadius: 4, zIndex: 2 }}>
                    <ThemedText variant="labelStrong" color="textOnDark" style={{ fontSize: 8 }}>NEW</ThemedText>
                  </View>
                )}
                <Image 
                  source={cat.imageUrl} 
                  style={{ width: 64, height: 64, marginTop: -4, marginBottom: -4, transform: [{ scale: 1.15 }] }} 
                  contentFit="contain" 
                />
                <ThemedText variant="captionStrong" style={{ lineHeight: 12, textAlign: 'center' }} numberOfLines={2}>
                  {cat.name}
                </ThemedText>
              </Pressable>
            </View>
          );
        })}
      </View>
    </Stack>
  );
}

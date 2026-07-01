import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectActiveCuisine } from '@/features/restaurants/store/selectors';
import { setCuisine } from '@/features/restaurants/store/restaurants-slice';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, radii, spacing } from '@/theme';
import { Image } from 'expo-image';

const cuisines = [
  { id: 'all', label: 'All', image: null },
  { id: 'biryani', label: 'Biryani', image: require('@assets/images/icons/icon_biryani_1779952764064.png') },
  { id: 'pizza', label: 'Pizza', image: require('@assets/images/icons/icon_pizza_1779952783630.png') },
  { id: 'chinese', label: 'Chinese', image: require('@assets/images/icons/icon_chinese_1779952801657.png') },
  { id: 'north-indian', label: 'North Indian', image: require('@assets/images/icons/icon_north_indian_1779952819687.png') },
  { id: 'south-indian', label: 'South Indian', image: require('@assets/images/icons/icon_south_indian_1779952847283.png') },
  { id: 'burgers', label: 'Burgers', image: require('@assets/images/icons/icon_burgers_1779952879459.png') },
  { id: 'bakery', label: 'Bakery', image: require('@assets/images/icons/icon_bakery_1779952895868.png') },
  { id: 'desserts', label: 'Desserts', image: require('@assets/images/icons/icon_desserts_1779952917146.png') },
];

export function CuisineRow() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const activeId = useAppSelector(selectActiveCuisine);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.sm }}
      style={{ marginTop: theme.spacing.xs }}
    >
      {cuisines.map((c) => {
        const isActive = c.id === activeId;
        return (
          <TouchableOpacity
            key={c.id}
            onPress={() => dispatch(setCuisine(c.id))}
            style={[
              styles.chip,
              {
                backgroundColor: isActive ? theme.colors.surfaceActive : theme.colors.surface,
                borderColor: isActive ? theme.colors.surfaceActive : theme.colors.border,
              },
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              {c.image && (
                <Image source={c.image} style={{ width: theme.spacing.xl, height: theme.spacing.xl }} contentFit="contain" />
              )}
              <ThemedText
                variant="smallStrong"
                style={{
                  color: isActive ? theme.colors.textOnActive : theme.colors.textSecondary,
                }}
              >
                {c.label}
              </ThemedText>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1.5,
    borderRadius: radii.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import { View, StyleSheet } from 'react-native';
import { useAppDispatch } from '@/store/hooks';
import { clearFilters } from '@/features/restaurants/store/restaurants-slice';
import { Button } from '@/components/ui/button';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, SearchX, X } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';

export function EmptyState() {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        <Icon icon={SearchX} size="lg" color="textSecondary" />
      </View>
      <ThemedText variant="h2" style={{ marginBottom: theme.spacing.sm, textAlign: 'center' }}>
        No restaurants match
      </ThemedText>
      <ThemedText variant="body" color="textSecondary" style={{ textAlign: 'center', marginBottom: theme.spacing.xl, maxWidth: 280 }}>
        Your filters are too specific. Try removing some to see more options near <ThemedText variant="bodyStrong">Koramangala 1st Block</ThemedText>.
      </ThemedText>
      
      <Button
        title="Clear All Filters"
        onPress={() => dispatch(clearFilters())}
        textColor={theme.colors.textOnActive}
        style={{ backgroundColor: theme.colors.surfaceActive }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing['15'],
    paddingHorizontal: spacing['3xl'],
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderWidth: 1,
    borderRadius: radii.sheet,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
});

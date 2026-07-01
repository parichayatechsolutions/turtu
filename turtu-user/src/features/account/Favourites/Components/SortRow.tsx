import { View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ListFilter } from '@/icons';
import { useTheme } from '@/theme';

type SortRowProps = {
  count: number;
  categoryLabel: string;
  sortLabel: string;
  onSort: () => void;
};

export function SortRow({ count, categoryLabel, sortLabel, onSort }: SortRowProps) {
  const theme = useTheme();

  if (count === 0) return null;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        gap: theme.spacing.md,
      }}
    >
      <ThemedText variant="small" color="textSecondary" style={{ flex: 1 }}>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
          {count} {categoryLabel}
        </ThemedText>
        {' · sorted by '}
        <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
          {sortLabel}
        </ThemedText>
      </ThemedText>

      <Pressable
        onPress={onSort}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.xs,
          backgroundColor: theme.colors.surface,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          borderRadius: theme.radii.pill,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Icon icon={ListFilter} size="xs" color={theme.colors.text} />
        <ThemedText
          variant="caption"
          style={{
            color: theme.colors.text,
            fontWeight: '700',
            textTransform: 'none',
            letterSpacing: 0,
          }}
        >
          Sort
        </ThemedText>
      </Pressable>
    </View>
  );
}

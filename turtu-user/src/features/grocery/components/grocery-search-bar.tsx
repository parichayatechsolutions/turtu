import { Pressable, View } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search } from '@/icons';
import { Row } from '@/components/layout';

interface GrocerySearchBarProps {
  onPress: () => void;
}

export function GrocerySearchBar({ onPress }: GrocerySearchBarProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        marginHorizontal: theme.spacing.md,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: 14,
        paddingVertical: 13,
        paddingHorizontal: 16,
        transform: [{ scale: pressed ? 0.98 : 1 }],
        shadowColor: theme.colors.text,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 4,
      })}
    >
      <Row align="center" gap="sm">
        <Icon icon={Search} size="sm" color="textSecondary" />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <ThemedText variant="body" color="textSecondary" style={{ fontSize: 14 }}>Search "amul butter"</ThemedText>
        </View>
      </Row>
    </Pressable>
  );
}

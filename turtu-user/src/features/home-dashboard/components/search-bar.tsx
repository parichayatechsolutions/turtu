import { Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Search, Mic } from '@/icons';
import { useTheme } from '@/theme';

type SearchBarProps = {
  onPress?: () => void;
  placeholder?: string;
};

export function SearchBar({ onPress, placeholder = 'Search for "biryani"' }: SearchBarProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          marginHorizontal: theme.spacing.xl,
          marginTop: theme.spacing.md,
          backgroundColor: theme.colors.surface,
          borderRadius: 14,
          paddingVertical: 14,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.sm,
          transform: pressed ? [{ scale: 0.98 }] : [],
        },
        theme.shadows.lg,
      ]}
    >
      <Icon icon={Search} color="textMuted" size="md" />
      <ThemedText
        variant="body"
        color="textMuted"
        style={{ flex: 1, fontSize: 14 }}
      >
        {placeholder}
      </ThemedText>
      <Icon icon={Mic} color="primary" size="md" />
    </Pressable>
  );
}

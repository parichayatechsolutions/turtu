import { Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.xl,
        paddingTop: theme.spacing.xxl,
        paddingBottom: theme.spacing.md,
      }}
    >
      <ThemedText
        variant="h2"
        style={{ fontSize: 18, letterSpacing: -0.01 }}
      >
        {title}
      </ThemedText>
      {actionLabel ? (
        <Pressable
          onPress={onAction}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: 6 })}
        >
          <ThemedText
            variant="caption"
            style={{
              color: theme.palette.forest,
              fontWeight: '600',
              textTransform: 'none' as const,
            }}
          >
            {actionLabel}
          </ThemedText>
        </Pressable>
      ) : null}
    </View>
  );
}

import { Pressable, type PressableProps } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';

type FilterChipProps = Omit<PressableProps, 'style'> & {
  label: string;
  active?: boolean;
  leftIcon?: LucideIcon;
  leftImage?: number;
};

export function FilterChip({ label, active = false, leftIcon, leftImage, ...rest }: FilterChipProps) {
  const theme = useTheme();
  return (
    <Pressable
      style={({ pressed }) => [
        {
          flexShrink: 0,
          backgroundColor: active ? theme.palette.midnight : theme.colors.surface,
          borderWidth: 1.5,
          borderColor: active ? theme.palette.midnight : theme.colors.border,
          borderRadius: theme.radii.pill,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: 14,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 5,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      {...rest}
    >
      {leftImage ? (
        <Image
          source={leftImage}
          style={{ width: 14, height: 14, marginRight: 2 }}
          contentFit="contain"
        />
      ) : leftIcon ? (
        <Icon icon={leftIcon} color={active ? 'textOnDark' : 'textMuted'} size="xs" />
      ) : null}
      <ThemedText
        variant="caption"
        style={{
          color: active ? theme.colors.textOnDark : theme.colors.textSecondary,
          fontWeight: '600',
          textTransform: 'none' as const,
          letterSpacing: 0,
        }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

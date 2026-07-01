import { Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type GpsDeniedBannerProps = {
  onPress?: () => void;
};

export function GpsDeniedBanner({ onPress }: GpsDeniedBannerProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        marginHorizontal: theme.spacing.xl,
        marginTop: theme.spacing.sm,
        backgroundColor: theme.palette.warningSurface,
        borderWidth: 1,
        borderColor: theme.palette.warningBorder,
        borderRadius: theme.radii.card,
        paddingVertical: theme.spacing.sm + 2,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.sm,
      }}
    >
      <ThemedText variant="body" style={{ color: theme.palette.brownAlert, flex: 1, fontSize: 12, lineHeight: 16 }}>
        <ThemedText variant="bodyStrong" style={{ color: theme.palette.brownAlert, fontSize: 12 }}>
          Location is off.
        </ThemedText>{' '}
        Showing area-based results — set your address for the best experience.
      </ThemedText>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => ({
          opacity: pressed ? 0.6 : 1,
          paddingVertical: 4,
          paddingHorizontal: 8,
        })}
      >
        <ThemedText
          variant="caption"
          style={{
            color: theme.palette.gold,
            fontWeight: '700',
          }}
        >
          Enter
        </ThemedText>
      </Pressable>
    </View>
  );
}

import { useEffect, useRef } from 'react';
import { View, Pressable, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type StatusSegmentsProps = {
  activeStatus: 'all' | 'live' | 'completed';
  liveCount: number;
  onSelect: (status: 'all' | 'live' | 'completed') => void;
};

export function StatusSegments({ activeStatus, liveCount, onSelect }: StatusSegmentsProps) {
  const theme = useTheme();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const segments: { key: 'all' | 'live' | 'completed'; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'live', label: `Live · ${liveCount}` },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <View
      style={{
        marginHorizontal: theme.spacing.lg,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.card,
        padding: 4,
        flexDirection: 'row',
        ...theme.shadows.card,
      }}
    >
      {segments.map((seg) => {
        const isActive = activeStatus === seg.key;
        return (
          <Pressable
            key={seg.key}
            onPress={() => onSelect(seg.key)}
            style={({ pressed }) => ({
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              backgroundColor: isActive ? theme.palette.midnight : 'transparent',
              borderRadius: theme.radii.sm + 1,
              paddingVertical: theme.spacing.sm + 1,
              paddingHorizontal: theme.spacing.sm,
              opacity: pressed ? 0.9 : 1,
            })}
          >
            {seg.key === 'live' && (
              <Animated.View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: isActive ? theme.palette.amber : theme.palette.forest,
                  opacity: isActive ? 1 : pulseAnim,
                }}
              />
            )}
            <ThemedText
              variant="captionStrong"
              style={{
                color: isActive ? theme.colors.textOnDark : theme.colors.textSecondary,
                textTransform: 'none',
                letterSpacing: 0,
              }}
            >
              {seg.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

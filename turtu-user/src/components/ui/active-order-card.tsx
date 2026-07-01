import { useEffect, useRef } from 'react';
import { animation as globalAnimation } from '@/theme/animations';
import { Animated, Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, ChevronRight } from '@/icons';
import type { ActiveOrderData } from '@/features/home-dashboard/types';

type ActiveOrderCardProps = {
  order: ActiveOrderData;
  onPress?: (order: ActiveOrderData) => void;
};

export function ActiveOrderCard({ order, onPress }: ActiveOrderCardProps) {
  const theme = useTheme();
  const blinkAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loopAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, {
          toValue: 0.25,
          duration: globalAnimation.buttonSuccess,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnim, {
          toValue: 1,
          duration: globalAnimation.buttonSuccess,
          useNativeDriver: true,
        }),
      ])
    );
    loopAnim.start();
    return () => loopAnim.stop();
  }, [blinkAnim]);

  const statusThemeBg: Record<string, string> = {
    amber: theme.palette.gold,
    green: theme.palette.forest,
    steel: theme.palette.steel,
  };

  return (
    <Pressable
      onPress={() => onPress?.(order)}
      style={({ pressed }) => [
        {
          width: 280,
          backgroundColor: statusThemeBg[order.statusTheme] || theme.palette.midnight,
          borderRadius: theme.radii.cardLg,
          padding: theme.spacing.sm + 4,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          overflow: 'hidden',
          transform: pressed ? [{ scale: 0.98 }] : [],
        },
        theme.shadows.cardMd,
      ]}
    >
      <View
        style={{
          width: 44,
          height: 44,
          backgroundColor: theme.colors.overlayTrack,
          borderRadius: theme.radii.card,
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        <ThemedText style={{ fontSize: 22 }}>
          {order.serviceType === 'food' ? '🍛' : order.serviceType === 'grocery' ? '🛒' : '📦'}
        </ThemedText>
      </View>
      <View style={{ flex: 1, zIndex: 2 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginBottom: 3,
          }}
        >
          <Animated.View
            style={{
              width: 6,
              height: 6,
              backgroundColor: theme.palette.amber,
              borderRadius: theme.radii.pill,
              opacity: blinkAnim,
            }}
          />
          <ThemedText
            variant="caption"
            style={{
              color: theme.colors.textOverlaySecondary,
            }}
          >
            {order.statusText}
          </ThemedText>
        </View>
        <ThemedText
          variant="bodyStrong"
          style={{ color: theme.colors.textOnDark, fontSize: 14, marginBottom: theme.spacing.xs }}
          numberOfLines={1}
        >
          {order.title}
        </ThemedText>
        <ThemedText variant="small" style={{ color: theme.colors.textOverlaySecondary }}>
          {order.etaLabel}{' '}
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnDark, fontSize: 11 }}>
            {order.etaValue}
          </ThemedText>
        </ThemedText>
      </View>
      <Icon icon={ChevronRight} color="textOverlaySecondary" size="md" />
    </Pressable>
  );
}

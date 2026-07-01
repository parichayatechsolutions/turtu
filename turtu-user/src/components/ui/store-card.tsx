import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon } from '@/icons';
import type { StoreData } from '@/features/home-dashboard/types';

type StoreCardProps = {
  store: StoreData;
  onPress?: (store: StoreData) => void;
};

export function StoreCard({ store, onPress }: StoreCardProps) {
  const theme = useTheme();

  const gradientMap: Record<string, string> = {
    s1: theme.palette.dangerBorder,
    s2: theme.palette.infoBorder,
    s3: theme.palette.amber,
    s4: '#C4B5FD',
  };

  return (
    <Pressable
      onPress={() => onPress?.(store)}
      style={({ pressed }) => [
        {
          width: 160,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radii.card,
          overflow: 'hidden',
          transform: pressed ? [{ scale: 0.97 }] : [],
        },
        theme.shadows.card,
      ]}
    >
      <View
        style={{
          height: 96,
          backgroundColor: gradientMap[store.gradientClass] || gradientMap.s1,
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {store.image && (
          <Image source={store.image} style={{ width: '100%', height: '100%' }} contentFit="cover" />
        )}
        <View
          style={{
            position: 'absolute',
            top: 6,
            left: 6,
            backgroundColor: store.isOpen ? theme.palette.forest : 'rgba(255,255,255,0.95)',
            borderRadius: 6,
            paddingVertical: 2,
            paddingHorizontal: 6,
          }}
        >
          {store.isOpen ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <View
                style={{
                  width: 5,
                  height: 5,
                  backgroundColor: theme.palette.amber,
                  borderRadius: 5,
                }}
              />
              <ThemedText
                variant="caption"
                style={{
                  color: theme.colors.textOnDark,
                  fontWeight: '700',
                  fontSize: 9,
                  textTransform: 'uppercase',
                }}
              >
                Open
              </ThemedText>
            </View>
          ) : (
            <ThemedText
              variant="caption"
              style={{
                color: theme.palette.midnight,
                fontWeight: '700',
                fontSize: 9,
                textTransform: 'uppercase',
              }}
            >
              {`Closes ${store.closesAt}`}
            </ThemedText>
          )}
        </View>
      </View>
      <View style={{ padding: theme.spacing.md - 4 }}>
        <ThemedText
          variant="bodyStrong"
          style={{ fontSize: 13, marginBottom: theme.spacing.xs }}
          numberOfLines={1}
        >
          {store.name}
        </ThemedText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Image
            source={require('@assets/homedashboard-icons/star-icon.png')}
            style={{ width: 10, height: 10 }}
            tintColor={theme.palette.amber}
            contentFit="contain"
          />
          <ThemedText variant="caption" color="textSecondary" style={{ fontSize: 11 }}>
            {store.rating.toFixed(1)}
          </ThemedText>
          <View
            style={{
              width: 3,
              height: 3,
              backgroundColor: theme.colors.border,
              borderRadius: theme.radii.pill,
            }}
          />
          <ThemedText variant="caption" color="textSecondary" style={{ fontSize: 11 }}>
            {store.distanceKm.toFixed(1)} km
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

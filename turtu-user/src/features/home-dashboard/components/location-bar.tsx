import { Pressable, View } from 'react-native';
import type { ReactNode } from 'react';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, ChevronDown } from '@/icons';
import { useTheme } from '@/theme';
import type { LocationState } from '@/features/home-dashboard/types';

type LocationBarProps = {
  location: LocationState;
  onPress?: () => void;
  actions?: ReactNode;
  isOfflineMode?: boolean;
};

export function LocationBar({ location, onPress, actions, isOfflineMode }: LocationBarProps) {
  const theme = useTheme();
  const hasLocation = location.area && location.status !== 'idle';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.sm,
          paddingBottom: 4,
        }}
      >
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm, flex: 1 }}>
          {!isOfflineMode && (
            <View
              style={{
                width: 32,
                height: 32,
                backgroundColor: 'rgba(255,192,31,0.15)',
                borderRadius: theme.radii.lg,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 2,
              }}
            >
              <Icon icon={MapPin} color={theme.palette.amber} size="sm" />
            </View>
          )}
          
          {isOfflineMode ? (
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <ThemedText style={{ fontFamily: 'Fraunces_600SemiBold', fontSize: 19, color: 'white', letterSpacing: -0.1 }}>Hi, Arjun</ThemedText>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3, gap: 4 }}>
                <Icon icon={MapPin} color="rgba(255,255,255,0.65)" size={11 as any} />
                <ThemedText style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>
                  <ThemedText style={{ fontWeight: '600', color: 'white', fontSize: 11 }}>{hasLocation ? location.area : 'Unknown'}</ThemedText> · {location.pincode || '560034'}
                </ThemedText>
              </View>
            </View>
          ) : (
            <View style={{ flex: 1 }}>
              <ThemedText
                variant="label"
                style={{ color: 'rgba(255,255,255,0.50)', marginBottom: 2 }}
              >
                Delivering to
              </ThemedText>
              <ThemedText
                variant="bodyStrong"
                style={{
                  color: theme.colors.textOnDark,
                  fontSize: 15,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                }}
                numberOfLines={1}
              >
                {hasLocation ? location.area : 'Set delivery location'}
                <Icon icon={ChevronDown} color="textOnDark" size="sm" />
              </ThemedText>
              {hasLocation ? (
                <ThemedText
                  variant="caption"
                  style={{
                    color: 'rgba(255,255,255,0.50)',
                    marginTop: 1,
                  }}
                  numberOfLines={1}
                >
                  {location.subArea || location.city}
                </ThemedText>
              ) : null}
            </View>
          )}
        </View>
        {actions}
      </View>
    </Pressable>
  );
}

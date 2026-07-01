import { View, type ViewStyle } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

type BadgeProps = {
  count?: number;
  size?: 'sm' | 'md';
  style?: ViewStyle;
};

export function Badge({ count, size = 'sm', style }: BadgeProps) {
  const theme = useTheme();
  const dim = size === 'md' ? 22 : 16;
  return (
    <View
      style={[
        {
          position: 'absolute',
          top: -4,
          right: -4,
          width: dim,
          height: dim,
          borderRadius: theme.radii.pill,
          backgroundColor: theme.palette.amber,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2,
          borderColor: theme.palette.midnight,
          zIndex: 10,
        },
        style,
      ]}
    >
      {count ? (
        <ThemedText
          variant="caption"
          style={{ color: theme.palette.midnight, fontSize: 9, fontWeight: '700', lineHeight: dim - 4 }}
        >
          {count > 9 ? '9+' : count}
        </ThemedText>
      ) : null}
    </View>
  );
}

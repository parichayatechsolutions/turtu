import { ScrollView, Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { OrderVertical } from '@/features/account/OrderHistory/Types';

type VerticalFilterPillsProps = {
  counts: Record<string, number>;
  activeVertical: OrderVertical;
  onSelect: (v: OrderVertical) => void;
};

const PILLS: { key: OrderVertical; label: string; icon?: any }[] = [
  { key: 'all', label: 'All' },
  { key: 'food', label: 'Food', icon: require('@assets/images/icons/food-icon.png') },
  { key: 'grocery', label: 'Grocery', icon: require('@assets/images/icons/cart-icon.png') },
  { key: 'parcel', label: 'Parcel', icon: require('@assets/images/icons/parcel-icon.png') },
  { key: 'stores', label: 'Stores', icon: require('@assets/images/icons/stores-icon.png') },
];

export function VerticalFilterPills({ counts, activeVertical, onSelect }: VerticalFilterPillsProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        paddingVertical: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: theme.spacing.sm,
          paddingHorizontal: theme.spacing.lg,
        }}
      >
        {PILLS.map((pill) => {
          const isActive = activeVertical === pill.key;
          const count = pill.key === 'all' ? counts.all : counts[pill.key] ?? 0;
          return (
            <Pressable
              key={pill.key}
              onPress={() => onSelect(pill.key)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: isActive ? theme.palette.midnight : theme.colors.surface,
                borderWidth: 1.5,
                borderColor: isActive ? theme.palette.midnight : theme.colors.border,
                borderRadius: theme.radii.pill,
                paddingVertical: theme.spacing.sm,
                paddingHorizontal: 14,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              {pill.icon ? (
                <Image source={pill.icon} style={{ width: 18, height: 18 }} contentFit="contain" />
              ) : null}
              <ThemedText
                variant="caption"
                style={{
                  color: isActive ? theme.colors.textOnDark : theme.colors.text,
                  fontWeight: '700',
                  textTransform: 'none',
                  letterSpacing: 0,
                }}
              >
                {pill.label}
              </ThemedText>
              <View
                style={{
                  backgroundColor: isActive
                    ? theme.palette.amberAlpha25
                    : theme.colors.surfaceMuted,
                  borderRadius: theme.radii.pill,
                  paddingHorizontal: 6,
                  paddingVertical: 1,
                }}
              >
                <ThemedText
                  style={{
                    fontSize: 9.5,
                    fontWeight: '700',
                    color: isActive ? theme.palette.amber : theme.colors.textMuted,
                  }}
                >
                  {count}
                </ThemedText>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

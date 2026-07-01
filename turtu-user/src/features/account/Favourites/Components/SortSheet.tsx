import { useState, useEffect } from 'react';
import { View, Pressable } from 'react-native';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme } from '@/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { FavouriteSortOption } from '@/features/account/Favourites/Types';

type SortSheetProps = {
  visible: boolean;
  onClose: () => void;
  currentSort: FavouriteSortOption;
  onApply: (sort: FavouriteSortOption) => void;
};

const SORT_OPTIONS: { key: FavouriteSortOption; title: string; sub: string }[] = [
  { key: 'recently-added', title: 'Recently added', sub: 'Newest favourites first' },
  { key: 'name-az', title: 'Name (A–Z)', sub: 'Alphabetical order' },
  { key: 'rating', title: 'Rating: high to low', sub: 'Top rated first' },
  { key: 'distance', title: 'Distance: nearest first', sub: 'Closest to your location' },
  { key: 'most-ordered', title: 'Most ordered', sub: 'By total orders placed' },
];

export function SortSheet({ visible, onClose, currentSort, onApply }: SortSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [localSort, setLocalSort] = useState<FavouriteSortOption>(currentSort);

  useEffect(() => {
    if (visible) {
      setLocalSort(currentSort);
    }
  }, [visible, currentSort]);

  const footer = (
    <>
      <View style={{ height: 1, backgroundColor: theme.colors.border, marginBottom: theme.spacing.md }} />
      <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
        <Pressable
          onPress={onClose}
          style={({ pressed }) => ({
            flex: 1,
            backgroundColor: theme.colors.surface,
            borderWidth: 1.5,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.card,
            height: 48,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <ThemedText
            style={{
              fontSize: 12.5,
              fontWeight: '700',
              color: theme.palette.midnight,
              letterSpacing: 0.6,
              textTransform: 'uppercase',
            }}
          >
            Cancel
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => {
            onApply(localSort);
            onClose();
          }}
          style={({ pressed }) => ({
            flex: 1,
            backgroundColor: theme.palette.midnight,
            borderRadius: theme.radii.card,
            height: 48,
            alignItems: 'center',
            justifyContent: 'center',
            ...theme.shadows.dark,
            opacity: pressed ? 0.9 : 1,
          })}
        >
          <ThemedText
            style={{
              fontSize: 12.5,
              fontWeight: '700',
              color: theme.colors.textOnDark,
              letterSpacing: 0.6,
              textTransform: 'uppercase',
            }}
          >
            Apply sort
          </ThemedText>
        </Pressable>
      </View>
    </>
  );

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Sort favourites" footer={footer}>
      <View>

        {SORT_OPTIONS.map((option) => {
          const isSelected = localSort === option.key;
          return (
            <Pressable
              key={option.key}
              onPress={() => setLocalSort(option.key)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.spacing.md,
                padding: theme.spacing.md,
                borderWidth: 1.5,
                borderColor: isSelected ? theme.palette.forest : theme.colors.border,
                borderRadius: theme.radii.md + 2,
                marginBottom: theme.spacing.sm,
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface,
                opacity: pressed ? 0.9 : 1,
              })}
            >
              <View style={{ flex: 1 }}>
                <ThemedText
                  variant="bodyStrong"
                  style={{
                    color: isSelected ? theme.palette.pine : theme.colors.text,
                  }}
                >
                  {option.title}
                </ThemedText>
                <ThemedText variant="small" color="textSecondary" style={{ marginTop: 2, color: isSelected ? theme.palette.pine : theme.colors.textSecondary }}>
                  {option.sub}
                </ThemedText>
              </View>

              {/* Radio circle */}
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: isSelected ? theme.palette.forest : theme.colors.border,
                  backgroundColor: isSelected ? theme.palette.forest : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isSelected && (
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: theme.colors.surface,
                    }}
                  />
                )}
              </View>
            </Pressable>
          );
        })}

      </View>
    </BottomSheet>
  );
}

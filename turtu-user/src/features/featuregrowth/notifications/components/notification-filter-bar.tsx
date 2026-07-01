import { forwardRef } from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';

interface NotificationFilterBarProps {
  theme: any;
  activeFilter: string;
  onSelectFilter: (category: string) => void;
  getUnreadCountForCategory: (category: string) => number;
}

export const NotificationFilterBar = forwardRef<FlatList, NotificationFilterBarProps>(
  ({ theme, activeFilter, onSelectFilter, getUnreadCountForCategory }, ref) => {
    const categories = ['all', 'orders', 'offers', 'wallet', 'system'];

    return (
      <View style={[styles.filterBar, { backgroundColor: theme.colors.surface }]}>
        <FlatList
          ref={ref}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterScroll}
          renderItem={({ item }) => {
            const isSelected = activeFilter === item;
            const count = getUnreadCountForCategory(item);
            const emojiMap: Record<string, string> = {
              all: '📥',
              orders: '🛒',
              offers: '🎁',
              wallet: '💰',
              system: '🛡',
            };

            return (
              <Pressable
                onPress={() => onSelectFilter(item)}
                style={[
                  styles.filterChip,
                  { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
                  isSelected && {
                    backgroundColor: theme.colors.surfaceActive,
                    borderColor: theme.colors.surfaceActive,
                  },
                ]}
              >
                <ThemedText
                  variant="caption"
                  style={[
                    styles.filterChipText,
                    { color: theme.colors.text },
                    isSelected && { color: theme.colors.textOnActive },
                  ]}
                >
                  {emojiMap[item]} {item.charAt(0).toUpperCase() + item.slice(1)}
                </ThemedText>
                <View
                  style={[
                    styles.chipCount,
                    { backgroundColor: theme.colors.background },
                    isSelected && { backgroundColor: theme.colors.accentGlow },
                  ]}
                >
                  <ThemedText
                    variant="caption"
                    style={[
                      styles.chipCountText,
                      { color: theme.colors.textSecondary },
                      isSelected && { color: theme.colors.accent },
                    ]}
                  >
                    {count}
                  </ThemedText>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    );
  }
);

NotificationFilterBar.displayName = 'NotificationFilterBar';

const styles = StyleSheet.create({
  filterBar: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  filterScroll: {
    paddingHorizontal: 16,
    gap: 6,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 11,
  },
  filterChipText: {
    fontWeight: '700',
    fontSize: 11.5,
  },
  chipCount: {
    borderRadius: 100,
    paddingVertical: 0.5,
    paddingHorizontal: 5,
    marginLeft: 5,
  },
  chipCountText: {
    fontWeight: '700',
    fontSize: 9.5,
  },
});

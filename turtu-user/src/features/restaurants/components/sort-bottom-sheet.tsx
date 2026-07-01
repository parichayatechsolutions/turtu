import { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectActiveSort } from '@/features/restaurants/store/selectors';
import { setSort } from '@/features/restaurants/store/restaurants-slice';
import type { SortOption, SortOptionItem } from '@/features/restaurants/types';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { Button } from '@/components/ui/button';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Clock, MapPin, IndianRupee, Zap } from '@/icons';
import { useTheme, radii, spacing } from '@/theme';



const sortOptions: SortOptionItem[] = [
  { id: 'relevance', label: 'Relevance', desc: 'Recommended for you', icon: Zap },
  { id: 'rating', label: 'Rating', desc: 'High to low', icon: Star, fill: true },
  { id: 'time', label: 'Delivery Time', desc: 'Fastest first', icon: Clock },
  { id: 'distance', label: 'Distance', desc: 'Closest to you', icon: MapPin },
  { id: 'cost-low', label: 'Cost for two', desc: 'Low to high', icon: IndianRupee },
  { id: 'cost-high', label: 'Cost for two', desc: 'High to low', icon: IndianRupee },
];

export function SortBottomSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const activeSort = useAppSelector(selectActiveSort);
  const [pendingSort, setPendingSort] = useState<SortOption>(activeSort);

  // Reset pending sort when sheet opens
  useEffect(() => {
    if (visible) {
      setPendingSort(activeSort);
    }
  }, [visible, activeSort]);

  const handleApply = () => {
    dispatch(setSort(pendingSort));
    onClose();
  };

  const handleClear = () => {
    setPendingSort('relevance');
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Sort by">
      <Stack gap="none">
        {sortOptions.map((opt) => {
          const isActive = pendingSort === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[styles.optionRow, { borderBottomColor: theme.colors.border }]}
              onPress={() => setPendingSort(opt.id)}
            >
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: isActive ? theme.colors.successSurface : theme.colors.surfaceMuted },
                ]}
              >
                <Icon 
                  icon={opt.icon} 
                  color={isActive ? 'primary' : 'textSecondary'} 
                  size="sm" 
                  fill={opt.fill ? (isActive ? theme.colors.primary : theme.colors.textSecondary) : 'transparent'}
                />
              </View>
              
              <View style={{ flex: 1, marginLeft: theme.spacing.md }}>
                <ThemedText variant="bodyStrong" style={{ color: isActive ? theme.colors.primary : theme.colors.text }}>
                  {opt.label}
                </ThemedText>
                <ThemedText variant="small" color="textSecondary">
                  {opt.desc}
                </ThemedText>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  {
                    borderColor: isActive ? theme.colors.primary : theme.colors.border,
                    backgroundColor: isActive ? theme.colors.primary : 'transparent',
                  },
                ]}
              >
                {isActive && <View style={[styles.radioInner, { backgroundColor: theme.colors.surface }]} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </Stack>

      <Row gap="md" style={{ marginTop: theme.spacing.xl }}>
        <View style={{ flex: 1 }}>
          <Button title="Clear" variant="secondary" onPress={handleClear} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Apply" onPress={handleApply} />
        </View>
      </Row>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: radii.radioOuter,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: radii.radioInner,
  },
});

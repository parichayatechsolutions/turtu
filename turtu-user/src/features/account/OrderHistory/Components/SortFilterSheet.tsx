import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import type { SortOption, FilterStatus } from '@/features/account/OrderHistory/Types';

type SortFilterSheetProps = {
  visible: boolean;
  onClose: () => void;
  currentSort: SortOption;
  currentFilterStatus: FilterStatus;
  onApply: (sort: SortOption, filterStatus: FilterStatus) => void;
  onReset: () => void;
};

const SORT_OPTIONS: { key: SortOption; title: string; sub: string }[] = [
  { key: 'newest', title: 'Newest first', sub: 'Most recent orders at top' },
  { key: 'oldest', title: 'Oldest first', sub: 'From earliest order' },
  { key: 'amount-high', title: 'Amount: high to low', sub: 'Highest spend first' },
  { key: 'amount-low', title: 'Amount: low to high', sub: 'Lowest spend first' },
];

const FILTER_OPTIONS: { key: FilterStatus; title: string; sub: string }[] = [
  { key: 'all', title: 'All statuses', sub: 'Live + Completed + Cancelled + Refunded' },
  { key: 'live', title: 'Live only', sub: 'Currently being delivered' },
  { key: 'delivered', title: 'Delivered only', sub: 'Successfully completed' },
  { key: 'cancelled', title: 'Cancelled & refunded', sub: 'Money returned' },
];

type RadioRowProps = {
  title: string;
  sub: string;
  selected: boolean;
  onPress: () => void;
};

function RadioRow({ title, sub, selected, onPress }: RadioRowProps) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
        padding: theme.spacing.md,
        borderWidth: 1.5,
        borderColor: selected ? theme.palette.forest : theme.colors.border,
        borderRadius: theme.radii.card,
        marginBottom: theme.spacing.xs,
        backgroundColor: selected ? theme.palette.frost : 'transparent',
        opacity: pressed ? 0.95 : 1,
      })}
    >
      <View style={{ flex: 1 }}>
        <ThemedText
          variant="bodyStrong"
          style={{
            fontSize: 12.5,
            color: selected ? theme.palette.pine : theme.colors.text,
          }}
        >
          {title}
        </ThemedText>
        <ThemedText
          variant="caption"
          color="textSecondary"
          style={{ marginTop: 2 }}
        >
          {sub}
        </ThemedText>
      </View>
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: theme.radii.pill,
          borderWidth: 2,
          borderColor: selected ? theme.palette.forest : theme.colors.border,
          backgroundColor: selected ? theme.palette.forest : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected && (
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
}

export function SortFilterSheet({ visible, onClose, currentSort, currentFilterStatus, onApply, onReset }: SortFilterSheetProps) {
  const theme = useTheme();
  const [localSort, setLocalSort] = useState(currentSort);
  const [localFilter, setLocalFilter] = useState(currentFilterStatus);

  const handleApply = () => {
    onApply(localSort, localFilter);
  };

  const handleReset = () => {
    setLocalSort('newest');
    setLocalFilter('all');
    onReset();
  };

  const footer = (
    <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
      <Pressable
        onPress={handleReset}
        style={({ pressed }) => ({
          flex: 1,
          height: 48,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <ThemedText
          variant="labelStrong"
          style={{ color: theme.colors.text }}
        >
          RESET
        </ThemedText>
      </Pressable>
      <Pressable
        onPress={handleApply}
        style={({ pressed }) => ({
          flex: 1,
          height: 48,
          borderRadius: 12,
          backgroundColor: theme.palette.midnight,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <ThemedText
          variant="labelStrong"
          color="textOnDark"
        >
          APPLY
        </ThemedText>
      </Pressable>
    </View>
  );

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Sort & filter"
      footer={footer}
    >
      <ThemedText
        variant="label"
        color="textSecondary"
        style={{ marginBottom: theme.spacing.sm + 2, marginTop: theme.spacing.sm }}
      >
        SORT BY
      </ThemedText>
      {SORT_OPTIONS.map((opt) => (
        <RadioRow
          key={opt.key}
          title={opt.title}
          sub={opt.sub}
          selected={localSort === opt.key}
          onPress={() => setLocalSort(opt.key)}
        />
      ))}

      <ThemedText
        variant="label"
        color="textSecondary"
        style={{ marginBottom: theme.spacing.sm + 2, marginTop: theme.spacing.md }}
      >
        FILTER BY STATUS
      </ThemedText>
      {FILTER_OPTIONS.map((opt) => (
        <RadioRow
          key={opt.key}
          title={opt.title}
          sub={opt.sub}
          selected={localFilter === opt.key}
          onPress={() => setLocalFilter(opt.key)}
        />
      ))}
    </BottomSheet>
  );
}

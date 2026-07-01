import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, Plus, ChevronRight } from '@/icons';
import { AddressRow } from './AddressRow';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import type { ContactAddress } from '@/features/PickAndDrop/types';

type DropListCardProps = {
  drops: ContactAddress[];
  sameAddrErrorIndex: number;
  onAddStop: () => void;
  onEdit: (index: number) => void;
  onRemove: (index: number) => void;
  onEmptyPress: () => void;
};

export function DropListCard({ drops, sameAddrErrorIndex, onAddStop, onEdit, onRemove, onEmptyPress }: DropListCardProps) {
  const theme = useTheme();

  const isMaxDrops = drops.length >= 3;

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <View style={[styles.titleIcon, { backgroundColor: theme.colors.dangerSurface }]}>
            <Icon icon={MapPin} size="sm" color={theme.colors.danger} />
          </View>
          <ThemedText variant="bodyStrong">Drop off at</ThemedText>
          {drops.length > 1 && (
            <View style={[styles.badge, { backgroundColor: theme.colors.text }]}>
              <ThemedText style={{ fontSize: 9, fontWeight: '700', color: theme.colors.surface }}>
                {drops.length} STOPS
              </ThemedText>
            </View>
          )}
        </View>
      </View>

      <View style={styles.list}>
        {drops.length === 0 ? (
          <>
            <AddressRow type="empty" onPress={onEmptyPress} />
            <TouchableOpacity style={[styles.contactsCta, { borderColor: theme.colors.border }]} onPress={onAddStop}>
              <Icon icon={Plus} size={11} color="textSecondary" />
              <ThemedText style={{ fontSize: 11, fontWeight: '700', color: theme.colors.textSecondary }}>
                Choose from contacts
              </ThemedText>
            </TouchableOpacity>
          </>
        ) : (
          drops.map((drop, i) => (
            <AddressRow
              key={`drop-${i}`}
              address={drop}
              type="drop"
              index={i}
              onEdit={() => onEdit(i)}
              onRemove={() => onRemove(i)}
              isError={sameAddrErrorIndex === i}
            />
          ))
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.addStopBtn,
          { borderColor: theme.colors.border },
          isMaxDrops && { opacity: 0.5 }
        ]}
        onPress={onAddStop}
        disabled={isMaxDrops}
      >
        <View style={[styles.addStopIcon, { backgroundColor: theme.colors.surface }]}>
          <Icon icon={Plus} size="sm" color="textSecondary" />
        </View>
        <View style={styles.addStopText}>
          <ThemedText variant="bodyStrong">
            {isMaxDrops ? 'Maximum 3 drops reached' : drops.length === 0 ? 'Add multiple drops' : 'Add another drop'}
          </ThemedText>
          <ThemedText variant="small" color="textSecondary">
            {isMaxDrops ? (
              'Remove a drop to add a different one'
            ) : drops.length === 0 ? (
              <><ThemedText variant="small" style={{ fontWeight: '700', color: theme.colors.text }}>+₹15</ThemedText> per additional stop · Up to 3 drops</>
            ) : (
              <><ThemedText variant="small" style={{ fontWeight: '700', color: theme.colors.text }}>+₹15</ThemedText> for stop {drops.length + 1} · {3 - drops.length} more allowed</>
            )}
          </ThemedText>
        </View>
        <Icon icon={ChevronRight} size="sm" color="textSecondary" />
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  titleIcon: {
    width: pickAndDropSize.iconSm,
    height: pickAndDropSize.iconSm,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    paddingVertical: pickAndDropSize.pillPaddingV,
    borderRadius: radii.xs,
    marginLeft: spacing.xs,
  },
  list: {
    marginBottom: spacing.sm,
  },
  contactsCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapXs,
    paddingHorizontal: pickAndDropSize.chipPaddingH,
    paddingVertical: pickAndDropSize.chipPaddingV,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  addStopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderStyle: 'dashed',
    borderRadius: radii.md,
    marginTop: spacing.xs,
  },
  addStopIcon: {
    width: pickAndDropSize.iconLg,
    height: pickAndDropSize.iconLg,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addStopText: {
    flex: 1,
  },
});

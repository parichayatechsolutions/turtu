import { ScrollView, StyleSheet, View } from 'react-native';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, Info } from '@/icons';
import type { DayHours } from '@/features/local-stores/types';

type WeeklyScheduleSheetProps = {
  visible: boolean;
  onClose: () => void;
  weeklyHours: DayHours[];
  todayDayName: string;
};

export function WeeklyScheduleSheet({
  visible,
  onClose,
  weeklyHours,
  todayDayName,
}: WeeklyScheduleSheetProps) {
  const theme = useTheme();

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Weekly hours">
      <ScrollView showsVerticalScrollIndicator={false}>
        {weeklyHours.map((h) => {
          const isToday = h.day === todayDayName;
          const isClosed = !h.openTime;
          return (
            <View
              key={h.day}
              style={[
                styles.row,
                { borderBottomColor: theme.colors.border },
                isToday && {
                  backgroundColor: theme.colors.successSurface,
                  marginHorizontal: -8,
                  paddingHorizontal: 8,
                  borderRadius: 8,
                  borderBottomColor: theme.colors.successBorder,
                },
              ]}
            >
              <View style={styles.dayNameWrap}>
                {isToday && (
                  <View style={[styles.todayBadge, { backgroundColor: theme.colors.primary }]}>
                    <ThemedText
                      style={[styles.todayBadgeText, { color: theme.colors.textOnDark }]}
                    >
                      TODAY
                    </ThemedText>
                  </View>
                )}
                <ThemedText
                  variant={isToday ? 'bodyStrong' : 'bodyStrong'}
                  style={[
                    styles.dayName,
                    { color: isToday ? theme.palette.pine : theme.colors.text },
                  ]}
                >
                  {h.day}
                </ThemedText>
              </View>
              <ThemedText
                variant='bodyStrong'
                style={[
                  styles.hours,
                  {
                    color: isClosed
                      ? theme.colors.danger
                      : isToday
                        ? theme.palette.pine
                        : theme.colors.textSecondary,
                    fontWeight: '600',
                    letterSpacing: isClosed ? 0 : 0.02,
                  },
                ]}
              >
                {isClosed ? 'Closed' : `${h.openTime} – ${h.closeTime}`}
              </ThemedText>
            </View>
          );
        })}

        <View style={[styles.infoStrip, { backgroundColor: theme.colors.background, marginTop: 14 }]}>
          <Icon icon={Info} size={14} color="textSecondary" />
          <ThemedText variant="caption" color="textSecondary">
            Hours are managed by the store · Last updated 4 days ago
          </ThemedText>
        </View>
      </ScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  dayNameWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  todayBadge: {
    borderRadius: 3,
    paddingHorizontal: 7,
    paddingVertical: 1,
  },
  todayBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.06,
    textTransform: 'uppercase',
  },
  dayName: {
    fontSize: 13,
  },
  hours: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
});

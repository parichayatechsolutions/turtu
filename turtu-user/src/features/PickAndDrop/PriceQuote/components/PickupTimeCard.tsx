import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, Zap, Calendar } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectPickMode, selectSelectedDay, selectSelectedSlot } from '@/features/PickAndDrop/PriceQuote/store/selectors';
import { setPickMode, setSelectedDay, setSelectedSlot } from '@/features/PickAndDrop/PriceQuote/store/PriceQuoteSlice';

const getNextDays = () => {
  const days = [];
  const today = new Date();
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  for (let i = 0; i < 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    
    let label = '';
    if (i === 0) label = 'TODAY';
    else if (i === 1) label = 'TOMORROW';
    else label = dayNames[d.getDay()];

    days.push({
      id: i,
      label,
      num: d.getDate(),
    });
  }
  return days;
};

const DAYS = getNextDays();

const SLOTS = [
  { id: '9-9:30', time: '9:00 – 9:30' },
  { id: '9:30-10', time: '9:30 – 10:00' },
  { id: '10-10:30', time: '10:00 – 10:30', fast: true },
  { id: '10:30-11', time: '10:30 – 11:00', full: true },
  { id: '11-11:30', time: '11:00 – 11:30' },
  { id: '11:30-12', time: '11:30 – 12:00' },
];

export function PickupTimeCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  
  const pickMode = useAppSelector(selectPickMode);
  const selectedDay = useAppSelector(selectSelectedDay);
  const selectedSlot = useAppSelector(selectSelectedSlot);

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          When should we <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>pick up</ThemedText>?
        </ThemedText>
      </View>

      <View style={[styles.modeToggle, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity 
          activeOpacity={0.8}
          style={[styles.modePill, pickMode === 'instant' && [styles.modePillActive, { backgroundColor: theme.colors.surface, ...shadows.cardMd }]]}
          onPress={() => dispatch(setPickMode('instant'))}
        >
          <Icon icon={Zap} size={13} color={pickMode === 'instant' ? "primary" : "textSecondary"} />
          <ThemedText variant="captionStrong" style={{ color: pickMode === 'instant' ? theme.colors.text : theme.colors.textSecondary }}>
            Instant pickup
          </ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={0.8}
          style={[styles.modePill, pickMode === 'schedule' && [styles.modePillActive, { backgroundColor: theme.colors.surface, ...shadows.cardMd }]]}
          onPress={() => dispatch(setPickMode('schedule'))}
        >
          <Icon icon={Calendar} size={13} color={pickMode === 'schedule' ? "primary" : "textSecondary"} />
          <ThemedText variant="captionStrong" style={{ color: pickMode === 'schedule' ? theme.colors.text : theme.colors.textSecondary }}>
            Schedule
          </ThemedText>
        </TouchableOpacity>
      </View>

      {pickMode === 'instant' ? (
        <View style={[styles.instantInfo, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
          <View style={[styles.instantBolt, { backgroundColor: theme.colors.text }]}>
            <Icon icon={Zap} size={20} color="warning" />
          </View>
          <View style={styles.instantTextWrap}>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, fontSize: 13 }}>Partner arrives in 30–45 min</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.primary, fontSize: 11, marginTop: 2 }}>
              Pickup ETA varies with demand · <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>No extra charge</ThemedText>
            </ThemedText>
          </View>
        </View>
      ) : (
        <View style={styles.schedulePicker}>
          <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 10, letterSpacing: 0.6, marginBottom: spacing.xs }}>
            PICK A DAY · UP TO 3 DAYS AHEAD
          </ThemedText>
          
          <View style={styles.daysRow}>
            {DAYS.map((day) => {
              const active = selectedDay === day.id;
              return (
                <TouchableOpacity 
                  key={day.id} 
                  activeOpacity={0.8}
                  style={[
                    styles.dayPill, 
                    { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                    active && { backgroundColor: theme.colors.text, borderColor: theme.colors.text }
                  ]}
                  onPress={() => dispatch(setSelectedDay(day.id))}
                >
                  <ThemedText 
                    variant="labelStrong" 
                    adjustsFontSizeToFit
                    numberOfLines={1}
                    style={{ color: active ? theme.colors.textOverlaySecondary : theme.colors.textSecondary, fontSize: 9, width: '100%', textAlign: 'center' }}
                  >
                    {day.label}
                  </ThemedText>
                  <ThemedText variant="h3" style={{ color: active ? theme.colors.surface : theme.colors.text, marginTop: 2 }}>
                    {day.num}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>

          <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, fontSize: 10, letterSpacing: 0.6, marginBottom: spacing.xs }}>
            PICKUP SLOT · 30-MIN WINDOWS
          </ThemedText>

          <View style={styles.slotsGrid}>
            {SLOTS.map((slot) => {
              const active = selectedSlot === slot.id;
              return (
                <TouchableOpacity
                  key={slot.id}
                  activeOpacity={0.8}
                  disabled={slot.full}
                  style={[
                    styles.slotCell,
                    { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                    slot.fast && { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warning },
                    active && { backgroundColor: theme.colors.text, borderColor: theme.colors.text },
                    slot.full && { backgroundColor: theme.colors.dangerSurface, borderColor: theme.colors.dangerBorder, opacity: 0.65 }
                  ]}
                  onPress={() => dispatch(setSelectedSlot(slot.id))}
                >
                  <ThemedText variant="captionStrong" style={{ color: active ? theme.colors.surface : theme.colors.text, fontSize: 11 }}>
                    {slot.time}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    padding: pickAndDropSize.cardPaddingSmall,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: spacing.sm,
  },
  modeToggle: {
    flexDirection: 'row',
    borderRadius: radii.md,
    padding: spacing.xs,
    gap: pickAndDropSize.gapXxs,
    marginBottom: spacing.sm,
  },
  modePill: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: pickAndDropSize.gapSm,
    borderRadius: radii.sm,
  },
  modePillActive: {
    backgroundColor: 'white',
  },
  instantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radii.md,
    borderWidth: pickAndDropSize.borderWidthThin,
    gap: spacing.sm,
  },
  instantBolt: {
    width: spacing['10'],
    height: spacing['10'],
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instantTextWrap: {
    flex: 1,
  },
  schedulePicker: {
    marginTop: spacing.xs,
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.sm,
    width: '100%',
    justifyContent: 'space-between',
  },
  dayPill: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: pickAndDropSize.gapSm,
  },
  slotCell: {
    flexBasis: '31%',
    flexGrow: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

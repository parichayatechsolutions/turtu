import React, { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock, Zap, Calendar } from '@/icons';
import { useTheme } from '@/theme';
import { TimingMode } from '@/features/checkout/types';
import { MOCK_TIME_SLOTS } from '@/features/checkout/constants';

type Props = {
  timingMode: TimingMode;
  setTimingMode: (mode: TimingMode) => void;
  selectedTimeSlot: string | null;
  onSelectTimeSlot: (slot: typeof MOCK_TIME_SLOTS[0]) => void;
};

export function DeliveryTimingCard({ timingMode, setTimingMode, selectedTimeSlot, onSelectTimeSlot }: Props) {
  const theme = useTheme();
  const [selectedDate, setSelectedDate] = useState('today');

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: 16 }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={Clock} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text">When should we deliver?</ThemedText>
      </Row>

      <Row align="center" style={[styles.timingToggle, { backgroundColor: theme.colors.background }]}>
        <Pressable
          onPress={() => setTimingMode('now')}
          style={[styles.timingPill, timingMode === 'now' && [styles.timingPillActive, { backgroundColor: theme.colors.surface }]]}
        >
          <Row align="center" gap="sm">
            <Icon icon={Zap} size={16} color={timingMode === 'now' ? theme.colors.success : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" color={timingMode === 'now' ? 'text' : 'textSecondary'}>Now (28 min)</ThemedText>
          </Row>
        </Pressable>
        <Pressable
          onPress={() => setTimingMode('schedule')}
          style={[styles.timingPill, timingMode === 'schedule' && [styles.timingPillActive, { backgroundColor: theme.colors.surface }]]}
        >
          <Row align="center" gap="sm">
            <Icon icon={Calendar} size={16} color={timingMode === 'schedule' ? theme.colors.success : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" color={timingMode === 'schedule' ? 'text' : 'textSecondary'}>Schedule</ThemedText>
          </Row>
        </Pressable>
      </Row>

      {timingMode === 'schedule' && (
        <View style={{ marginTop: 16 }}>
          <Row gap="sm">
            {[
              { id: 'today', label: 'TODAY', value: 'Mon 28' },
              { id: 'tomorrow', label: 'TOMORROW', value: 'Tue 29' },
              { id: 'wed', label: 'WED', value: '30' },
            ].map(day => {
              const isSelected = selectedDate === day.id;
              return (
                <Pressable
                  key={day.id}
                  onPress={() => setSelectedDate(day.id)}
                  style={[
                    styles.dayCard, 
                    { 
                      backgroundColor: isSelected ? theme.colors.surfaceInverse : theme.colors.surface, 
                      borderColor: isSelected ? theme.colors.surfaceInverse : theme.colors.border 
                    }
                  ]}
                >
                  <ThemedText variant="caption" style={{ color: isSelected ? theme.colors.textOverlaySecondary : theme.colors.textSecondary, textTransform: 'uppercase', fontWeight: '700' }}>{day.label}</ThemedText>
                  <ThemedText variant="h2" style={{ color: isSelected ? theme.colors.textOnDark : theme.colors.text, marginTop: 2 }}>{day.value}</ThemedText>
                </Pressable>
              );
            })}
          </Row>
          <Row gap="sm" justify="space-between" style={{ flexWrap: 'wrap', marginTop: 16 }}>
            {MOCK_TIME_SLOTS.map(slot => {
              const isSelected = selectedTimeSlot === slot.id;
              const effectiveStatus = selectedDate === 'today' ? slot.status : 'available';
              const disabled = effectiveStatus === 'past' || effectiveStatus === 'full';
              
              let statusColor = theme.colors.textSecondary;
              let statusText = 'Available';
              
              if (effectiveStatus === 'past') { statusColor = theme.colors.textMuted; statusText = 'Past'; }
              else if (effectiveStatus === 'full') { statusColor = theme.colors.danger; statusText = 'Full'; }
              else if (effectiveStatus === 'fast_filling') { statusColor = theme.colors.warning; statusText = 'Fast filling'; }

              return (
                <Pressable
                  key={slot.id}
                  onPress={() => !disabled && onSelectTimeSlot({ ...slot, status: effectiveStatus } as any)}
                  style={[
                    styles.slotCard,
                    { width: '48.5%', marginBottom: 8, borderColor: theme.colors.border },
                    disabled && { opacity: 0.6, backgroundColor: theme.colors.background },
                    isSelected && { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface }
                  ]}
                  disabled={disabled}
                >
                  <ThemedText variant="bodyStrong" color={isSelected ? 'success' : 'text'}>{slot.label}</ThemedText>
                  <ThemedText variant="caption" style={{ color: statusColor, marginTop: 4, fontWeight: '700' }}>{statusText}</ThemedText>
                </Pressable>
              );
            })}
          </Row>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  timingToggle: { borderRadius: 12, padding: 4 },
  timingPill: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  timingPillActive: { shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  slotCard: { borderWidth: 1.5, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 16, alignItems: 'center' },
  dayCard: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12, borderWidth: 1.5 },
});

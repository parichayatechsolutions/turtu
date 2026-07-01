import React, { useMemo } from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock, Zap, Calendar, Check } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  selectTimingMode,
  selectSelectedDateId,
  selectSelectedSlotId,
  selectSelectedAddress,
  selectSelectedSlotObject,
  selectIsPeakDemand } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { setTimingMode, selectDate, selectSlot } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import { generateDeliveryDates, generateDeliverySlots, LATE_NIGHT_HOUR } from '@/features/grocery/grocery-checkout/constants';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { useToast } from '@/components/ui/toast';

export function GroceryDeliveryTimingCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const timingMode = useAppSelector(selectTimingMode);
  const selectedDateId = useAppSelector(selectSelectedDateId);
  const selectedSlotId = useAppSelector(selectSelectedSlotId);
  const selectedAddress = useAppSelector(selectSelectedAddress);
  const selectedSlotObj = useAppSelector(selectSelectedSlotObject);
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const isPeakDemand = useAppSelector(selectIsPeakDemand);
  const router = useRouter();

  const dates = useMemo(() => generateDeliveryDates(), []);
  const currentDateOffset = useMemo(() => {
    if (!selectedDateId) return 1;
    return parseInt(selectedDateId.replace('day-', ''), 10);
  }, [selectedDateId]);
  const slots = useMemo(() => generateDeliverySlots(currentDateOffset), [currentDateOffset]);

  const handleSlotSelect = (slotId: string, status: string) => {
    if (status === 'full' || status === 'past') {
      toast.show('This slot is no longer available. Please pick another.', 'error');
      return;
    }
    dispatch(selectSlot(slotId));
  };

  const addressName = selectedAddress
    ? selectedAddress.details.split(',')[0]
    : 'your address';

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: spacing.lg }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.border }]}>
          <Icon icon={Clock} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text">When should we deliver?</ThemedText>
      </Row>

      {/* ── Toggle: Instant / Schedule ────────────────────────────────── */}
      <Row align="center" style={[styles.timingToggle, { backgroundColor: theme.colors.background }]}>
        <Pressable
          onPress={() => dispatch(setTimingMode('instant'))}
          style={[
            styles.timingPill,
            timingMode === 'instant' && [styles.timingPillActive, { backgroundColor: theme.colors.surface }],
          ]}
        >
          <Row align="center" gap="sm">
            <Icon icon={Zap} size={13} color={timingMode === 'instant' ? theme.colors.success : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" color={timingMode === 'instant' ? 'text' : 'textSecondary'}>
              Instant
            </ThemedText>
          </Row>
        </Pressable>
        <Pressable
          onPress={() => dispatch(setTimingMode('schedule'))}
          style={[
            styles.timingPill,
            timingMode === 'schedule' && [styles.timingPillActive, { backgroundColor: theme.colors.surface }],
          ]}
        >
          <Row align="center" gap="sm">
            <Icon icon={Calendar} size={13} color={timingMode === 'schedule' ? theme.colors.success : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" color={timingMode === 'schedule' ? 'text' : 'textSecondary'}>
              Schedule
            </ThemedText>
          </Row>
        </Pressable>
      </Row>

      {/* ── Instant info block ────────────────────────────────────────── */}
      {timingMode === 'instant' && (
        <View style={[
          styles.instantInfo, 
          { 
            borderColor: isPeakDemand ? theme.colors.warningBorder : theme.colors.successBorder, 
            backgroundColor: isPeakDemand ? theme.colors.warningSurface : theme.colors.successSurface 
          }
        ]}>
          <View style={[styles.instantBolt, { backgroundColor: isPeakDemand ? theme.colors.warning : theme.colors.surfaceInverse }]}>
            <Icon icon={Zap} size={22} color={isPeakDemand ? theme.colors.accentOn : theme.colors.accent} fill={isPeakDemand ? theme.colors.accentOn : theme.colors.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Row align="center" gap="sm">
              <ThemedText variant="h2" style={{ color: theme.colors.text, marginBottom: 2 }}>
                Arriving in {isPeakDemand ? '45–60' : '20–25'} min
              </ThemedText>
            </Row>
            {isPeakDemand ? (
              <ThemedText variant="captionStrong" style={{ color: theme.colors.warning, lineHeight: 16 }}>
                Peak demand · Delivery delayed
              </ThemedText>
            ) : (
              <ThemedText variant="caption" style={{ color: theme.colors.success, lineHeight: 16 }}>
                to <ThemedText variant="captionStrong" style={{ color: theme.colors.success }}>{addressName}</ThemedText>
                {' · Free delivery\n(above ₹499)'}
              </ThemedText>
            )}
          </View>
        </View>
      )}

      {/* ── Schedule picker ───────────────────────────────────────────── */}
      {timingMode === 'schedule' && (
        <View style={{ marginTop: spacing.md }}>
          {/* Selected slot summary */}
          {selectedSlotObj && (
            <Row
              align="center"
              gap="md"
              style={[
                styles.slotSummary, 
                { 
                  backgroundColor: isPeakDemand ? theme.colors.warningSurface : theme.colors.successSurface, 
                  borderColor: isPeakDemand ? theme.colors.warningBorder : theme.colors.successBorder 
                }
              ]}
            >
              <View style={[styles.slotSummaryIcon, { backgroundColor: isPeakDemand ? theme.colors.warning : theme.colors.primary }]}>
                <Icon icon={isPeakDemand ? Zap : Check} size={18} color={isPeakDemand ? theme.colors.accentOn : theme.colors.primaryOn} />
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText variant="captionStrong" style={{ color: isPeakDemand ? theme.colors.warning : theme.colors.success, textTransform: 'uppercase', letterSpacing: 0.6, fontSize: 10 }}>
                  SCHEDULED FOR
                </ThemedText>
                <ThemedText variant="bodyStrong" style={{ color: isPeakDemand ? theme.colors.warning : theme.colors.success, marginTop: 1 }}>
                  {dates.find((d) => d.id === selectedDateId)?.label ?? ''} · {selectedSlotObj.label}
                </ThemedText>
                {isPeakDemand && (
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.warning, marginTop: 2 }}>
                    Peak demand · Slots filling fast
                  </ThemedText>
                )}
              </View>
              <Pressable
                onPress={() => router.push('/(app)/grocery-slot-picker')}
                style={[styles.changeBtn, { borderColor: isPeakDemand ? theme.colors.warningBorder : theme.colors.successBorder, backgroundColor: theme.colors.surface }]}
              >
                <ThemedText variant="captionStrong" style={{ color: isPeakDemand ? theme.colors.warning : theme.colors.success, fontSize: 10 }}>
                  CHANGE
                </ThemedText>
              </Pressable>
            </Row>
          )}

          {/* Date chips — horizontally scrollable */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.sm }}
          >
            {dates.map((day) => {
              const isSelected = selectedDateId === day.id;
              const isDisabled = day.isDisabled;

              return (
                <Pressable
                  key={day.id}
                  onPress={() => !isDisabled && dispatch(selectDate(day.id))}
                  disabled={isDisabled}
                  style={[
                    styles.dayCard,
                    {
                      backgroundColor: isSelected ? theme.colors.surfaceInverse : theme.colors.surface,
                      borderColor: isSelected ? theme.colors.surfaceInverse : theme.colors.border,
                      opacity: isDisabled ? 0.4 : 1 },
                  ]}
                >
                  <ThemedText
                    variant="captionStrong" style={{
                      color: isSelected ? theme.colors.textOnActive : theme.colors.textSecondary,
                      textTransform: 'uppercase',
                      fontSize: 9,
                      letterSpacing: 0.6 }}
                  >
                    {day.label}
                  </ThemedText>
                  <ThemedText
                    variant="h3"
                    style={{
                      color: isSelected ? theme.colors.textOnActive : theme.colors.text,
                      marginTop: 2 }}
                  >
                    {day.dateNum}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Slot grid — 2 columns */}
          <Row gap="sm" justify="space-between" style={{ flexWrap: 'wrap', marginTop: spacing.sm }}>
            {slots.slice(0, 6).map((slot) => {
              const isSelected = selectedSlotId === slot.id;
              const disabled = slot.status === 'past' || slot.status === 'full';

              let statusColor = theme.colors.textSecondary;
              let statusText = 'Available';
              let slotBg = theme.colors.surface;
              let borderCol = theme.colors.border;

              if (slot.status === 'past') {
                statusColor = theme.colors.textMuted;
                statusText = 'Past';
                slotBg = theme.colors.background;
              } else if (slot.status === 'full') {
                statusColor = theme.colors.danger;
                statusText = 'Full';
                slotBg = theme.colors.dangerSurface;
                borderCol = theme.colors.dangerBorder;
              } else if (slot.status === 'fast_filling') {
                statusColor = theme.colors.warning;
                statusText = '⚡ Fast filling';
                slotBg = theme.colors.warningSurface;
                borderCol = theme.colors.warningBorder;
              }

              if (isSelected) {
                slotBg = theme.colors.surfaceInverse;
                borderCol = theme.colors.surfaceInverse;
              }

              return (
                <Pressable
                  key={slot.id}
                  onPress={() => handleSlotSelect(slot.id, slot.status)}
                  disabled={disabled}
                  style={[
                    styles.slotCell,
                    {
                      width: '48.5%',
                      marginBottom: 6,
                      borderColor: borderCol,
                      backgroundColor: slotBg,
                      opacity: disabled ? 0.6 : 1 },
                  ]}
                >
                  <ThemedText
                    variant="bodyStrong"
                    style={{
                      color: isSelected ? theme.colors.textOnActive : theme.colors.text,
                      fontSize: 11 }}
                  >
                    {slot.label}
                  </ThemedText>
                  <ThemedText
                    variant="captionStrong" style={{
                      color: isSelected ? theme.colors.textOnActive : statusColor,
                      marginTop: 2,
                      fontSize: 9 }}
                  >
                    {statusText}
                  </ThemedText>
                </Pressable>
              );
            })}
          </Row>

          <Pressable
            onPress={() => router.push('/(app)/grocery-slot-picker')}
            style={{ paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.xs }}
          >
            <ThemedText variant="caption" color="textSecondary">
              Showing 6 of {slots.length} slots ·{' '}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>
                See all slots →
              </ThemedText>
            </ThemedText>
          </Pressable>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  timingToggle: { borderRadius: radii.card, padding: spacing.xs },
  timingPill: { flex: 1, paddingVertical: 11, alignItems: 'center', borderRadius: 9 },
  timingPillActive: {
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2 },
  instantInfo: {
    marginTop: spacing.md,
    borderWidth: 1,
    borderRadius: radii.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md },
  instantBolt: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3 },
  slotSummary: {
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: 1,
    marginBottom: spacing.md },
  slotSummaryIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center' },
  changeBtn: {
    borderWidth: 1,
    borderRadius: radii.md,
    paddingVertical: 5,
    paddingHorizontal: 10 },
  dayCard: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    borderRadius: radii.lg,
    borderWidth: 1.5,
    minWidth: 64 },
  slotCell: {
    borderWidth: 1.5,
    borderRadius: radii.lg,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    alignItems: 'center' } });

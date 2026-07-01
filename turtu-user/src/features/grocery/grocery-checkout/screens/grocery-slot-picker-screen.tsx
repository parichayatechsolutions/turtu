import React, { useState, useMemo, useEffect } from 'react';
import { View, ScrollView, Pressable, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon, ArrowLeft, X, Zap, Clock, Info, Check, XCircle, AlertCircle, Calendar, Map, Thermometer, Ban, ChevronRight } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';

import {
  setTimingMode, selectDate, selectSlot
} from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import {
  selectTimingMode, selectSelectedDateId, selectSelectedSlotId, selectSelectedAddress, selectIsPeakDemand } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { generateDeliverySlots } from '@/features/grocery/grocery-checkout/constants';

export function GrocerySlotPickerScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  
  // ── Redux state for initial values ──
  const storedTimingMode = useAppSelector(selectTimingMode);
  const storedDateId = useAppSelector(selectSelectedDateId);
  const storedSlotId = useAppSelector(selectSelectedSlotId);
  const address = useAppSelector(selectSelectedAddress);
  const bill = useAppSelector(selectGroceryBillBreakdown);
  const globalPeakDemand = useAppSelector(selectIsPeakDemand);

  // ── Local state for unconfirmed changes ──
  const [localMode, setLocalMode] = useState(storedTimingMode);
  const [localDateId, setLocalDateId] = useState(storedDateId || 'day-0');
  const [localSlotId, setLocalSlotId] = useState(storedSlotId);
  const [isConfirming, setIsConfirming] = useState(false);

  // ── Derived Data ──
  const addressName = address ? address.details.split(',')[0] : 'Koramangala 1st Block';
  
  const dates = useMemo(() => {
    const arr = [];
    const today = new Date();
    const dayLabels = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
    const monthLabels = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push({
        id: `day-${i}`,
        index: i,
        dayName: dayLabels[d.getDay()],
        dateNum: d.getDate().toString(),
        month: monthLabels[d.getMonth()],
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${dayLabels[d.getDay()][0] + dayLabels[d.getDay()].slice(1).toLowerCase()}` });
    }
    return arr;
  }, []);

  const currentDayIndex = parseInt(localDateId.replace('day-', ''), 10) || 0;
  const slots = useMemo(() => generateDeliverySlots(currentDayIndex), [currentDayIndex]);
  const activeDate = dates.find(d => d.id === localDateId);
  const activeSlot = slots.find(s => s.id === localSlotId);
  
  const isPeakDemand = globalPeakDemand || activeSlot?.status === 'fast_filling';

  // Auto-refresh ETA
  const [eta, setEta] = useState('20–25');
  useEffect(() => {
    const t = setInterval(() => {
      // Dummy refresh
      setEta((prev) => prev === '20–25' ? '22–27' : '20–25');
    }, 60000);
    return () => clearInterval(t);
  }, []);

  const instantEta = isPeakDemand ? '45–60' : eta;

  // ── Handlers ──
  const handleClose = () => {
    router.back();
  };

  const handleConfirm = () => {
    if (isConfirming) return;
    setIsConfirming(true);
    
    dispatch(setTimingMode(localMode));
    if (localMode === 'schedule') {
      dispatch(selectDate(localDateId));
      if (localSlotId) dispatch(selectSlot(localSlotId));
    }
    
    setTimeout(() => {
      setIsConfirming(false);
      router.push('/(app)/grocery-checkout');
    }, 400);
  };

  // ── Render Helpers ──
  const isConfirmDisabled = localMode === 'schedule' && !localSlotId;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.surface }}>
      {/* ── Top Nav ── */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <Row align="center" gap="md" style={{ marginBottom: 14 }}>
          <Pressable
            onPress={handleClose}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.background,
                opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h2">
              Choose delivery time
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              to <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{addressName}</ThemedText>
            </ThemedText>
          </View>
          <Pressable
            onPress={handleClose}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.background,
                opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Icon icon={X} size="sm" color={theme.colors.text} strokeWidth={2.5} />
          </Pressable>
        </Row>

        {/* Mode Toggle */}
        <View style={[styles.modeToggle, { backgroundColor: theme.colors.background }]}>
          <Pressable
            onPress={() => setLocalMode('instant')}
            style={[
              styles.modePill,
              localMode === 'instant' && [styles.modePillActive, { backgroundColor: theme.colors.surface }]
            ]}
          >
            <Icon icon={Zap} size={14} color={localMode === 'instant' ? theme.colors.primary : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: localMode === 'instant' ? theme.colors.text : theme.colors.textSecondary }}>
              Instant
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => setLocalMode('schedule')}
            style={[
              styles.modePill,
              localMode === 'schedule' && [styles.modePillActive, { backgroundColor: theme.colors.surface }]
            ]}
          >
            <Icon icon={Clock} size={14} color={localMode === 'schedule' ? theme.colors.primary : theme.colors.textSecondary} />
            <ThemedText variant="bodyStrong" style={{ fontSize: 13, color: localMode === 'schedule' ? theme.colors.text : theme.colors.textSecondary }}>
              Schedule
            </ThemedText>
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={{ paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── INSTANT PANEL ── */}
        {localMode === 'instant' && (
          <View style={styles.panel}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryHover]}
              style={styles.hero}
            >
              <View style={[styles.heroBlur1, { backgroundColor: theme.colors.muteGlow }]} />
              <View style={[styles.heroBlur2, { backgroundColor: theme.colors.accentGlow }]} />
              
              <View style={[styles.boltCircle, { backgroundColor: isPeakDemand ? theme.colors.warning : theme.colors.accent }]}>
                <Icon icon={Zap} size={28} color={isPeakDemand ? theme.colors.accentOn : theme.colors.accentOn} />
              </View>
              <ThemedText variant="caption" style={[styles.etaLabel, { color: theme.colors.textOverlaySecondary }]}>DELIVERY IN</ThemedText>
              <ThemedText variant="h1" style={[styles.etaValue, { color: theme.colors.textOnDark }]}>
                <ThemedText variant="h1" style={{ color: isPeakDemand ? theme.colors.warning : theme.colors.accent }}>{instantEta}</ThemedText> min
              </ThemedText>
              {isPeakDemand ? (
                <>
                  <ThemedText variant="small" style={{ color: theme.colors.textOverlaySecondary, marginBottom: spacing.md }}>
                    High demand · still delivering · No extra charge
                  </ThemedText>
                  <View style={{ backgroundColor: theme.colors.warning, paddingHorizontal: 10, paddingVertical: spacing.xs, borderRadius: radii.card, flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                    <Icon icon={Zap} size={12} color={theme.colors.accentOn} />
                    <ThemedText variant="captionStrong" style={{ color: theme.colors.accentOn, fontSize: 10, textTransform: 'uppercase' }}>
                      Peak Demand · Delivery Delayed
                    </ThemedText>
                  </View>
                </>
              ) : (
                <ThemedText variant="small" style={{ color: theme.colors.textOverlaySecondary }}>
                  to <ThemedText variant="smallStrong" style={{ color: theme.colors.textOnDark }}>{addressName}</ThemedText> · No extra charge
                </ThemedText>
              )}
            </LinearGradient>

            <View style={{ padding: spacing.lg, gap: spacing.md }}>
              <FeatureCard
                icon={Check} iconBg={theme.colors.successSurface} iconColor={theme.colors.success}
                title="Free delivery"
                sub={bill.deliveryFree ? `Above ₹499 · You're in. Saves ₹${bill.deliveryFeeInPaise / 100}` : 'Add more items for free delivery'}
              />
              <FeatureCard
                icon={Map} iconBg={theme.colors.warningSurface} iconColor={theme.colors.warning}
                title="Tracked delivery"
                sub="Live updates from packing to your door"
              />
              <FeatureCard
                icon={Thermometer} iconBg={theme.colors.infoSurface} iconColor={theme.colors.info}
                title="Cold-chain delivery"
                sub="All temperature-sensitive items kept fresh"
              />
            </View>

            <PolicyCard
              text={<><ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>How instant works:</ThemedText> We pack from our nearby dark store and a partner heads to you. ETA varies with demand and is updated live.</>}
            />
          </View>
        )}

        {/* ── SCHEDULE PANEL ── */}
        {localMode === 'schedule' && (
          <View style={styles.panel}>
            {/* Date Row */}
            <View style={[styles.dateRowWrap, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.sm }}>
                {dates.map((d) => {
                  const isActive = localDateId === d.id;
                  const is7DayFullyBooked = d.index === 1;
                  const is1DayFullyBooked = d.index === 3;
                  const isFullyBooked = is7DayFullyBooked || is1DayFullyBooked;
                  const hasFast = !isFullyBooked && (d.index === 0 || d.index === 2);
                  return (
                    <Pressable
                      key={d.id}
                      onPress={() => {
                        setLocalDateId(d.id);
                        setLocalSlotId('');
                        if (isFullyBooked) {
                          toast.show(
                            is7DayFullyBooked 
                              ? 'All slots are fully booked.' 
                              : `${d.index === 0 ? 'Today' : d.index === 1 ? 'Tomorrow' : d.dayName} is fully booked — try another day`, 
                            'error'
                          );
                        }
                      }}
                      style={[
                        styles.dateCard,
                        {
                          backgroundColor: isActive ? theme.colors.surfaceInverse : theme.colors.surface,
                          borderColor: isActive ? theme.colors.surfaceInverse : theme.colors.border }
                      ]}
                    >
                      {hasFast && <View style={[styles.dateDot, { backgroundColor: theme.colors.warning }]} />}
                      {isFullyBooked && <View style={[styles.dateDot, { backgroundColor: theme.colors.danger }]} />}
                      <ThemedText variant="caption" style={[styles.dateDay, { color: isActive ? theme.colors.textOnActive : theme.colors.textSecondary }]}>
                        {d.index === 0 ? 'TODAY' : d.index === 1 ? 'TOMORROW' : d.dayName}
                      </ThemedText>
                      <ThemedText variant="h2" style={[styles.dateNum, { color: isActive ? theme.colors.textOnActive : theme.colors.text }]}>
                        {d.dateNum}
                      </ThemedText>
                      <ThemedText variant="caption" style={[styles.dateMonth, { color: isActive ? theme.colors.textOnActive : theme.colors.textSecondary }]}>
                        {d.month}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* Edge Case: Selected day is fully booked */}
            {(currentDayIndex === 1 || currentDayIndex === 3) ? (
              <View style={{ padding: spacing.lg }}>
                <View style={{ borderWidth: 1, borderColor: theme.colors.border, borderRadius: radii.cardLg, padding: spacing.xxl, alignItems: 'center', backgroundColor: theme.colors.surface, borderStyle: 'dashed' }}>
                  <View style={{ width: 48, height: 48, borderRadius: radii.sheet, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg }}>
                    <Icon icon={Ban} size={24} color={theme.colors.textSecondary} />
                  </View>
                  <ThemedText variant="h3" style={{ marginBottom: spacing.sm, textAlign: 'center' }}>
                    {currentDayIndex === 1 ? 'All slots fully booked' : 'No slots available'}
                  </ThemedText>
                  <ThemedText variant="small" color="textSecondary" style={{ textAlign: 'center', marginBottom: spacing.xl, lineHeight: 20 }}>
                    {currentDayIndex === 1 
                      ? 'No slots available across the next 7 days. Switch to instant delivery to get your order in 20–25 minutes.'
                      : 'All slots for this day are fully booked. Try a different day or switch to instant delivery.'}
                  </ThemedText>
                  <Button
                    title="Switch to Instant"
                    variant="ink"
                    size="md"
                    onPress={() => setLocalMode('instant')}
                    style={{ paddingHorizontal: spacing.xxl }}
                  />
                </View>
              </View>
            ) : (
              <View style={{ padding: spacing.lg }}>
                <View style={{ marginBottom: 14 }}>
                <ThemedText variant="h3">
                  Slots for <ThemedText variant="h3" style={{ color: theme.colors.primary, fontStyle: 'italic' }}>{activeDate?.label}</ThemedText>
                </ThemedText>
                <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                  Tap a 1-hour window that works for you
                </ThemedText>
              </View>

              <Row align="center" gap="md" style={[styles.legend, { backgroundColor: theme.colors.surface }]}>
                <Row align="center" gap="xs"><View style={[styles.legendDot]} /><ThemedText variant="caption">Available</ThemedText></Row>
                <Row align="center" gap="xs"><View style={[styles.legendDot, { borderColor: theme.colors.warning, backgroundColor: theme.colors.warning }]} /><ThemedText variant="caption">Fast filling</ThemedText></Row>
                <Row align="center" gap="xs"><View style={[styles.legendDot, { borderColor: theme.colors.danger, backgroundColor: theme.colors.danger }]} /><ThemedText variant="caption">Full</ThemedText></Row>
                <Row align="center" gap="xs"><Icon icon={Ban} size={14} color={theme.colors.textMuted} /><ThemedText variant="caption">Past / Unavailable</ThemedText></Row>
              </Row>

              <Row gap="sm" justify="space-between" style={{ flexWrap: 'wrap' }}>
                {slots.map((slot) => {
                  const isSelected = localSlotId === slot.id;
                  const isPast = slot.status === 'past';
                  const isFull = slot.status === 'full';
                  const isFast = slot.status === 'fast_filling';
                  
                  let bg = theme.colors.surface;
                  let border = theme.colors.border;
                  let statusColor = theme.colors.success;
                  let statusText = 'Available';
                  
                  if (isPast) {
                    bg = theme.colors.background;
                    statusColor = theme.colors.textMuted;
                    statusText = 'Past';
                  } else if (isFull) {
                    bg = theme.colors.dangerSurface;
                    border = theme.colors.dangerBorder;
                    statusColor = theme.colors.danger;
                    statusText = 'Full';
                  } else if (isFast) {
                    bg = theme.colors.warningSurface;
                    border = theme.colors.warningBorder;
                    statusColor = theme.colors.warning;
                    statusText = 'Fast filling';
                  }
                  
                  if (isSelected) {
                    bg = theme.colors.surfaceInverse;
                    border = theme.colors.surfaceInverse;
                  }

                  return (
                    <Pressable
                      key={slot.id}
                      onPress={() => {
                        if (isFull || isPast) {
                          toast.show('This slot is unavailable.', 'error');
                          return;
                        }
                        setLocalSlotId(slot.id);
                      }}
                      style={[
                        styles.slotCell,
                        { backgroundColor: bg, borderColor: border, opacity: isPast || isFull ? 0.5 : 1 }
                      ]}
                    >
                      <ThemedText variant="bodyStrong" style={[styles.slotTime, { color: isSelected ? theme.colors.textOnActive : theme.colors.text }]}>
                        {slot.label}
                      </ThemedText>
                      <Row align="center" justify="center" gap="xs">
                        {isFast && !isSelected && <Icon icon={Zap} size={10} color={statusColor} />}
                        {isSelected ? (
                          <ThemedText variant="captionStrong" style={{ color: theme.colors.textOnActive }}>
                            <Icon icon={Check} size={10} color={theme.colors.textOnActive} /> Selected
                          </ThemedText>
                        ) : (
                          <ThemedText variant="captionStrong" style={{ color: statusColor, fontSize: 10 }}>
                            {statusText}
                          </ThemedText>
                        )}
                      </Row>
                      {isFast && !isSelected && (
                        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, fontSize: 9, fontStyle: 'italic', marginTop: spacing.xs }}>
                          Limited capacity
                        </ThemedText>
                      )}
                    </Pressable>
                  );
                })}
              </Row>
            </View>
            )}

            <PolicyCard
              text={
                <ThemedText variant="caption" color="textSecondary" style={{ lineHeight: 18 }}>
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Schedule policy:</ThemedText> You can book a slot up to <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>7 days</ThemedText> in advance. Cancel for free up to 1 hour before your slot.
                  {'\n'}
                  <ThemedText
                    variant="captionStrong" style={{ color: theme.colors.text, textDecorationLine: 'underline' }}
                    onPress={() => console.log('Read more policy clicked')}
                  >
                    Read more
                  </ThemedText>
                </ThemedText>
              }
            />
          </View>
        )}
      </ScrollView>

      {/* ── Action Bar ── */}
      <View style={[styles.actionBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom + 12, 24) }]}>
        {/* Selection Summary */}
        {((localMode === 'instant') || (localMode === 'schedule' && localSlotId && activeSlot)) && (
          <Row align="center" gap="md" style={[styles.summaryBox, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
            <View style={[styles.summaryIcon, { backgroundColor: theme.colors.success }]}>
              <Icon icon={Check} size={16} color={theme.colors.textOnDark} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.success, letterSpacing: 0.6, fontSize: 10, textTransform: 'uppercase' }}>
                {localMode === 'instant' ? 'INSTANT DELIVERY' : 'SCHEDULED FOR'}
              </ThemedText>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.success, marginTop: 1 }}>
                {localMode === 'instant' ? `Instant · ${instantEta} min` : `${activeDate?.label} · ${activeSlot?.label}`}
              </ThemedText>
            </View>
          </Row>
        )}

        <Button
          title={isConfirmDisabled ? 'PICK A SLOT TO CONFIRM' : `CONFIRM ${localMode === 'instant' ? 'INSTANT' : 'SLOT'}`}
          variant="ink"
          size="lg"
          loading={isConfirming}
          disabled={isConfirmDisabled || isConfirming}
          onPress={handleConfirm}
          rightIcon={ChevronRight}
          style={{ height: 52 }}
        />
      </View>
    </SafeAreaView>
  );
}

// ── Sub-components ──

function FeatureCard({ icon: CardIcon, iconBg, iconColor, title, sub }: any) {
  const theme = useTheme();
  return (
    <Row align="center" gap="md" style={[styles.featureCard, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.featureIcon, { backgroundColor: iconBg }]}>
        <Icon icon={CardIcon} size={20} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText variant="bodyStrong" style={{ fontSize: 13, marginBottom: 2 }}>{title}</ThemedText>
        <ThemedText variant="caption" color="textSecondary" style={{ lineHeight: 16 }}>{sub}</ThemedText>
      </View>
    </Row>
  );
}

function PolicyCard({ text }: any) {
  const theme = useTheme();
  return (
    <Row align="flex-start" gap="sm" style={[styles.policyCard, { backgroundColor: theme.colors.surface }]}>
      <Icon icon={Info} size={20} color={theme.colors.info} style={{ marginTop: 2 }} />
      <ThemedText variant="caption" color="textSecondary" style={{ flex: 1, lineHeight: 18 }}>
        {text}
      </ThemedText>
    </Row>
  );
}

// ── Styles ──
const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingTop: spacing.lg, borderBottomWidth: 1 },
  iconBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderWidth: StyleSheet.hairlineWidth, borderRadius: radii.card },
  modeToggle: { flexDirection: 'row', borderRadius: radii.card, padding: spacing.xs },
  modePill: { flex: 1, paddingVertical: 11, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 6, borderRadius: 9 },
  modePillActive: { shadowColor: 'black', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 2 },
  panel: { flex: 1 },
  
  hero: { padding: spacing['3xl'], paddingBottom: 28, alignItems: 'center', position: 'relative', overflow: 'hidden' },
  heroBlur1: { position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: 90, opacity: 0.8 },
  heroBlur2: { position: 'absolute', bottom: -30, left: -30, width: 140, height: 140, borderRadius: 70, opacity: 0.8 },
  boltCircle: { width: 80, height: 80, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg, zIndex: 2 },
  etaLabel: { fontSize: 11, letterSpacing: 1.2, fontWeight: '700', marginBottom: 6, zIndex: 2 },
  etaValue: { fontSize: 42, marginBottom: spacing.sm, zIndex: 2 },
  
  featureCard: { borderRadius: 14, padding: 14, shadowColor: 'black', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
  featureIcon: { width: 40, height: 40, borderRadius: radii.card, alignItems: 'center', justifyContent: 'center' },
  policyCard: { margin: spacing.lg, borderRadius: radii.card, padding: 14, shadowColor: 'black', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
  
  dateRowWrap: { paddingVertical: 14, borderBottomWidth: 1 },
  dateCard: { borderWidth: 1.5, borderRadius: radii.card, paddingVertical: 10, paddingHorizontal: 14, alignItems: 'center', minWidth: 76, position: 'relative' },
  dateDot: { position: 'absolute', top: 4, right: 4, width: 6, height: 6, borderRadius: 3 },
  dateDay: { fontSize: 10, letterSpacing: 0.8, fontWeight: '700', marginBottom: 2 },
  dateNum: { fontSize: 18 },
  dateMonth: { fontSize: 9, letterSpacing: 0.6, fontWeight: '700', marginTop: 2 },
  
  legend: { padding: 10, paddingHorizontal: spacing.md, borderRadius: radii.lg, marginBottom: spacing.md },
  legendDot: { width: 8, height: 8, borderRadius: radii.xs, borderWidth: 1.5 },
  slotCell: { width: '48.5%', borderWidth: 1.5, borderRadius: radii.card, padding: spacing.md, alignItems: 'center', marginBottom: spacing.sm },
  slotTime: { fontSize: 13, marginBottom: spacing.xs },
  
  actionBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: spacing.lg, paddingTop: spacing.md, borderTopWidth: 1 },
  summaryBox: { padding: 10, borderRadius: radii.card, borderWidth: 1, borderStyle: 'dashed', marginBottom: 10 },
  summaryIcon: { width: 32, height: 32, borderRadius: radii.lg, alignItems: 'center', justifyContent: 'center' } });

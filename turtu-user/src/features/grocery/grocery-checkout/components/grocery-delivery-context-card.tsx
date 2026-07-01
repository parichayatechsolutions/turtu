import React, { useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Home, Store, Clock, Zap, Check } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import {
  selectSelectedAddress,
  selectTimingMode,
  selectSelectedDateId,
  selectSelectedSlotObject,
  selectIsPeakDemand } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { selectGroceryBillBreakdown } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import { setStep } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import { generateDeliveryDates } from '@/features/grocery/grocery-checkout/constants';

export function GroceryDeliveryContextCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const selectedAddress = useAppSelector(selectSelectedAddress);
  const timingMode = useAppSelector(selectTimingMode);
  const selectedDateId = useAppSelector(selectSelectedDateId);
  const selectedSlotObj = useAppSelector(selectSelectedSlotObject);
  const isPeakDemand = useAppSelector(selectIsPeakDemand);
  const bill = useAppSelector(selectGroceryBillBreakdown);

  const dates = useMemo(() => generateDeliveryDates(), []);

  if (!selectedAddress) return null;

  const commaIdx = selectedAddress.details.indexOf(',');
  const addrBold = commaIdx !== -1 ? selectedAddress.details.substring(0, commaIdx) : selectedAddress.details;
  const addrRest = commaIdx !== -1 ? selectedAddress.details.substring(commaIdx) : '';

  let AddrIcon = Home;
  let typeBg = theme.colors.successSurface;
  let typeColor = theme.colors.success;
  if (selectedAddress.type === 'work') {
    AddrIcon = Store;
    typeBg = theme.colors.infoSurface;
    typeColor = theme.colors.info;
  } else if (selectedAddress.type === 'other') {
    AddrIcon = Clock;
    typeBg = theme.colors.warningSurface;
    typeColor = theme.colors.warning;
  }

  const dateLabelText = dates.find((d) => d.id === selectedDateId)?.label ?? '';

  return (
    <>
      {/* ── Delivering to ──────────────────────────────────────────── */}
      <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
        <Row align="center" justify="space-between" style={{ marginBottom: spacing.md }}>
          <ThemedText
            variant="captionStrong" style={{
              color: theme.colors.textSecondary,
              letterSpacing: 1,
              textTransform: 'uppercase',
              fontSize: 11 }}
          >
            Delivering to
          </ThemedText>
          <Pressable onPress={() => dispatch(setStep(1))}>
            <ThemedText variant="small" color="primary" style={{ fontWeight: '700' }}>
              Change
            </ThemedText>
          </Pressable>
        </Row>
        <Row
          align="flex-start"
          gap="md"
          style={{ backgroundColor: theme.colors.surface, padding: spacing.md, borderRadius: radii.card }}
        >
          <View style={[styles.summaryIcon, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={AddrIcon} size={18} color={theme.colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={[styles.labelBadge, { backgroundColor: typeBg, alignSelf: 'flex-start', marginBottom: spacing.xs }]}>
              <ThemedText
                variant="captionStrong" style={{ color: typeColor, textTransform: 'uppercase', fontSize: 10 }}
              >
                {selectedAddress.label}
              </ThemedText>
            </View>
            <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>
              {selectedAddress.details}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: spacing.xs }}>
              {selectedAddress.contactName} · {selectedAddress.contactPhone}
            </ThemedText>
          </View>
        </Row>
      </Card>

      {/* ── Delivery time ──────────────────────────────────────────── */}
      <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
        <Row align="center" justify="space-between" style={{ marginBottom: spacing.md }}>
          <ThemedText
            variant="captionStrong" style={{
              color: theme.colors.textSecondary,
              letterSpacing: 1,
              textTransform: 'uppercase',
              fontSize: 11 }}
          >
            Delivery time
          </ThemedText>
          <Pressable onPress={() => router.push('/(app)/grocery-slot-picker')}>
            <ThemedText variant="small" color="primary" style={{ fontWeight: '700' }}>
              Change
            </ThemedText>
          </Pressable>
        </Row>
        <Row
          align="center"
          gap="md"
          style={{ backgroundColor: theme.colors.surface, padding: spacing.md, borderRadius: radii.card }}
        >
          <View
            style={[
              styles.summaryIcon,
              {
                backgroundColor: timingMode === 'instant'
                  ? theme.colors.warningSurface
                  : theme.colors.successSurface },
            ]}
          >
            {timingMode === 'instant' ? (
              <Icon icon={Zap} size={18} color={theme.colors.warning} />
            ) : (
              <Icon icon={Check} size={18} color={theme.colors.primary} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="small" color="text">
              {timingMode === 'instant' ? (
                <>
                  <ThemedText variant="smallStrong">Instant delivery</ThemedText> · {isPeakDemand ? '45–60' : '20–25'} min
                </>
              ) : (
                <>
                  <ThemedText variant="smallStrong">{dateLabelText}</ThemedText>
                  {selectedSlotObj ? ` · ${selectedSlotObj.label}` : ''}
                </>
              )}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
              {bill.deliveryFree ? 'Free delivery' : `Delivery ₹${(bill.deliveryFeeInPaise / 100).toFixed(0)}`} · {isPeakDemand ? <ThemedText variant="captionStrong" style={{ color: theme.colors.warning }}>Peak demand</ThemedText> : 'Cold-chain enabled'}
            </ThemedText>
          </View>
        </Row>
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center' },
  labelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.sm } });

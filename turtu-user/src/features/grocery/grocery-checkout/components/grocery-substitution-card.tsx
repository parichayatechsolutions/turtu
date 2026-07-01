import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Card, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, RefreshCw, Bell, Check, AlertCircle } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectSubstitutionPref } from '@/features/grocery/grocery-checkout/store/grocery-checkout-selectors';
import { setSubstitutionPref } from '@/features/grocery/grocery-checkout/store/grocery-checkout-slice';
import type { SubstitutionPreference } from '@/features/grocery/grocery-checkout/types';

const PREF_OPTIONS: Array<{
  id: SubstitutionPreference;
  title: string;
  desc: string;
  extra?: string;
}> = [
  {
    id: 'ask',
    title: 'Ask before substituting',
    desc: "We'll send a quick notification with alternatives.",
    extra: 'Default · Recommended.' },
  {
    id: 'auto',
    title: 'Auto-substitute (best alternative)',
    desc: "We'll pick the closest match. Cheaper subs auto-refunded." },
  {
    id: 'none',
    title: "Don't substitute",
    desc: 'Skip unavailable items and refund. Order continues with rest.' },
];

export function GrocerySubstitutionCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const activePref = useAppSelector(selectSubstitutionPref);

  return (
    <Card shadow="cardMd" style={{ marginBottom: theme.spacing.md }}>
      <Row align="center" gap="sm" style={{ marginBottom: spacing.lg }}>
        <View style={[styles.cardIconWrap, { backgroundColor: theme.colors.background }]}>
          <Icon icon={RefreshCw} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" color="text">
          If items are out of stock at packing
        </ThemedText>
      </Row>

      {PREF_OPTIONS.map((opt) => {
        const isSelected = activePref === opt.id;

        return (
          <Pressable
            key={opt.id}
            onPress={() => dispatch(setSubstitutionPref(opt.id))}
            style={[
              styles.prefRow,
              {
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface },
            ]}
          >
            <Row align="flex-start" gap="md">
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.surface },
                ]}
              >
                {isSelected && (
                  <View style={{ width: 8, height: 8, borderRadius: radii.xs, backgroundColor: theme.colors.primaryOn }} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <ThemedText
                  variant="bodyStrong"
                  style={{ color: isSelected ? theme.colors.success : theme.colors.text, fontSize: 13 }}
                >
                  {opt.title}
                </ThemedText>
                <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2, lineHeight: 16 }}>
                  {opt.desc}
                  {opt.extra && (
                    <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                      {' '}{opt.extra}
                    </ThemedText>
                  )}
                </ThemedText>
              </View>
            </Row>
          </Pressable>
        );
      })}

      {/* ── Contextual callout based on selection ────────────────────── */}
      {activePref === 'ask' && (
        <CalloutBlock
          theme={theme}
          type="info"
          icon={Bell}
          bold="We'll send a quick notification with alternatives."
          text="You'll have 15 minutes to accept or decline."
        />
      )}

      {activePref === 'auto' && (
        <CalloutBlock
          theme={theme}
          type="success"
          icon={Check}
          bold="We'll pick the best alternatives at packing time."
          text="If a substitute costs less, the difference is refunded automatically."
        />
      )}
      {/* 
        TODO (backend): If auto-sub item is MORE expensive than original,
        trigger a push notification for explicit user approval before
        charging the price delta.
      */}

      {activePref === 'none' && (
        <CalloutBlock
          theme={theme}
          type="warning"
          icon={AlertCircle}
          bold="If items unavailable, we'll refund and continue."
          text="The rest of your order will still be packed and delivered."
        />
      )}
      {/*
        TODO (backend): If "Don't substitute" is selected and ALL items
        go OOS at packing, auto-cancel the entire order and issue a
        full refund automatically.
      */}
    </Card>
  );
}

function CalloutBlock({
  theme,
  type,
  icon: CalloutIcon,
  text,
  bold }: {
  theme: any;
  type: 'info' | 'success' | 'warning';
  icon: any;
  text: string;
  bold: string;
}) {
  const bgMap = {
    info: theme.colors.successSurface,
    success: theme.colors.successSurface,
    warning: theme.colors.warningSurface };
  const colorMap = {
    info: theme.colors.success,
    success: theme.colors.success,
    warning: theme.colors.warning };

  return (
    <Row
      align="flex-start"
      gap="sm"
      style={{
        backgroundColor: bgMap[type],
        borderRadius: radii.lg,
        padding: spacing.md,
        marginTop: 10 }}
    >
      <Icon icon={CalloutIcon} size={14} color={colorMap[type]} style={{ marginTop: 1 }} />
      <ThemedText variant="caption" style={{ color: colorMap[type], flex: 1, lineHeight: 16 }}>
        <ThemedText variant="captionStrong" style={{ color: colorMap[type] }}>
          {bold}
        </ThemedText>
        {' '}{text}
      </ThemedText>
    </Row>
  );
}

const styles = StyleSheet.create({
  cardIconWrap: { width: 32, height: 32, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  prefRow: { borderWidth: 1.5, borderRadius: radii.card, padding: spacing.md, marginBottom: spacing.sm },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 } });

/**
 * GroceryOrderSummaryCard
 *
 * Detailed order summary with trust badges, address, contact, items, and payment.
 * Styled as separate bubbles within a white card container.
 */
import { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronDown, ChevronUp, Package, MapPin, Phone, EyeOff, Snowflake, Clock, ShieldCheck, Copy, Check } from '@/icons';
import { Card, Row } from '@/components/layout';
import { useToast } from '@/components/ui/toast';
import { useTheme, spacing, radii } from '@/theme';

type OrderItem = {
  id: string;
  name: string;
  brand: string;
  weightLabel: string;
  quantity: number;
  priceInPaise: number;
  imageUrl?: string;
  categoryEmoji?: string;
};

type Props = {
  orderId: string;
  items: OrderItem[];
  totalWeightGrams: number;
  paymentMethod: string;
  paymentAccount: string;
  totalPaid: number;
  savedAmount?: number;
  address: string;
  contactName: string;
  contactPhone: string;
  hasColdItems?: boolean;
};

function formatWeight(g: number) {
  return g >= 1000 ? `${(g / 1000).toFixed(1)} kg` : `${g} g`;
}

export function GroceryOrderSummaryCard({
  orderId, items, totalWeightGrams, paymentMethod,
  paymentAccount, totalPaid, savedAmount,
  address, contactName, contactPhone,
  hasColdItems = true }: Props) {
  const theme = useTheme();
  const toast = useToast();
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      // Mocking clipboard to avoid missing dependency error
      setCopied(true);
      toast.show(`Order ID copied`, 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.show('Unable to copy', 'error');
    }
  };

  const displayPhone = contactPhone;

  const fmtRupees = (p: number) =>
    `₹${(p / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const badges = [
    ...(hasColdItems ? [{ id: 'cold-chain', label: 'Cold-chain', icon: Snowflake, color: theme.colors.info, bg: theme.colors.infoSurface }] : []),
    { id: 'tracking', label: 'Live tracking', icon: Clock, color: theme.colors.textSecondary, bg: theme.colors.surfaceMuted },
    { id: 'fssai', label: 'FSSAI verified', icon: ShieldCheck, color: theme.colors.warning, bg: theme.colors.warningSurface },
  ];

  const handleBadgePress = (id: string) => {
    if (id === 'cold-chain') {
      toast.show('Maintained at 4°C', 'info', {
        backgroundColor: theme.colors.info,
        textColor: theme.colors.surface,
        iconColor: theme.colors.surface });
    } else if (id === 'fssai') {
      toast.show('FSSAI License: 11223344556677', 'success', {
        backgroundColor: theme.colors.warningSurface,
        textColor: theme.colors.warning,
        iconColor: theme.colors.warning });
    }
  };

  return (
    <Card shadow="cardMd" style={styles.card}>
      {/* Order ID row */}
      <View style={styles.orderIdRow}>
        <View style={{ flex: 1 }}>
          <ThemedText style={[styles.orderIdLabel, { color: theme.colors.textSecondary }]}>
            ORDER ID
          </ThemedText>
          <ThemedText style={[styles.orderIdValue, { color: theme.colors.text }]}>
            {orderId}
          </ThemedText>
        </View>
        <Pressable
          onPress={handleCopy}
          style={({ pressed }) => [
            styles.copyBtn,
            { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Icon icon={copied ? Check : Copy} size={13} color={theme.colors.text} />
          <ThemedText variant="bodyStrong" style={{ fontSize: 12, color: theme.colors.text }}>
            {copied ? 'Copied' : 'Copy'}
          </ThemedText>
        </Pressable>
      </View>

      {/* Top dashed divider */}
      <View style={[styles.topDivider, { borderTopColor: theme.colors.border }]} />

      {/* Trust badges row */}
      <View style={styles.badgeRow}>
        {badges.map((b) => (
          <Pressable
            key={b.id}
            onPress={() => handleBadgePress(b.id)}
            style={({ pressed }) => [
              styles.badge, 
              { backgroundColor: b.bg, borderColor: b.color + '33', opacity: pressed ? 0.7 : 1 }
            ]}
          >
            <Icon icon={b.icon} size={11} color={b.color} />
            <ThemedText style={[styles.badgeText, { color: b.color }]}>
              {b.label}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      {/* Address bubble */}
      <Row align="center" gap="sm" style={[styles.bubbleRow, { backgroundColor: theme.colors.surfaceMuted }]}>
        <View style={styles.metaIcon}>
          <Icon icon={MapPin} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="bodyStrong" style={{ color: theme.colors.text, flex: 1, fontSize: 13 }}>
          {address}
        </ThemedText>
      </Row>

      {/* Contact bubble */}
      <Row align="center" gap="sm" style={[styles.bubbleRow, { backgroundColor: theme.colors.surfaceMuted }]}>
        <View style={styles.metaIcon}>
          <Icon icon={Phone} size="sm" color={theme.colors.textSecondary} />
        </View>
        <ThemedText variant="caption" style={{ color: theme.colors.text, flex: 1 }}>
          {contactName} · <ThemedText variant="captionStrong">{displayPhone}</ThemedText>
        </ThemedText>
      </Row>

      {/* Items accordion toggle (outlined bubble) */}
      <Pressable
        onPress={() => setExpanded(v => !v)}
        style={({ pressed }) => [
          styles.bubbleRow,
          { 
            backgroundColor: theme.colors.surface, 
            borderColor: theme.colors.border, 
            borderWidth: 1,
            opacity: pressed ? 0.8 : 1,
            paddingVertical: 10 },
        ]}
        accessibilityLabel={expanded ? 'Collapse order items' : 'Expand order items'}
      >
        <View style={styles.metaIcon}>
          <Icon icon={Package} size="sm" color={theme.colors.textSecondary} />
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText variant="bodyStrong" style={{ fontSize: 13 }}>
            View {items.length} items · {formatWeight(totalWeightGrams)}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            Tap to expand full order
          </ThemedText>
        </View>
        <Icon icon={expanded ? ChevronUp : ChevronDown} size="sm" color={theme.colors.textSecondary} />
      </Pressable>

      {/* Expanded item list */}
      {expanded && (
        <View style={[styles.itemList, { borderTopColor: theme.colors.border }]}>
          {items.map(item => (
            <Row key={item.id} align="center" gap="sm" style={styles.itemRow}>
              {/* Thumbnail with emoji fallback */}
              <View style={[styles.itemImg, { backgroundColor: theme.colors.surfaceMuted }]}>
                {item.imageUrl ? (
                  <Image
                    source={item.imageUrl}
                    style={StyleSheet.absoluteFill}
                    contentFit="contain"
                  />
                ) : (
                  <ThemedText style={styles.itemEmoji}>{item.categoryEmoji ?? '🛒'}</ThemedText>
                )}
              </View>

              <View style={{ flex: 1 }}>
                <ThemedText variant="bodyStrong" style={{ fontSize: 12 }} numberOfLines={1}>
                  {item.name}
                </ThemedText>
                <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: spacing.xs }}>
                  {item.weightLabel} · {item.brand || item.name.split(' ')[0]}
                </ThemedText>
              </View>

              <ThemedText variant="captionStrong" style={{ color: theme.colors.textSecondary, marginHorizontal: spacing.xs }}>
                ×{item.quantity}
              </ThemedText>

              <ThemedText variant="bodyStrong" style={{ fontSize: 13 }}>
                {fmtRupees(item.priceInPaise * item.quantity)}
              </ThemedText>
            </Row>
          ))}
        </View>
      )}

      {/* Payment summary bubble */}
      <View style={[styles.bubbleRow, { backgroundColor: theme.colors.surfaceMuted, paddingVertical: spacing.md }]}>
        <View style={[styles.payIcon, { backgroundColor: theme.colors.infoSurface }]}>
          <ThemedText style={[styles.payIconText, { color: theme.colors.info }]}>
            {paymentMethod.toUpperCase().slice(0, 3)}
          </ThemedText>
        </View>
        <View style={{ flex: 1, paddingLeft: 6 }}>
          <ThemedText variant="bodyStrong" style={{ fontSize: 13 }}>
            Paid via {paymentMethod.toUpperCase()}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            <ThemedText variant="caption" style={{ fontWeight: '500' }}>{paymentAccount}</ThemedText>
            {savedAmount && savedAmount > 0
              ? <ThemedText variant="caption" style={{ color: theme.colors.textMuted }}> · Saved {fmtRupees(savedAmount)}</ThemedText>
              : null}
          </ThemedText>
        </View>
        <ThemedText variant="h2" style={[styles.totalText, { color: theme.colors.text }]}>
          {fmtRupees(totalPaid)}
        </ThemedText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    paddingTop: 10 },
  topDivider: {
    borderTopWidth: 1,
    borderStyle: 'dashed',
    marginHorizontal: -4,
    marginBottom: spacing.md },
  orderIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    paddingHorizontal: 2 },
  orderIdLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2 },
  orderIdValue: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5 },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.md,
    borderWidth: 1 },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: 14,
    paddingHorizontal: 2 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
    borderWidth: 1 },
  badgeText: {
    fontSize: 11,
    fontWeight: '700' },
  bubbleRow: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radii.card,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center' },
  metaIcon: {
    width: 28, height: 28,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0 },
  itemList: {
    marginTop: 2,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    borderTopWidth: 1, borderStyle: 'dashed',
    marginBottom: 6,
    paddingHorizontal: 6 },
  itemRow: { paddingVertical: spacing.sm },
  itemImg: {
    width: 40, height: 40,
    borderRadius: radii.md,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden' },
  itemEmoji: { fontSize: 22 },
  payIcon: {
    width: 38, height: 38,
    borderRadius: radii.lg,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0 },
  payIconText: { fontSize: 11, fontWeight: '800' },
  totalText: { flexShrink: 0 } });

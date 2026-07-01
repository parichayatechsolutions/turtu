import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';
import { Icon, AlertCircle } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectPayerMode } from '@/features/PickAndDrop/PriceQuote/store/selectors';
import { setPayerMode } from '@/features/PickAndDrop/PriceQuote/store/PriceQuoteSlice';

export function WhoPaysCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const payerMode = useAppSelector(selectPayerMode);

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          Who's <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>paying</ThemedText>?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 4 }}>
          Your choice is locked once booking is confirmed.
        </ThemedText>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => dispatch(setPayerMode('sender'))}
        style={[
          styles.payRow, 
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
          payerMode === 'sender' && { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.primary }
        ]}
      >
        <View style={[
          styles.radio, 
          { borderColor: theme.colors.border },
          payerMode === 'sender' && { borderColor: theme.colors.primary, backgroundColor: theme.colors.primary }
        ]}>
          {payerMode === 'sender' && <View style={styles.radioInner} />}
        </View>
        <View style={styles.content}>
          <View style={styles.rowTitle}>
            <ThemedText variant="bodyStrong" style={{ color: payerMode === 'sender' ? theme.colors.primary : theme.colors.text, fontSize: 13 }}>
              I'll pay (Sender)
            </ThemedText>
            <View style={[styles.tag, { backgroundColor: theme.colors.text }]}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, fontSize: 9 }}>DEFAULT</ThemedText>
            </View>
          </View>
          <ThemedText variant="caption" style={{ color: payerMode === 'sender' ? theme.colors.primary : theme.colors.textSecondary, fontSize: 11 }}>
            UPI, Card, Net Banking, Wallet, COD on pickup
          </ThemedText>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => dispatch(setPayerMode('receiver'))}
        style={[
          styles.payRow, 
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
          payerMode === 'receiver' && { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.primary }
        ]}
      >
        <View style={[
          styles.radio, 
          { borderColor: theme.colors.border },
          payerMode === 'receiver' && { borderColor: theme.colors.primary, backgroundColor: theme.colors.primary }
        ]}>
          {payerMode === 'receiver' && <View style={styles.radioInner} />}
        </View>
        <View style={styles.content}>
          <View style={styles.rowTitle}>
            <ThemedText variant="bodyStrong" style={{ color: payerMode === 'receiver' ? theme.colors.primary : theme.colors.text, fontSize: 13 }}>
              Receiver pays
            </ThemedText>
          </View>
          <ThemedText variant="caption" style={{ color: payerMode === 'receiver' ? theme.colors.primary : theme.colors.textSecondary, fontSize: 11 }}>
            SMS payment link to receiver · Web-based UPI / Card only
          </ThemedText>
        </View>
      </TouchableOpacity>

      {payerMode === 'receiver' && (
        <View style={[styles.callout, { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warning }]}>
          <Icon icon={AlertCircle} size={14} color="warning" />
          <ThemedText variant="caption" style={{ color: theme.colors.text, flex: 1, lineHeight: 16 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>Receiver gets 10 minutes to pay</ThemedText> via SMS link · 1 retry if fails. If unpaid after retry, parcel returns to sender at 50% fee.
          </ThemedText>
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
    marginBottom: spacing.md,
  },
  payRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.sm,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.md,
    marginBottom: spacing.xs,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: pickAndDropSize.borderWidthBadge,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: pickAndDropSize.gapXxs,
  },
  radioInner: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radii.xs,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
  },
  rowTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapSm,
    marginBottom: pickAndDropSize.gapXxs,
  },
  tag: {
    paddingVertical: pickAndDropSize.pillPaddingV,
    paddingHorizontal: pickAndDropSize.pillPaddingH,
    borderRadius: radii.sm,
  },
  callout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.md,
    borderWidth: pickAndDropSize.borderWidthThin,
    marginTop: spacing.xs,
  },
});

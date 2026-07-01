import React from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, Check } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';

type ValidationState = 'idle' | 'error' | 'ok';

type WithdrawAmountEntryProps = {
  amountText: string;
  onChangeAmount: (text: string) => void;
  onMaxPress: () => void;
  maxAmountInPaise: number;
  minAmountInPaise: number;
  validationState: ValidationState;
  validationMessage: string;
  locked: boolean;
};

export function WithdrawAmountEntry({
  amountText,
  onChangeAmount,
  onMaxPress,
  maxAmountInPaise,
  minAmountInPaise,
  validationState,
  validationMessage,
  locked,
}: WithdrawAmountEntryProps) {
  const theme = useTheme();

  const handleChipPress = (amt: number) => {
    onChangeAmount(amt.toString());
  };

  const parsedAmt = parseInt(amountText || '0', 10);
  const is500 = parsedAmt === 500;
  const is1000 = parsedAmt === 1000;
  const isMax = parsedAmt === (maxAmountInPaise / 100);

  const getBorderColor = () => {
    if (validationState === 'error') return theme.colors.danger;
    if (validationState === 'ok') return theme.colors.success;
    return theme.colors.border;
  };

  return (
    <View style={[styles.container, { opacity: locked ? 0.5 : 1 }]} pointerEvents={locked ? 'none' : 'auto'}>
      <ThemedText variant="smallStrong" style={styles.label}>
        Enter amount
      </ThemedText>
      
      <Row align="center" style={[styles.inputWrap, { borderColor: getBorderColor(), backgroundColor: theme.colors.surface }]}>
        <ThemedText style={[styles.cur, { color: theme.colors.textMuted }]}>₹</ThemedText>
        <TextInput
          style={[styles.input, { color: theme.colors.text }]}
          value={amountText}
          onChangeText={onChangeAmount}
          keyboardType="numeric"
          placeholder="0"
          placeholderTextColor={theme.colors.border}
          editable={!locked}
        />
        <TouchableOpacity style={[styles.maxBtn, { backgroundColor: theme.colors.successSurface }]} onPress={onMaxPress} activeOpacity={0.8}>
          <ThemedText style={[styles.maxBtnText, { color: theme.colors.success }]}>MAX</ThemedText>
        </TouchableOpacity>
      </Row>

      <Row align="center" gap="xs" style={styles.msgRow}>
        {validationState === 'error' && <Icon icon={AlertCircle} size={12} color={theme.colors.danger} />}
        {validationState === 'ok' && <Icon icon={Check} size={12} color={theme.colors.success} strokeWidth={2.4} />}
        <ThemedText
          style={[
            styles.msg,
            validationState === 'error' && { color: theme.colors.danger, fontWeight: '600' },
            validationState === 'ok' && { color: theme.colors.success, fontWeight: '600' },
            validationState === 'idle' && { color: theme.colors.textMuted },
          ]}
        >
          {validationMessage}
        </ThemedText>
      </Row>

      <Row gap="sm" style={styles.chipsRow}>
        <TouchableOpacity
          style={[
            styles.chip,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
            is500 && { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface },
          ]}
          onPress={() => handleChipPress(500)}
          activeOpacity={0.8}
        >
          <ThemedText style={[styles.chipText, { color: is500 ? theme.colors.success : theme.colors.text }]}>
            ₹500
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chip,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
            is1000 && { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface },
          ]}
          onPress={() => handleChipPress(1000)}
          activeOpacity={0.8}
        >
          <ThemedText style={[styles.chipText, { color: is1000 ? theme.colors.success : theme.colors.text }]}>
            ₹1,000
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.chip,
            { borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
            isMax && { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface },
          ]}
          onPress={onMaxPress}
          activeOpacity={0.8}
        >
          <ThemedText style={[styles.chipText, { color: isMax ? theme.colors.success : theme.colors.text }]}>
            All
          </ThemedText>
        </TouchableOpacity>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.xl,
  },
  label: {
    marginBottom: spacing.sm,
  },
  inputWrap: {
    borderWidth: 1.5,
    borderRadius: radii.cardMd,
    paddingHorizontal: spacing.lg,
    height: 74,
  },
  cur: {
    fontFamily: fontFamilies.display,
    fontSize: 34,
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontFamily: fontFamilies.display,
    fontSize: 38,
    minWidth: 0,
    height: '100%',
  },
  maxBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 9,
  },
  maxBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  msgRow: {
    marginTop: spacing.sm,
    minHeight: 16,
  },
  msg: {
    fontSize: 11.5,
  },
  chipsRow: {
    marginTop: spacing.md,
  },
  chip: {
    flex: 1,
    height: 42,
    borderWidth: 1.5,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
    fontSize: 13,
    fontWeight: '700',
  },
});

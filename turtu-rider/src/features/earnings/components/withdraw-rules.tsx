import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';

export function WithdrawRules() {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ThemedText style={[styles.title, { color: theme.colors.textMuted }]}>
        PAYOUT RULES
      </ThemedText>

      <Row align="center" gap="sm" style={styles.ruleRow}>
        <Icon icon={Check} size={15} color={theme.colors.success} style={styles.ruleIco} />
        <ThemedText style={styles.ruleTxt}>
          Minimum withdrawal <Text style={styles.bold}>₹500</Text>
        </ThemedText>
      </Row>
      <Row align="center" gap="sm" style={styles.ruleRow}>
        <Icon icon={Check} size={15} color={theme.colors.success} style={styles.ruleIco} />
        <ThemedText style={styles.ruleTxt}>
          Maximum is your <Text style={styles.bold}>full balance</Text>
        </ThemedText>
      </Row>
      <Row align="center" gap="sm" style={styles.ruleRow}>
        <Icon icon={Check} size={15} color={theme.colors.success} style={styles.ruleIco} />
        <ThemedText style={styles.ruleTxt}>
          One withdrawal request <Text style={styles.bold}>per week</Text>
        </ThemedText>
      </Row>
      <Row align="center" gap="sm" style={styles.ruleRow}>
        <Icon icon={Check} size={15} color={theme.colors.success} style={styles.ruleIco} />
        <ThemedText style={styles.ruleTxt}>
          Admin approves & pays within <Text style={styles.bold}>24–48h</Text>
        </ThemedText>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.card,
    padding: spacing.md,
    marginTop: spacing.xl,
  },
  title: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  ruleRow: {
    paddingVertical: 4,
  },
  ruleIco: {
    marginTop: 1, // slight optical alignment
  },
  ruleTxt: {
    fontSize: 12,
  },
  bold: {
    fontWeight: '700',
  },
});

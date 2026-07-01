import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Row, Stack, Divider } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Calendar } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import type { WeeklyStatement } from '../types';

type StatementsListProps = {
  statements: WeeklyStatement[];
};

export function StatementsList({ statements }: StatementsListProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
      {statements.map((stmt, idx) => (
        <View key={stmt.id}>
          <Row align="center" gap="md" style={styles.statementRow}>
            <View style={[styles.stmtIconBox, { backgroundColor: theme.colors.successSurface }]}>
              <Icon icon={Calendar} color={theme.colors.success} size={18} />
            </View>
            <Stack style={{ flex: 1 }}>
              <ThemedText variant="smallStrong">{stmt.weekLabel}</ThemedText>
              <ThemedText variant="caption" color="textMuted">{stmt.metaLabel}</ThemedText>
            </Stack>
            <Stack align="flex-end">
              <ThemedText style={[styles.amount, { color: theme.colors.text }]}>
                {stmt.amountLabel}
              </ThemedText>
              <View style={[
                styles.statusBadge, 
                stmt.status === 'paid' ? { backgroundColor: theme.colors.successSurface } : { backgroundColor: theme.colors.warningSurface }
              ]}>
                <ThemedText variant="microStrong" style={[
                  stmt.status === 'paid' ? { color: theme.colors.success } : { color: theme.colors.warning }
                ]}>
                  {stmt.status === 'paid' ? 'Paid' : 'In progress'}
                </ThemedText>
              </View>
            </Stack>
          </Row>
          {idx < statements.length - 1 && <Divider spacing="none" />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: radii.cardMd,
    overflow: 'hidden',
  },
  statementRow: {
    padding: spacing.lg,
  },
  stmtIconBox: {
    width: 38,
    height: 38,
    borderRadius: radii.radioOuter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  statusBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.lg,
    marginTop: spacing.xs,
  },
});

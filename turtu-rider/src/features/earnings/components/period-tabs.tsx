import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing } from '@/theme/spacing';
import type { EarningsPeriod } from '../types';

type PeriodTabsProps = {
  period: EarningsPeriod;
  setPeriod: (p: EarningsPeriod) => void;
};

export function PeriodTabs({ period, setPeriod }: PeriodTabsProps) {
  const theme = useTheme();

  return (
    <Row style={[styles.tabs, { borderBottomColor: theme.colors.divider, backgroundColor: theme.colors.surface }]}>
      {(['today', 'week', 'lifetime'] as const).map(p => (
        <TouchableOpacity 
          key={p} 
          style={[
            styles.tab, 
            period === p && { borderBottomColor: theme.colors.primary }
          ]}
          onPress={() => setPeriod(p)}
        >
          <ThemedText 
            variant="smallStrong" 
            style={{ color: period === p ? theme.colors.primary : theme.colors.textSecondary }}
          >
            {p === 'today' ? 'Today' : p === 'week' ? 'This week' : 'Lifetime'}
          </ThemedText>
        </TouchableOpacity>
      ))}
    </Row>
  );
}

const styles = StyleSheet.create({
  tabs: {
    borderBottomWidth: 1,
    paddingHorizontal: spacing.lg,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 2.5,
    borderBottomColor: 'transparent',
  },
});

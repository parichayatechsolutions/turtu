import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';
import type { EarningsSummary, ChartDataPoint } from '../types';

type PeriodSummaryCardProps = {
  summary: EarningsSummary;
};

export function PeriodSummaryCard({ summary }: PeriodSummaryCardProps) {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <Row align="baseline" gap="sm">
        <ThemedText variant="display" style={{ color: theme.colors.text }}>
          <ThemedText variant="h2" style={{ color: theme.colors.primary, fontFamily: fontFamilies.display }}>₹</ThemedText>
          {summary.amountLabel}
        </ThemedText>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.primary }}>
          {summary.deltaLabel}
        </ThemedText>
      </Row>
      <ThemedText variant="caption" color="textMuted" style={{ marginTop: spacing.xs }}>
        {summary.subLabel}
      </ThemedText>
      
      {/* Chart */}
      <Row align="flex-end" justify="space-between" style={styles.chartContainer}>
        {summary.chartData.map((point: ChartDataPoint, index: number) => {
          const maxValue = Math.max(...summary.chartData.map(d => d.value), 1);
          const height = (point.value / maxValue) * 64 + 6;
          const isToday = index === summary.todayIndex;
          const isPeak = index === summary.peakIndex;
          
          let barColor: string = theme.colors.successSurface;
          if (isToday) barColor = theme.colors.accent;
          else if (isPeak) barColor = theme.colors.primary;

          return (
            <Stack key={index} align="center" gap="xs" style={{ flex: 1 }}>
              <View style={[styles.bar, { height, backgroundColor: barColor }]} />
              <ThemedText variant="microStrong" color="textMuted">
                {point.label}
              </ThemedText>
            </Stack>
          );
        })}
      </Row>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radii.cardLg,
  },
  chartContainer: {
    height: 78,
    marginTop: spacing.lg,
  },
  bar: {
    width: '100%',
    maxWidth: 26,
    borderTopLeftRadius: radii.sm,
    borderTopRightRadius: radii.sm,
  },
});

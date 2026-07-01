import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, CheckCircle2, TrendingUp, Clock, MapPin } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import type { PerformanceMetrics } from '../types';

type PerformanceGridProps = {
  metrics: PerformanceMetrics;
};

export function PerformanceGrid({ metrics }: PerformanceGridProps) {
  const theme = useTheme();

  return (
    <View style={styles.metricsGrid}>
      <Card style={styles.metricCard}>
        <View style={[styles.metricIconBox, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={CheckCircle2} color={theme.colors.success} size={18} />
        </View>
        <ThemedText variant="h2">{metrics.completedOrders}</ThemedText>
        <ThemedText variant="caption" color="textMuted">Completed orders</ThemedText>
      </Card>
      
      <Card style={styles.metricCard}>
        <View style={[styles.metricIconBox, { backgroundColor: theme.colors.warningSurface }]}>
          <Icon icon={TrendingUp} color={theme.colors.warning} size={18} />
        </View>
        <ThemedText variant="h2">{metrics.acceptanceRate}</ThemedText>
        <ThemedText variant="caption" color="textMuted">Acceptance rate</ThemedText>
      </Card>
      
      <Card style={styles.metricCard}>
        <View style={[styles.metricIconBox, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={Clock} color={theme.colors.success} size={18} />
        </View>
        <ThemedText variant="h2">{metrics.onTimeRate}</ThemedText>
        <ThemedText variant="caption" color="textMuted">On-time rate</ThemedText>
      </Card>
      
      <Card style={styles.metricCard}>
        <View style={[styles.metricIconBox, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={MapPin} color={theme.colors.success} size={18} />
        </View>
        <ThemedText variant="h2">{metrics.distanceRidden}</ThemedText>
        <ThemedText variant="caption" color="textMuted">Distance ridden</ThemedText>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  metricCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: radii.cardMd,
  },
  metricIconBox: {
    width: 32,
    height: 32,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
});

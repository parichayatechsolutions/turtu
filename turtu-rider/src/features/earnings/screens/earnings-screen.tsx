import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Screen, Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing } from '@/theme/spacing';

import { useGetEarningsSummaryQuery, useGetRatingsQuery, useGetStatementsQuery } from '../services/earnings-api';
import type { EarningsPeriod } from '../types';

import { EarningsHero } from '../components/earnings-hero';
import { PeriodTabs } from '../components/period-tabs';
import { PeriodSummaryCard } from '../components/period-summary-card';
import { PerformanceGrid } from '../components/performance-grid';
import { RatingsSection } from '../components/ratings-section';
import { StatementsList } from '../components/statements-list';
import { EmptyEarningsState } from '../components/empty-earnings-state';

export function EarningsScreen() {
  const theme = useTheme();
  const [period, setPeriod] = useState<EarningsPeriod>('today');
  const [testFirstWeek, setTestFirstWeek] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'statements'>('overview');

  const { data: earningsResponse, isLoading: isLoadingEarnings } = useGetEarningsSummaryQuery();
  const { data: ratingsSummary, isLoading: isLoadingRatings } = useGetRatingsQuery();
  const { data: statements, isLoading: isLoadingStatements } = useGetStatementsQuery();

  if (isLoadingEarnings || isLoadingRatings || isLoadingStatements) {
    return (
      <Screen>
        <View style={styles.center}>
          <ThemedText variant="body" color="textMuted">Loading earnings...</ThemedText>
        </View>
      </Screen>
    );
  }

  if (!earningsResponse || !ratingsSummary || !statements) {
    return (
      <Screen>
        <View style={styles.center}>
          <ThemedText variant="body" color="danger">Failed to load data.</ThemedText>
        </View>
      </Screen>
    );
  }

  const summary = earningsResponse.summary[period];
  const metrics = earningsResponse.metrics[period];

  const isFirstWeek = testFirstWeek !== null ? testFirstWeek : !earningsResponse.hasCompletedFirstTrip;

  if (isFirstWeek) {
    return (
      <View style={styles.container}>
        <EarningsHero 
          availableBalanceLabel="0" 
          onHelpPress={() => setTestFirstWeek(!isFirstWeek)} 
          onStatementsPress={() => setViewMode('statements')}
        />
        <PeriodTabs period={period} setPeriod={(p) => { setPeriod(p); setViewMode('overview'); }} />

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {viewMode === 'statements' ? (
            <>
              <Row justify="space-between" align="center" style={[styles.sectionHeader, styles.firstSectionHeader]}>
                <ThemedText variant="smallStrong">Weekly statements</ThemedText>
                <ThemedText variant="smallStrong" style={{ color: theme.colors.primary }}>
                  How payouts work
                </ThemedText>
              </Row>
              <StatementsList statements={statements} />
            </>
          ) : (
            <>
              <Row justify="space-between" align="center" style={[styles.sectionHeader, styles.firstSectionHeader]}>
                <ThemedText variant="smallStrong">Today</ThemedText>
              </Row>
              <EmptyEarningsState />
            </>
          )}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <EarningsHero 
        availableBalanceLabel={earningsResponse.availableBalanceLabel} 
        onHelpPress={() => setTestFirstWeek(!isFirstWeek)} 
        onStatementsPress={() => setViewMode('statements')}
      />
      <PeriodTabs period={period} setPeriod={(p) => { setPeriod(p); setViewMode('overview'); }} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {viewMode === 'statements' ? (
          <>
            <Row justify="space-between" align="center" style={[styles.sectionHeader, styles.firstSectionHeader]}>
              <ThemedText variant="smallStrong">Weekly statements</ThemedText>
              <ThemedText variant="smallStrong" style={{ color: theme.colors.primary }}>
                How payouts work
              </ThemedText>
            </Row>
            <StatementsList statements={statements} />
          </>
        ) : (
          <>
            <Row justify="space-between" align="center" style={[styles.sectionHeader, styles.firstSectionHeader]}>
              <ThemedText variant="smallStrong">
                {period === 'today' ? 'Today · Fri 23 May' : period === 'week' ? 'This week · 19–25 May' : 'Lifetime · since Jan 2024'}
              </ThemedText>
            </Row>

            <PeriodSummaryCard summary={summary} />

            <ThemedText variant="smallStrong" style={styles.sectionHeader}>
              Performance
            </ThemedText>
            <PerformanceGrid metrics={metrics} />

            <ThemedText variant="smallStrong" style={styles.sectionHeader}>
              Your ratings
            </ThemedText>
            <RatingsSection ratingsSummary={ratingsSummary} />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['23'], // Large bottom padding for tab bar
  },
  sectionHeader: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  firstSectionHeader: {
    marginTop: 2,
  },
});

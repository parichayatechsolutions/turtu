import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Card, Row, Stack, Divider } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import type { RatingsSummary } from '../types';

type RatingsSectionProps = {
  ratingsSummary: RatingsSummary;
};

export function RatingsSection({ ratingsSummary }: RatingsSectionProps) {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <View>
      <TouchableOpacity activeOpacity={0.9} onPress={() => setIsExpanded(!isExpanded)}>
        <Card style={styles.card}>
          <Row>
            <Stack align="center" style={styles.half}>
              <Row align="center" gap="xs">
                <ThemedText variant="display" style={{ color: theme.colors.text }}>
                  {ratingsSummary.fromCustomers}
                </ThemedText>
                <Icon icon={Star} color={theme.colors.accent} size={20} fill={theme.colors.accent} />
              </Row>
              <ThemedText variant="caption" color="textMuted" style={{ marginTop: spacing.xs }}>
                From customers
              </ThemedText>
              <ThemedText style={[styles.ratingCount, { color: theme.colors.steel }]}>
                {ratingsSummary.fromCustomersCount} ratings
              </ThemedText>
            </Stack>
        
            <Divider orientation="vertical" />
        
            <Stack align="center" style={styles.half}>
              <Row align="center" gap="xs">
                <ThemedText variant="display" style={{ color: theme.colors.text }}>
                  {ratingsSummary.givenToCustomers}
                </ThemedText>
                <Icon icon={Star} color={theme.colors.accent} size={20} fill={theme.colors.accent} />
              </Row>
              <ThemedText variant="caption" color="textMuted" style={{ marginTop: spacing.xs }}>
                {isExpanded ? 'You gave' : 'You gave customers'}
              </ThemedText>
              <ThemedText style={[styles.ratingCount, { color: theme.colors.steel }]}>
                {ratingsSummary.givenToCustomersCount} rated
              </ThemedText>
            </Stack>
          </Row>

          {isExpanded && (
            <View style={[styles.distContainer, { borderTopColor: theme.colors.divider }]}>
              {ratingsSummary.starDistribution.map((dist, i) => (
                <Row key={i} align="center" gap="sm" style={styles.distRow}>
                  <ThemedText variant="caption" color="textMuted" style={styles.distStar}>
                    {dist.stars}
                  </ThemedText>
                  <View style={[styles.distBar, { backgroundColor: theme.colors.surfaceMuted }]}>
                    <View style={[styles.distFill, { width: `${dist.percentage}%`, backgroundColor: theme.colors.accent }]} />
                  </View>
                  <ThemedText variant="caption" color="textMuted" style={styles.distPct}>
                    {dist.percentage}%
                  </ThemedText>
                </Row>
              ))}
            </View>
          )}
        </Card>
      </TouchableOpacity>

      {isExpanded && (
        <View style={{ marginTop: spacing.xl }}>
          <ThemedText variant="smallStrong" style={{ marginBottom: spacing.md }}>
            What customers say
          </ThemedText>
          <Card style={styles.card}>
            <ThemedText variant="caption" style={{ lineHeight: 18, color: theme.colors.text }}>
              Top tags from your recent deliveries:
            </ThemedText>
            <Row style={styles.tagsContainer}>
              {ratingsSummary.topTags.map((tag, i) => (
                <View key={i} style={[styles.tagBadge, { backgroundColor: theme.colors.successSurface }]}>
                  <ThemedText variant="caption" style={[styles.tagText, { color: theme.colors.success }]}>
                    {tag.tag} · {tag.count}
                  </ThemedText>
                </View>
              ))}
            </Row>
          </Card>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
  },
  half: {
    flex: 1,
    paddingVertical: spacing.xs,
  },
  ratingCount: {
    fontSize: 10,
    marginTop: spacing.xs,
  },
  distContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  distRow: {
    marginBottom: spacing.xs,
  },
  distStar: {
    width: 26,
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
  },
  distBar: {
    flex: 1,
    height: 7,
    borderRadius: 999,
    overflow: 'hidden',
  },
  distFill: {
    height: '100%',
    borderRadius: 999,
  },
  distPct: {
    width: 34,
    textAlign: 'right',
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
    fontSize: 12.5,
  },
  tagsContainer: {
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  tagBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
});

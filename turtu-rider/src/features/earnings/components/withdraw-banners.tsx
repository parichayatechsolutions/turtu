import React from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock, Navigation } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';

type WithdrawBannersProps = {
  status: 'ready' | 'cooldown' | 'pending';
  nextEligibleDateLabel?: string;
  pendingAmountLabel?: string;
};

export function WithdrawBanners({ status, nextEligibleDateLabel, pendingAmountLabel }: WithdrawBannersProps) {
  const theme = useTheme();

  if (status === 'cooldown') {
    return (
      <View style={[styles.container, styles.cooldownBg, { borderColor: '#F6DFA0' }]}>
        <Row align="center" gap="md">
          <View style={[styles.iconWrap, { backgroundColor: '#FFFFFF' }]}>
            <Icon icon={Clock} size={20} color={theme.colors.warning} />
          </View>
          <View style={styles.content}>
            <ThemedText style={[styles.title, { color: '#7A5A05' }]}>
              Weekly limit reached
            </ThemedText>
            <ThemedText style={[styles.sub, { color: '#7A5A05' }]}>
              You've already requested a withdrawal this week. Your next withdrawal opens on{' '}
              <Text style={styles.mono}>{nextEligibleDateLabel}</Text>.
            </ThemedText>
          </View>
        </Row>
      </View>
    );
  }

  if (status === 'pending') {
    return (
      <View style={[styles.container, { backgroundColor: '#FFFFFF', borderColor: '#BFD8FF' }]}>
        <Row align="center" gap="md">
          <View style={[styles.iconWrap, { backgroundColor: '#E8F0FA' }]}>
            <Icon icon={Navigation} size={20} color={theme.colors.primary} />
          </View>
          <View style={styles.content}>
            <ThemedText style={styles.title}>
              A request is being processed
            </ThemedText>
            <ThemedText style={[styles.sub, { color: theme.colors.textMuted }]}>
              Your withdrawal of <Text style={[styles.mono, { color: theme.colors.text }]}>{pendingAmountLabel}</Text> is with admin for approval. You can request again once it's settled.
            </ThemedText>
          </View>
        </Row>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    borderRadius: radii.card,
    padding: spacing.md,
    marginTop: spacing.xl,
  },
  cooldownBg: {
    backgroundColor: '#FEF7E6',
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  sub: {
    fontSize: 11.5,
    marginTop: 2,
    lineHeight: 16,
  },
  mono: {
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
    fontWeight: '700',
  },
});

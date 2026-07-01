import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Car } from '@/icons';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';

export function EmptyEarningsState() {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.successSurface }]}>
        <Icon icon={Car} color={theme.colors.success} size={30} />
      </View>
      <ThemedText variant="h2" style={{ color: theme.colors.text, marginBottom: spacing.sm }}>
        Your first earnings appear here
      </ThemedText>
      <ThemedText variant="bodySmall" color="textSecondary" style={styles.subtext}>
        Complete your first delivery to start building your balance, ratings and weekly statement.
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: spacing['8'],
    paddingHorizontal: spacing.lg,
    borderRadius: radii.cardLg,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  subtext: {
    textAlign: 'center',
    maxWidth: 260,
    lineHeight: 18,
  },
});

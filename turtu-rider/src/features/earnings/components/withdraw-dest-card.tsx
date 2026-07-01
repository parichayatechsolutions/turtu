import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { Icon, Landmark } from '@/icons';

type WithdrawDestCardProps = {
  destinationName: string;
  destinationAccount: string;
  onChangePress: () => void;
  locked: boolean;
};

export function WithdrawDestCard({
  destinationName,
  destinationAccount,
  onChangePress,
  locked,
}: WithdrawDestCardProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { opacity: locked ? 0.5 : 1 }]} pointerEvents={locked ? 'none' : 'auto'}>
      <ThemedText variant="smallStrong" style={styles.label}>
        Payout to
      </ThemedText>

      <Row
        align="center"
        gap="md"
        style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.success }]}
      >
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={Landmark} size={22} color={theme.colors.success} />
        </View>

        <View style={styles.info}>
          <ThemedText style={styles.name}>{destinationName}</ThemedText>
          <ThemedText style={[styles.acc, { color: theme.colors.textMuted }]}>
            {destinationAccount}
          </ThemedText>
        </View>

        <TouchableOpacity onPress={onChangePress} activeOpacity={0.7} style={styles.changeBtn}>
          <ThemedText style={[styles.changeText, { color: theme.colors.success }]}>
            Change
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
  card: {
    borderWidth: 1.5,
    borderRadius: radii.card,
    padding: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
  },
  acc: {
    fontSize: 11.5,
    fontFamily: Platform.select({ web: 'monospace', ios: 'Menlo', default: 'monospace' }),
    marginTop: 1,
  },
  changeBtn: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

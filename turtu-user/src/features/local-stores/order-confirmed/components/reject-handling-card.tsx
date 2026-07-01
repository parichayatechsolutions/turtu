import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, CheckCircle2 } from '@/icons';

export function RejectHandlingCard({ isCOD }: { isCOD?: boolean }) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { borderColor: theme.colors.success, backgroundColor: theme.colors.successSurface }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.primary }]}>
        <Icon icon={CheckCircle2} size={20} color="white" />
      </View>
      <View style={styles.textCol}>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.primaryHover, marginBottom: 4 }}>Each store handled independently</ThemedText>
        <ThemedText style={{ fontSize: 11, color: theme.colors.textSecondary, lineHeight: 16 }}>
          {isCOD 
            ? "Since one store couldn't fulfil, that portion has been cancelled. You won't be charged for it during delivery."
            : "Since one store couldn't fulfil, that portion is refunded automatically. The rest of your order is still on track."}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.card,
    borderWidth: 1,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  iconWrap: {
    width: 38, height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  desc: {
    fontSize: 11,
    lineHeight: 16,
    opacity: 0.9,
  },
});

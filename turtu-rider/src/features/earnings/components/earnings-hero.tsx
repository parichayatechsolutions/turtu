import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, HelpCircle, Download } from '@/icons';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { spacing, radii } from '@/theme/spacing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

type EarningsHeroProps = {
  availableBalanceLabel: string;
  onHelpPress?: () => void;
  onStatementsPress?: () => void;
};

export function EarningsHero({ availableBalanceLabel, onHelpPress, onStatementsPress }: EarningsHeroProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.hero, { paddingTop: Math.max(insets.top, spacing['13']) }]}>
      <Row align="center" justify="space-between" style={{ zIndex: 2 }}>
        <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>
          Earnings
        </ThemedText>
        <TouchableOpacity style={styles.helpButton} onPress={onHelpPress}>
          <Icon icon={HelpCircle} color={theme.colors.surface} size={18} />
        </TouchableOpacity>
      </Row>
      
      <ThemedText variant="labelStrong" style={[styles.balanceLabel, { color: theme.colors.textOverlaySecondary }]}>
        AVAILABLE BALANCE
      </ThemedText>
      
      <Row align="baseline" gap="xs" style={{ zIndex: 2, marginTop: spacing.xs }}>
        <ThemedText variant="display" style={{ color: theme.colors.accent, fontSize: 28 }}>₹</ThemedText>
        <ThemedText variant="display" style={{ color: theme.colors.accent, fontSize: 42, letterSpacing: -0.5 }}>
          {availableBalanceLabel}
        </ThemedText>
      </Row>

      <Row gap="md" style={{ marginTop: spacing.lg, zIndex: 2 }}>
        <TouchableOpacity 
          style={[styles.withdrawBtn, { backgroundColor: theme.colors.accent, borderRadius: radii.cardMd }]}
          onPress={() => router.push('/withdraw')}
          activeOpacity={0.8}
        >
          <Icon icon={Download} color={theme.colors.surfaceInverse} size={17} />
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.surfaceInverse, fontSize: 14 }}>
            Withdraw
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.statementBtn, { borderColor: 'rgba(255,255,255,0.25)', borderRadius: radii.cardMd }]}
          onPress={onStatementsPress}
        >
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface, fontSize: 13.5 }}>
            Statements
          </ThemedText>
        </TouchableOpacity>
      </Row>

      {/* Glow effect */}
      <View style={styles.heroGlow} />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#013022', // As per deep forest gradient logic
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    position: 'relative',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 160,
    height: 160,
    backgroundColor: 'rgba(255,192,31,0.28)',
    borderRadius: radii.pill,
    zIndex: 1,
  },
  helpButton: {
    width: 34,
    height: 34,
    borderRadius: radii.lg,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceLabel: {
    marginTop: spacing.lg,
    zIndex: 2,
  },
  withdrawBtn: {
    flex: 1,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  statementBtn: {
    paddingHorizontal: spacing.lg,
    height: 46,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

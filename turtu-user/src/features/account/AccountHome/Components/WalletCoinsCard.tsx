import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Wallet, Coins } from '@/icons';
import { useTheme } from '@/theme';

interface WalletCoinsCardProps {
  walletBalance: number;
  localCoins: number;
  onWalletPress: () => void;
  onCoinsPress: () => void;
}

export function WalletCoinsCard({ walletBalance, localCoins, onWalletPress, onCoinsPress }: WalletCoinsCardProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors);

  const isLowBalance = walletBalance < 50;

  return (
    <View style={styles.walletCard}>
      <TouchableOpacity style={styles.wcHalf} onPress={onWalletPress}>
        <LinearGradient colors={[palette.forest, palette.pine]} style={styles.wcIcon}>
          <Icon icon={Wallet} color="textOnDark" size="sm" />
        </LinearGradient>
        <ThemedText style={styles.wcLabel}>WALLET</ThemedText>
        <ThemedText style={styles.wcValue}>
          ₹{walletBalance.toFixed(0)}
        </ThemedText>
        {isLowBalance ? (
          <ThemedText style={styles.wcMeta}>
            <ThemedText style={{ color: colors.text, fontWeight: '700' }}>Tap</ThemedText> to add money
          </ThemedText>
        ) : (
          <ThemedText style={styles.wcMeta}>
            Available balance
          </ThemedText>
        )}
      </TouchableOpacity>

      <View style={styles.divider} />

      <TouchableOpacity style={styles.wcHalf} onPress={onCoinsPress}>
        <LinearGradient colors={[palette.amber, palette.gold]} style={styles.wcIcon}>
          <Icon icon={Coins} color="textOnAccent" size="sm" />
        </LinearGradient>
        <ThemedText style={styles.wcLabel}>LOCALCOINS</ThemedText>
        <ThemedText style={styles.wcValue}>{localCoins.toLocaleString()}</ThemedText>
        <ThemedText style={styles.wcMeta}>
          = <ThemedText style={{ color: colors.text, fontWeight: '700' }}>₹{(localCoins / 10).toFixed(0)}</ThemedText> off next order
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  walletCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    backgroundColor: colors.surface,
  },
  wcHalf: {
    flex: 1,
    padding: 14,
    gap: 6,
  },
  divider: {
    width: 1,
    backgroundColor: colors.divider,
  },
  wcIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  wcLabel: {
    fontSize: 9,
    color: colors.textSecondary,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  wcValue: {
    fontFamily: 'Fraunces',
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 20,
    letterSpacing: -0.01,
  },
  wcMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    lineHeight: 14,
  },
});

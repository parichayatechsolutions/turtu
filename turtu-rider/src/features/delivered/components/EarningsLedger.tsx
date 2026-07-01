import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';

interface EarningsLedgerProps {
  earnings: number;
  previousBalance: number;
}

export const EarningsLedger: React.FC<EarningsLedgerProps> = ({ earnings, previousBalance }) => {
  return (
    <View style={styles.earnCard}>
      <View style={styles.ecRow}>
        <View style={styles.ecPlus}><ThemedText variant="h1" style={{ color: palette.midnight }}>+</ThemedText></View>
        <View>
          <ThemedText style={styles.ecLabel}>ADDED TO YOUR BALANCE</ThemedText>
          <ThemedText variant="display" style={styles.ecAmt}>₹{earnings}</ThemedText>
        </View>
      </View>
      <View style={styles.ecDivider} />
      <View style={styles.ecBal}>
        <ThemedText style={styles.ecBalK}>Available balance</ThemedText>
        <ThemedText style={styles.ecBalV}>
          ₹{previousBalance} <ThemedText style={styles.ecBalUp}>+ ₹{earnings}</ThemedText>
        </ThemedText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  earnCard: {
    backgroundColor: palette.midnight,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    elevation: 6,
    overflow: 'hidden',
  },
  ecRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ecPlus: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: palette.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ecLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
  },
  ecAmt: {
    color: palette.amber,
    fontSize: 30,
    lineHeight: 34,
    marginTop: 2,
  },
  ecDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginVertical: 14,
  },
  ecBal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ecBalK: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  ecBalV: {
    fontFamily: 'monospace',
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  ecBalUp: {
    color: palette.sage,
    fontSize: 11,
    fontWeight: '700',
  },
});

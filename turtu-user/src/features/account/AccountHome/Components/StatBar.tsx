import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';

interface StatBarProps {
  totalOrders: number;
  savedThisYear: number;
  topMerchantEmoji: string;
  topMerchantName: string;
  onStatPress: (type: string) => void;
}

export function StatBar({ totalOrders, savedThisYear, topMerchantEmoji, topMerchantName, onStatPress }: StatBarProps) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.statsStrip}>
      <TouchableOpacity style={styles.statCell} onPress={() => onStatPress('orders')}>
        <ThemedText style={styles.statNum}>{totalOrders}</ThemedText>
        <ThemedText style={styles.statLabel}>Total Orders</ThemedText>
      </TouchableOpacity>
      
      <View style={styles.divider} />
      
      <TouchableOpacity style={styles.statCell} onPress={() => onStatPress('savings')}>
        <ThemedText style={styles.statNum}>
          <ThemedText style={{ color: colors.primary, fontStyle: 'italic' }}>₹</ThemedText>{savedThisYear}
        </ThemedText>
        <ThemedText style={styles.statLabel}>Saved this year</ThemedText>
      </TouchableOpacity>

      <View style={styles.divider} />

      <TouchableOpacity style={styles.statCell} onPress={() => onStatPress('merchant')}>
        <ThemedText style={[styles.statNumText, { fontSize: 22 }]}>{topMerchantEmoji}</ThemedText>
        <ThemedText style={styles.statLabel}>{topMerchantName}</ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  statsStrip: {
    marginHorizontal: 16,
    marginTop: -50,
    marginBottom: 12,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    zIndex: 5,
    backgroundColor: colors.surface,
  },
  statCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 10,
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: colors.divider,
  },
  statNum: {
    fontFamily: 'Fraunces',
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 22,
    letterSpacing: -0.01,
  },
  statNumText: {
    fontFamily: 'Fraunces',
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 22,
    letterSpacing: -0.01,
  },
  statLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '600',
  },
});

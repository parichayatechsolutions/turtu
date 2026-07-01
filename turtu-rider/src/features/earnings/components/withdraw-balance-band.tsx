import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { fontFamilies } from '@/theme/typography';

type WithdrawBalanceBandProps = {
  amountInPaise: number;
};

export function WithdrawBalanceBand({ amountInPaise }: WithdrawBalanceBandProps) {
  const theme = useTheme();
  
  const amountStr = (amountInPaise / 100).toLocaleString('en-IN');

  return (
    <LinearGradient
      colors={['#001D2F', '#013022']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.glow} />
      
      <ThemedText style={styles.label}>
        AVAILABLE TO WITHDRAW
      </ThemedText>
      
      <ThemedText style={[styles.val, { color: theme.colors.accent }]}>
        <ThemedText style={[styles.cur, { color: theme.colors.accent }]}>₹</ThemedText>
        {amountStr}
      </ThemedText>
      
      <ThemedText style={styles.note}>
        Earned across 23 trips this week
      </ThemedText>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.cardLg,
    padding: spacing.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    top: -30,
    right: -20,
    width: 130,
    height: 130,
    backgroundColor: 'rgba(255,192,31,0.28)',
    borderRadius: 65,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
    zIndex: 2,
  },
  val: {
    fontFamily: fontFamilies.display,
    fontSize: 34,
    marginTop: 3,
    paddingVertical: spacing.sm,
    zIndex: 2,
  },
  cur: {
    fontFamily: fontFamilies.display,
    fontSize: 22,
  },
  note: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 5,
    zIndex: 2,
  },
});

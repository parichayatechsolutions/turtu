import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, Zap } from '@/icons';
import { palette } from '@/theme';
import { fontFamilies } from '@/theme/typography';

interface EarningsBreakdownProps {
  grossEarnings: number;
  baseEarnings: number;
  distanceEarnings: number;
  isSurgeActive: boolean;
}

export function EarningsBreakdown({
  grossEarnings,
  baseEarnings,
  distanceEarnings,
  isSurgeActive,
}: EarningsBreakdownProps) {
  return (
    <View style={styles.payoutContainer}>
      <Text variant="labelStrong" style={styles.payoutLabel}>
        YOU'LL EARN
      </Text>
      <View style={styles.payoutValueRow}>
        <Text style={styles.payoutCurrency}>₹</Text>
        <Text variant="display" style={styles.payoutValue}>
          {grossEarnings}
        </Text>
      </View>
      <View style={styles.payoutBreakdown}>
        <Text
          variant="small"
          style={[
            styles.breakdownItem,
            isSurgeActive && { color: palette.gold }
          ]}
        >
          Base{' '}
          <Text
            variant="smallStrong"
            style={{
              color: isSurgeActive ? palette.amber : palette.midnight
            }}
          >
            ₹{baseEarnings}
          </Text>
        </Text>
        <Text variant="small" style={{ color: isSurgeActive ? palette.amber : palette.slate }}>
          ·
        </Text>
        <Text
          variant="small"
          style={[
            styles.breakdownItem,
            isSurgeActive && { color: palette.gold }
          ]}
        >
          Distance{' '}
          <Text
            variant="smallStrong"
            style={{
              color: isSurgeActive ? palette.amber : palette.midnight
            }}
          >
            ₹{distanceEarnings}
          </Text>
        </Text>
      </View>

      {isSurgeActive && (
        <View style={styles.surgePill}>
          <Icon icon={Zap} color="warning" size="xs" />
          <Text variant="captionStrong" style={{ color: palette.gold, fontSize: 10 }}>
            Surge · +₹25 high demand
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  payoutContainer: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  payoutLabel: {
    color: palette.slate,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  payoutValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginVertical: 4,
  },
  payoutCurrency: {
    fontFamily: fontFamilies.body,
    fontSize: 26,
    color: palette.forest,
    marginRight: 2,
    paddingTop: 4,
  },
  payoutValue: {
    fontSize: 40,
    color: palette.midnight,
  },
  payoutBreakdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breakdownItem: {
    color: palette.slate,
  },
  surgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: palette.warningSurface,
    borderColor: palette.warningBorder,
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginTop: 8,
  },
});

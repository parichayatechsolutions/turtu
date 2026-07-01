import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { palette } from '@/theme';

interface LogisticsMatrixProps {
  totalDistance: string;
  estimatedTime: string;
  itemCount: number;
  itemLabel: string;
}

export function LogisticsMatrix({
  totalDistance,
  estimatedTime,
  itemCount,
  itemLabel,
}: LogisticsMatrixProps) {
  // Helper to scale text properties based on character length
  const getScaledMatrixValueStyle = (value: string | number) => {
    const str = String(value);
    if (str.length > 8) {
      return { fontSize: 13, fontWeight: '500' as const };
    } else if (str.length > 5) {
      return { fontSize: 15, fontWeight: '600' as const };
    }
    return { fontSize: 17, fontWeight: '700' as const };
  };

  return (
    <View style={styles.matrixContainer}>
      <View style={styles.matrixCol}>
        <Text
          variant="h3"
          style={[styles.matrixValue, getScaledMatrixValueStyle(totalDistance)]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {totalDistance}
        </Text>
        <Text variant="micro" style={styles.matrixLabel}>
          Total trip
        </Text>
      </View>
      <View style={styles.matrixDivider} />
      <View style={styles.matrixCol}>
        <Text
          variant="h3"
          style={[styles.matrixValue, getScaledMatrixValueStyle(estimatedTime)]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {estimatedTime}
        </Text>
        <Text variant="micro" style={styles.matrixLabel}>
          Est. time
        </Text>
      </View>
      <View style={styles.matrixDivider} />
      <View style={styles.matrixCol}>
        <Text
          variant="h3"
          style={[styles.matrixValue, getScaledMatrixValueStyle(itemCount)]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {itemCount}
        </Text>
        <Text variant="micro" style={styles.matrixLabel}>
          {itemLabel}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  matrixContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  matrixCol: {
    flex: 1,
    alignItems: 'center',
  },
  matrixValue: {
    color: palette.midnight,
    fontSize: 17,
  },
  matrixLabel: {
    color: palette.slate,
    marginTop: 2,
  },
  matrixDivider: {
    width: 1,
    height: 30,
    backgroundColor: palette.mist,
  },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';
import { Icon, Store } from '@/icons';

interface NextJobPillProps {
  restaurant: string;
  orderId: string;
  distance: number;
  payout: number;
}

export const NextJobPill: React.FC<NextJobPillProps> = ({ restaurant, orderId, distance, payout }) => {
  return (
    <View style={styles.nextPill}>
      <View style={styles.npIco}>
        <Icon icon={Store} size={20} color="white" />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText style={styles.npTxt}>
          <ThemedText style={{ fontWeight: '700', color: palette.midnight }}>A new job is waiting!</ThemedText>{' '}
          {restaurant} - {orderId.substring(0, 3)}... · {distance} km. Tap below to view.
        </ThemedText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  nextPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: palette.frost,
    borderWidth: 1,
    borderColor: '#A8DBC4',
    borderRadius: 14,
    padding: 12,
    marginTop: 14,
  },
  npIco: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  npTxt: {
    fontSize: 12.5,
    color: palette.pine,
    lineHeight: 18,
  },
});

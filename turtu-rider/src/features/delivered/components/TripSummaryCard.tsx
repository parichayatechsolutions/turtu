import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';
import { Icon, Store } from '@/icons';

interface TripSummaryCardProps {
  restaurantName: string;
  orderId: string;
  category: string;
  tripTime: number;
  distance: number;
  items: number;
  verifiedType: string;
  baseFare: number;
  distancePay: number;
  earnings: number;
}

export const TripSummaryCard: React.FC<TripSummaryCardProps> = ({
  restaurantName, orderId, category, tripTime, distance, items, verifiedType, baseFare, distancePay, earnings
}) => {
  const displayDistance = distance < 0.1 ? 0.1 : distance;

  return (
    <>
      <ThemedText style={styles.sectLabel}>Trip summary</ThemedText>
      <View style={styles.tripCard}>
        <View style={styles.tripHead}>
          <View style={styles.tripIco}>
            <Icon icon={Store} size={22} color="white" />
          </View>
          <View style={styles.tripNameWrap}>
            <ThemedText style={styles.tripName} numberOfLines={1}>{restaurantName}</ThemedText>
            <ThemedText style={styles.tripId}>{orderId ? `${orderId} · ` : ''}{category}</ThemedText>
          </View>
          <View style={styles.tripTime}>
            <ThemedText style={styles.tripTimeV}>{tripTime} min</ThemedText>
            <ThemedText style={styles.tripTimeL}>trip time</ThemedText>
          </View>
        </View>
        
        <View style={styles.tripStats}>
          <View style={styles.ts}>
            <ThemedText variant="h2" style={styles.tsV}>{displayDistance.toFixed(1)} km</ThemedText>
            <ThemedText style={styles.tsL}>Distance</ThemedText>
          </View>
          <View style={styles.tsDivider} />
          <View style={styles.ts}>
            <ThemedText variant="h2" style={styles.tsV}>{items}</ThemedText>
            <ThemedText style={styles.tsL}>Items</ThemedText>
          </View>
          <View style={styles.tsDivider} />
          <View style={styles.ts}>
            <ThemedText variant="h2" style={styles.tsV}>{verifiedType}</ThemedText>
            <ThemedText style={styles.tsL}>Verified</ThemedText>
          </View>
        </View>

        <View style={styles.breakList}>
          <View style={styles.blRow}>
            <ThemedText style={styles.blK}>Base fare</ThemedText>
            <ThemedText style={styles.blV}>₹{baseFare}</ThemedText>
          </View>
          <View style={styles.blRow}>
            <ThemedText style={styles.blK}>Distance pay</ThemedText>
            <ThemedText style={styles.blV}>₹{distancePay}</ThemedText>
          </View>
          <View style={styles.blRowTotal}>
            <ThemedText style={styles.blKTotal}>You earned</ThemedText>
            <ThemedText style={styles.blVTotal}>₹{earnings}</ThemedText>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  sectLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.midnight,
    marginTop: 20,
    marginBottom: 11,
  },
  tripCard: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: 16,
    padding: 15,
  },
  tripHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingBottom: 13,
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
  },
  tripIco: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#D95021', // Simplified orange gradient fallback
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripNameWrap: {
    flex: 1,
  },
  tripName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: palette.midnight,
  },
  tripId: {
    fontSize: 11,
    color: palette.slate,
    fontFamily: 'monospace',
    marginTop: 1,
  },
  tripTime: {
    alignItems: 'flex-end',
  },
  tripTimeV: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.midnight,
    fontFamily: 'monospace',
  },
  tripTimeL: {
    fontSize: 10,
    color: palette.slate,
  },
  tripStats: {
    flexDirection: 'row',
    paddingTop: 13,
  },
  ts: {
    flex: 1,
    alignItems: 'center',
  },
  tsDivider: {
    width: 1,
    backgroundColor: palette.mist,
  },
  tsV: {
    color: palette.midnight,
    fontSize: 18,
  },
  tsL: {
    fontSize: 10.5,
    color: palette.slate,
    marginTop: 1,
  },
  breakList: {
    marginTop: 11,
  },
  blRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  blK: {
    fontSize: 13,
    color: palette.slate,
  },
  blV: {
    fontSize: 13,
    fontFamily: 'monospace',
    fontWeight: '700',
    color: palette.midnight,
  },
  blRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: palette.mist,
    borderStyle: 'dashed',
  },
  blKTotal: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.midnight,
  },
  blVTotal: {
    fontSize: 15,
    fontFamily: 'monospace',
    fontWeight: '700',
    color: palette.forest,
  },
});

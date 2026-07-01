import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { palette } from '@/theme';
import type { Waypoint } from '../types';

interface WaypointTimelineProps {
  waypoints: Waypoint[];
}

export function WaypointTimeline({ waypoints }: WaypointTimelineProps) {
  // Privacy address mask helper
  const maskAddressForPrivacy = (address: string, isDrop: boolean) => {
    if (!isDrop) return address;
    let masked = address;
    // Strip phone numbers (10+ digits)
    masked = masked.replace(/\b\d{10,}\b/g, '');
    // Strip apartment/room/flat/unit prefixes and their following digits
    masked = masked.replace(/(?:flat|apt|apartment|unit|no|house|room|#)\s*\d+[-/]*[a-zA-Z0-9]*/gi, '');
    // Clean trailing/leading commas or spaces
    masked = masked.replace(/,\s*,/g, ',').replace(/^\s*,\s*|\s*,\s*$/g, '').trim();
    return masked;
  };

  return (
    <View style={styles.waypointsContainer}>
      {waypoints.map((wp, idx) => {
        const isLast = idx === waypoints.length - 1;
        return (
          <View key={idx} style={styles.waypointRow}>
            <View style={styles.waypointRail}>
              <View
                style={[
                  styles.waypointDot,
                  wp.type === 'you' && styles.dotYou,
                  wp.type === 'pickup' && styles.dotPickup,
                  wp.type === 'drop' && styles.dotDrop,
                ]}
              />
              {!isLast && <View style={styles.waypointLine} />}
            </View>
            <View style={styles.waypointDetails}>
              <View style={styles.waypointTop}>
                <Text variant="captionStrong" style={styles.waypointRole}>
                  {wp.type === 'you' ? 'You → Pickup' : wp.type === 'pickup' ? 'Pickup → Pickup' : 'Pickup → Drop'}
                  {wp.extraTag && <Text style={styles.multiPill}> {wp.extraTag}</Text>}
                </Text>
              </View>
              <View style={styles.waypointMainRow}>
                <Text variant="bodyStrong" style={styles.waypointName} numberOfLines={1} ellipsizeMode="tail">
                  {wp.name}
                </Text>
              </View>
              <Text variant="smallStrong" style={styles.waypointDist}>
                {wp.distance}
              </Text>
              <Text variant="small" style={styles.waypointAddr} numberOfLines={2}>
                {maskAddressForPrivacy(wp.address, wp.type === 'drop')}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  waypointsContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  waypointRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  waypointRail: {
    alignItems: 'center',
    width: 24,
    marginRight: 10,
  },
  waypointDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 3,
    backgroundColor: palette.white,
    marginTop: 6,
  },
  dotYou: {
    borderColor: palette.slate,
    backgroundColor: palette.slate,
  },
  dotPickup: {
    borderColor: palette.amber,
  },
  dotDrop: {
    borderColor: palette.forest,
    backgroundColor: palette.forest,
  },
  waypointLine: {
    width: 2,
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: palette.mist,
    flex: 1,
    marginVertical: 4,
  },
  waypointDetails: {
    flex: 1,
    paddingBottom: 12,
  },
  waypointTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },
  waypointRole: {
    color: palette.slate,
    fontSize: 10.5,
  },
  waypointMainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 0,
  },
  waypointName: {
    color: palette.midnight,
    fontSize: 14,
    flex: 1,
    marginRight: 12,
  },
  waypointDist: {
    color: palette.forest,
    fontSize: 11,
    marginTop: 0,
    marginBottom: 1,
  },
  multiPill: {
    color: palette.pine,
    backgroundColor: palette.frost,
    fontSize: 8.5,
    fontWeight: '700',
    borderRadius: 4,
    paddingHorizontal: 4,
    overflow: 'hidden',
  },
  waypointAddr: {
    color: palette.slate,
    fontSize: 11,
    marginTop: 0,
  },
});

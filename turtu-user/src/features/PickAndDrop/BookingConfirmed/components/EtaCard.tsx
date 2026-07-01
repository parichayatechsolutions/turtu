import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { Calendar, Zap } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';

import type { OrderStatus } from './ProgressCard';

interface EtaCardProps {
  etaRingStyle: any;
  pickupName: string;
  status: OrderStatus;
  dropName?: string;
  pickMode?: 'instant' | 'schedule';
  selectedDay?: number;
  selectedSlot?: string | null;
}

export const EtaCard: React.FC<EtaCardProps> = ({ 
  etaRingStyle, pickupName, status, dropName, 
  pickMode, selectedDay, selectedSlot 
}) => {
  let valueText = '30–45 min';
  let subPrefix = 'Picking up from ';
  let subLocation = pickupName;
  const isScheduled = pickMode === 'schedule';

  if (isScheduled) {
    let dayStr = 'Today';
    if (selectedDay === 1) dayStr = 'Tomorrow';
    else if (selectedDay !== undefined && selectedDay > 1) {
      const d = new Date();
      d.setDate(d.getDate() + selectedDay);
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      dayStr = `${dayNames[d.getDay()]}, ${d.getDate()} ${monthNames[d.getMonth()]}`;
    }

    const slotMap: Record<string, string> = {
      '9-9:30': '9:00 – 9:30 AM',
      '9:30-10': '9:30 – 10:00 AM',
      '10-10:30': '10:00 – 10:30 AM',
      '10:30-11': '10:30 – 11:00 AM',
      '11-11:30': '11:00 – 11:30 AM',
      '11:30-12': '11:30 – 12:00 PM',
    };
    const slotStr = selectedSlot ? (slotMap[selectedSlot] || selectedSlot) : '9:00 – 9:30 AM';

    valueText = `${dayStr} · ${slotStr}`;
    subPrefix = 'Partner will arrive in your ';
    subLocation = '30-min slot';
  }

  if (status === 'finding' && !isScheduled) {
    valueText = 'Finding partner...';
    subPrefix = 'Assigning for pickup at ';
    subLocation = pickupName;
  } else if (status === 'assigned') {
    valueText = '3 mins away';
    subPrefix = 'Partner is heading to ';
    subLocation = pickupName;
  } else if (status === 'picked_up') {
    valueText = '15 mins to drop';
    subPrefix = 'Heading to ';
    subLocation = dropName || 'destination';
  } else if (status === 'in_transit') {
    valueText = '10 mins away';
    subPrefix = 'Arriving shortly at ';
    subLocation = dropName || 'destination';
  } else if (status === 'delivered') {
    valueText = 'Delivered';
    subPrefix = 'Package reached ';
    subLocation = dropName || 'destination';
  }
  return (
    <View style={styles.etaCard}>
      <View style={[styles.etaIconWrap, isScheduled && status === 'finding' && styles.etaIconWrapScheduled]}>
        <Animated.View style={[styles.etaRing, etaRingStyle]} />
        {isScheduled ? (
          <Calendar color={status === 'finding' ? palette.white : palette.amber} size={28} />
        ) : (
          <Zap color={palette.amber} fill={palette.amber} size={28} />
        )}
      </View>
      <View style={styles.etaTextWrap}>
        <Text style={styles.etaLabel}>{isScheduled && status === 'finding' ? 'SCHEDULED PICKUP' : 'PARTNER ETA'}</Text>
        <Text style={styles.etaValue}>
          <Text style={{ color: isScheduled && status === 'finding' ? palette.midnight : palette.forest }}>{valueText}</Text>
        </Text>
        <Text style={styles.etaSub}>
          {subPrefix}<Text style={{ color: palette.midnight, fontWeight: '600' }}>{subLocation}</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  etaCard: {
    backgroundColor: palette.white,
    borderRadius: radii.cardLg,
    padding: spacing[4],
    marginBottom: spacing[3],
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.card,
    overflow: 'hidden',
  },
  etaIconWrap: {
    width: 56,
    height: 56,
    backgroundColor: palette.midnight,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    ...shadows.cardMd,
  },
  etaIconWrapScheduled: {
    backgroundColor: palette.steel,
  },
  etaRing: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderWidth: 2,
    borderColor: palette.amberAlpha25,
    borderRadius: radii.cardLg,
  },
  etaTextWrap: {
    flex: 1,
  },
  etaLabel: {
    ...typography.labelStrong,
    color: palette.slate,
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  etaValue: {
    ...typography.h1,
    color: palette.midnight,
  },
  etaSub: {
    fontSize: 11,
    color: palette.slate,
    marginTop: 4,
  },
});

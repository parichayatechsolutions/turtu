import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Send } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { radii, spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface ReceiverPaysBannerProps {
  receiverName?: string;
  receiverPhone?: string;
}

export const ReceiverPaysBanner: React.FC<ReceiverPaysBannerProps> = ({ 
  receiverName = 'Priya',
  receiverPhone = '+91 9876543220'
}) => {
  const [timeLeft, setTimeLeft] = useState(582);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const timeStr = `${m}:${s.toString().padStart(2, '0')}`;

  return (
    <View style={styles.banner}>
      <View style={styles.iconWrap}>
        <Send color={palette.midnight} size={16} strokeWidth={2.5} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>Payment link sent to {receiverName}</Text>
        <Text style={styles.subText}>
          <Text style={styles.phoneText}>{receiverPhone}</Text> · 10 min to pay · Web{'\n'}UPI / Card only
        </Text>
      </View>
      <View style={styles.timerPill}>
        <Text style={styles.timerText}>{timeStr}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: palette.white,
    padding: 12,
    marginBottom: spacing[3],
    borderRadius: radii.cardLg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: palette.amber,
  },
  iconWrap: {
    width: 40,
    height: 40,
    backgroundColor: palette.amber,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  title: {
    ...typography.labelStrong,
    color: palette.midnight,
    marginBottom: 2,
  },
  subText: {
    fontSize: 10,
    color: palette.slate,
    lineHeight: 14,
  },
  phoneText: {
    fontWeight: '700',
    color: palette.midnight,
  },
  timerPill: {
    backgroundColor: palette.paper,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.md,
  },
  timerText: {
    ...typography.captionStrong,
    color: palette.midnight,
    fontFamily: 'monospace',
  }
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface CancelBannerProps {
  onCancel: () => void;
}

export const CancelBanner: React.FC<CancelBannerProps> = ({ onCancel }) => {
  const [timeLeft, setTimeLeft] = useState(270); // 4 mins 30 secs

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  return (
    <View style={styles.cancelBanner}>
      <View style={styles.cancelIcon}>
        <Clock color={palette.midnight} size={14} strokeWidth={2.4} />
      </View>
      <View style={styles.cancelText}>
        <Text style={styles.cancelTitle}>Free cancellation · Full refund</Text>
        <Text style={styles.cancelSub}>
          Until partner is assigned · <Text style={{ fontWeight: '700' }}>{timeString}</Text>
        </Text>
      </View>
      <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
        <Text style={styles.cancelBtnText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cancelBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.amber,
    borderRadius: radii.card,
    padding: spacing[3],
    paddingHorizontal: spacing[4],
    marginBottom: spacing[3],
    ...shadows.amber,
  },
  cancelIcon: {
    width: spacing[6],
    height: spacing[6],
    backgroundColor: palette.midnightAlpha15,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  cancelText: {
    flex: 1,
  },
  cancelTitle: {
    ...typography.smallStrong,
    color: palette.midnight,
  },
  cancelSub: {
    fontSize: 11,
    color: palette.midnight,
    opacity: 0.82,
    marginTop: 1,
  },
  cancelBtn: {
    backgroundColor: palette.midnight,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radii.md,
  },
  cancelBtnText: {
    ...typography.labelStrong,
    color: palette.white,
  },
});

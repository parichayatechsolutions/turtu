import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, Star, ArrowRight } from '@/icons';

interface AlreadyRatedViewProps {
  customerName: string;
  isSkipped?: boolean;
  onBackToDuty: () => void;
}

export function AlreadyRatedView({ customerName, isSkipped, onBackToDuty }: AlreadyRatedViewProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: isSkipped ? theme.colors.surfaceMuted : theme.colors.successSurface,
          },
        ]}
      >
        <Icon
          icon={isSkipped ? ArrowRight : Check}
          size="xl"
          color={isSkipped ? 'textSecondary' : 'success'}
        />
      </View>

      <ThemedText variant="h2" style={{ color: theme.colors.text, marginBottom: 6 }}>
        {isSkipped ? 'Rating skipped' : `You already rated ${customerName.split(' ')[0]}`}
      </ThemedText>

      {!isSkipped && (
        <View style={styles.starsRow}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <Icon key={idx} icon={Star} size="md" color="accent" fill={theme.palette.amber} />
          ))}
        </View>
      )}

      <ThemedText
        variant="small"
        style={{
          color: theme.colors.textSecondary,
          textAlign: 'center',
          lineHeight: 20,
          maxWidth: 280,
          marginTop: isSkipped ? 4 : 10,
          marginBottom: 28,
        }}
      >
        {isSkipped
          ? 'No problem — you can rate this customer later from your trip history within 7 days.'
          : 'You gave this delivery 5 stars. Thanks for keeping Turtu deliveries running smoothly!'}
      </ThemedText>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onBackToDuty}
        style={[styles.backBtn, { backgroundColor: theme.colors.primary }]}
      >
        <ThemedText variant="smallStrong" style={{ color: theme.colors.primaryOn, fontSize: 14 }}>
          Back to Duty Home
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  iconBox: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 5,
    marginVertical: 4,
  },
  backBtn: {
    height: 48,
    width: '100%',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { HelpCircle, ArrowRight } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export const HelpCard = () => {
  return (
    <TouchableOpacity style={styles.helpCard}>
      <View style={styles.helpIcon}>
        <HelpCircle color={palette.steel} size={16} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.helpTitle}>Need help with this booking?</Text>
        <Text style={styles.helpSub}>Edit address · Get support · 24/7 chat</Text>
      </View>
      <ArrowRight color={palette.slate} size={14} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  helpCard: {
    backgroundColor: palette.white,
    borderRadius: radii.card,
    padding: 12,
    paddingHorizontal: 14,
    marginBottom: spacing[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...shadows.card,
  },
  helpIcon: {
    width: 32,
    height: 32,
    backgroundColor: palette.paper,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpTitle: {
    ...typography.smallStrong,
    color: palette.midnight,
  },
  helpSub: {
    fontSize: 10,
    color: palette.slate,
    marginTop: 1,
  },
});

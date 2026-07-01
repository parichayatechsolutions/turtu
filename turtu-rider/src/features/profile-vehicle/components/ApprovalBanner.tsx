import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock } from '@/icons';
import { palette } from '@/theme/colors';

export const ApprovalBanner = () => {
  return (
    <View style={styles.banner}>
      <View style={styles.iconBox}>
        <Icon icon={Clock} size={20} color={palette.gold} strokeWidth={2} />
      </View>
      <View style={styles.textCol}>
        <ThemedText style={styles.title}>Changes need admin approval</ThemedText>
        <ThemedText style={styles.sub}>
          Editing your vehicle or KYC documents requires verification before it takes effect. You can keep riding on your current details meanwhile.
        </ThemedText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: palette.warningSurface,
    borderColor: palette.warningBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    flexDirection: 'row',
    gap: 10,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  title: {
    fontSize: 13.5,
    fontFamily: 'DMSans_700Bold',
    color: palette.darkGold,
  },
  sub: {
    fontSize: 13,
    fontFamily: 'DMSans_700Bold',
    color: palette.darkGold,
    marginBottom: 4,
    lineHeight: 16,
  },
});

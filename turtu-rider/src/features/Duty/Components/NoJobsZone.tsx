import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, MapPin, Package } from '@/icons';
import { useTheme, palette } from '@/theme';

export function NoJobsZone({ onHotspotPress }: { onHotspotPress?: () => void }) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: theme.colors.warningSurface }]}>
        <Icon icon={Package} size={38} color={palette.gold} strokeWidth={1.75} />
      </View>
      
      <Text variant="h3" color="text" style={styles.title}>
        Quiet in your area
      </Text>
      
      <Text variant="small" color="textSecondary" style={styles.sub}>
        No jobs around Koramangala right now. Demand is higher nearby — try moving towards HSR Layout or Indiranagar.
      </Text>

      <TouchableOpacity
        style={[styles.hotspotBtn, { backgroundColor: theme.colors.surface }]}
        onPress={onHotspotPress}
        activeOpacity={0.8}
      >
        <Icon icon={MapPin} size={16} color={palette.midnight} strokeWidth={2} />
        <Text variant="smallStrong" style={styles.hotspotBtnText}>View demand hotspots</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    marginBottom: 6,
    textAlign: 'center',
  },
  sub: {
    textAlign: 'center',
    maxWidth: 290,
    marginBottom: 16,
  },
  hotspotBtn: {
    height: 46,
    paddingHorizontal: 22,
    borderWidth: 1.5,
    borderColor: palette.mist,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  hotspotBtnText: {
    color: palette.midnight,
  },
});

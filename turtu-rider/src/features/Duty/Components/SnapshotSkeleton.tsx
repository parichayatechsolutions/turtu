import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, palette, radii } from '@/theme';

/** Shown while server data is loading — skeleton shimmer blocks. */
export function SnapshotSkeleton() {
  const theme = useTheme();
  return (
    <View>
      <View style={[styles.heroSkel, { backgroundColor: theme.colors.surface }]}>
        <View style={[styles.shimmer, { width: 140, height: 14, marginBottom: 12 }]} />
        <View style={[styles.shimmer, { width: 110, height: 36 }]} />
      </View>
      <View style={styles.row}>
        <View style={[styles.statSkel, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.shimmer, { width: 34, height: 34, borderRadius: 10, marginBottom: 9 }]} />
          <View style={[styles.shimmer, { width: 40, height: 22, marginBottom: 5 }]} />
          <View style={[styles.shimmer, { width: 60, height: 12 }]} />
        </View>
        <View style={[styles.statSkel, { backgroundColor: theme.colors.surface }]}>
          <View style={[styles.shimmer, { width: 34, height: 34, borderRadius: 10, marginBottom: 9 }]} />
          <View style={[styles.shimmer, { width: 60, height: 22, marginBottom: 5 }]} />
          <View style={[styles.shimmer, { width: 60, height: 12 }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroSkel: { width: '100%', borderRadius: radii.cardLg, padding: 16, marginBottom: 11 },
  row: { flexDirection: 'row', gap: 11 },
  statSkel: { flex: 1, borderRadius: radii.cardLg, padding: 15 },
  shimmer: {
    borderRadius: 8,
    backgroundColor: palette.mist,
    opacity: 0.7,
  },
});

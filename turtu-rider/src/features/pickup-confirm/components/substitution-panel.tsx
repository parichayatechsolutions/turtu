import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, AlertCircle, ArrowRight } from '@/icons';
import { palette } from '@/theme/colors';
import { useTheme } from '@/theme';
import { Substitution } from '../types/pickup-types';

export function SubstitutionPanel({ substitution }: { substitution: Substitution }) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Icon icon={AlertCircle} size={18} color="warning" />
        <ThemedText variant="bodyStrong" style={{ color: theme.colors.warning, marginLeft: 8 }}>
          1 substitution — confirm with store
        </ThemedText>
      </View>
      
      <View style={[styles.row, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.flex1}>
          <ThemedText variant="caption" style={{ color: palette.slate, textDecorationLine: 'line-through' }}>
            {substitution.originalName}
          </ThemedText>
        </View>
        <Icon icon={ArrowRight} size={18} color="warning" style={styles.arrow} />
        <View style={styles.flex1}>
          <ThemedText variant="bodyStrong">{substitution.newName}</ThemedText>
          <ThemedText variant="caption" color="success" style={{ marginTop: 2 }}>
            {substitution.meta}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 11,
    padding: 10,
  },
  flex1: { flex: 1 },
  arrow: {
    marginHorizontal: 10,
  }
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, Coffee } from '@/icons';
import { useTheme, palette } from '@/theme';

/** Bottom content when rider is offline — coffee cup icon + instructions (Scenario 4). */
export function OfflinePrompt() {
  const theme = useTheme();
  return (
    <View style={styles.container}>
      {/* Coffee cup illustration */}
      <View style={[styles.iconCircle, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <Icon icon={Coffee} size="2xl" color="textSecondary" strokeWidth={1.75} fill={palette.amber} />
      </View>
      <Text variant="h2" color="text" style={styles.title}>
        You{'\''}re taking a break
      </Text>
      <Text variant="small" color="textSecondary" style={styles.sub}>
        Flip the switch above to go online. You{'\''}ll start receiving delivery jobs right away.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 30, paddingHorizontal: 20, alignItems: 'center' },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    shadowColor: palette.midnight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  sub: { textAlign: 'center', maxWidth: 280 },
});

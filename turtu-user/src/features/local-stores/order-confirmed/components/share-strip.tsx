import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Share2, ChevronRight } from '@/icons';

type Props = {
  onPress: () => void;
};

export function ShareStrip({ onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: pressed ? theme.colors.background : 'white' }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.successSurface }]}>
        <Icon icon={Share2} size={16} color={theme.colors.primary} />
      </View>
      <View style={styles.textCol}>
        <ThemedText variant="smallStrong">Share order with family</ThemedText>
        <ThemedText style={styles.sub}>All store deliveries on one tracking link</ThemedText>
      </View>
      <Icon icon={ChevronRight} size={20} color={theme.colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  iconWrap: {
    width: 32, height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  sub: {
    fontSize: 10,
    color: '#5C8198',
    marginTop: 1,
  },
});

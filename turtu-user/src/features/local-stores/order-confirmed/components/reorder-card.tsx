import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, RotateCw, ChevronRight } from '@/icons';

type Props = {
  onPress: () => void;
};

export function ReorderCard({ onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { opacity: pressed ? 0.95 : 1 }]}>
      <View style={styles.glow} />
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.warning }]}>
        <Icon icon={RotateCw} size={20} color={theme.colors.text} />
      </View>
      <View style={styles.textCol}>
        <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 15, color: 'white' }}>Save this for later · Reorder in <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, fontSize: 15, color: theme.colors.warning }}>one tap</ThemedText></ThemedText>
        <ThemedText style={styles.sub}>Same items from same stores</ThemedText>
      </View>
      <Icon icon={ChevronRight} size={20} color={theme.colors.warning} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: radii.card,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: '#002B47',
    overflow: 'hidden',
    position: 'relative',
    elevation: 4,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
  },
  glow: {
    position: 'absolute',
    top: -30, right: -30,
    width: 100, height: 100,
    backgroundColor: 'rgba(255,192,31,0.18)',
    borderRadius: 50,
  },
  iconWrap: {
    width: 38, height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  textCol: {
    flex: 1,
    zIndex: 2,
  },
  sub: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 2,
  },
});

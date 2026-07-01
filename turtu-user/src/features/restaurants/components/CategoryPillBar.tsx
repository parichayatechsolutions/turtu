import { useRef, useEffect } from 'react';
import { palette } from '@/theme/colors';
import { View, StyleSheet, ScrollView, Animated, Pressable, Image } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import type { MenuSection } from '@/features/restaurants/types';

type Props = {
  sections: MenuSection[];
  activeKey: string;
  onSelect: (key: string) => void;
};

export function CategoryPillBar({ sections, activeKey, onSelect }: Props) {
  const theme = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const pillLayouts = useRef<Record<string, number>>({});

  useEffect(() => {
    if (scrollRef.current && activeKey) {
      setTimeout(() => {
        const xOffset = pillLayouts.current[activeKey];
        if (xOffset !== undefined) {
          scrollRef.current?.scrollTo({ x: Math.max(0, xOffset - 24), animated: true });
        }
      }, 50);
    }
  }, [activeKey]);

  return (
    <View style={[styles.container, {
      backgroundColor: theme.colors.background,
      borderBottomColor: theme.colors.border,
    }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {sections.map((section) => {
          const isActive = section.key === activeKey;
          return (
            <Pressable
              key={section.key}
              onLayout={(e) => { pillLayouts.current[section.key] = e.nativeEvent.layout.x; }}
              onPress={() => onSelect(section.key)}
              style={({ pressed }) => [
                styles.pill,
                {
                  backgroundColor: isActive ? theme.colors.secondary : theme.colors.surface,
                  borderColor: isActive ? theme.colors.secondary : theme.colors.border,
                  opacity: pressed ? 0.85 : 1,
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                {section.imageUrl && (
                  <Image source={section.imageUrl} style={styles.categoryImage} />
                )}
                <ThemedText
                  variant="smallStrong"
                  style={{ color: isActive ? palette.white : theme.colors.textSecondary }}
                >
                  {section.title}
                </ThemedText>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    shadowColor: palette.paper,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
  },
  row: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    borderRadius: radii.pill, borderWidth: 1.5,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    height: 36,
  },
  count: {
    borderRadius: radii.sm, paddingHorizontal: 5, paddingVertical: 1,
  },
  categoryImage: {
    width: 20, height: 20, borderRadius: 10,
  },
});

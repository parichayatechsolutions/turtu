import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';

interface QuickTagsProps {
  rating: number;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
}

const POSITIVE_TAGS = ['Polite', 'Easy to find', 'Prompt at door', 'Clear instructions', 'Friendly'];
const NEGATIVE_TAGS = ['Hard to find', 'Wrong address', 'Made me wait', 'Rude', 'No response'];

export function QuickTags({ rating, selectedTags, onToggleTag }: QuickTagsProps) {
  const theme = useTheme();

  if (rating === 0) return null;

  const isNegative = rating <= 2;
  const tagList = isNegative ? NEGATIVE_TAGS : POSITIVE_TAGS;
  const label = isNegative ? 'What went wrong?' : 'What went well?';

  return (
    <View style={styles.container}>
      <ThemedText variant="smallStrong" style={{ color: theme.colors.text, marginBottom: 10 }}>
        {label}
      </ThemedText>

      <View style={styles.tagsRow}>
        {tagList.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          let bg = theme.colors.surface;
          let border = theme.colors.border;
          let textCol = theme.colors.text;

          if (isSelected) {
            if (isNegative) {
              bg = theme.palette.dangerSurface;
              border = theme.colors.danger;
              textCol = theme.colors.danger;
            } else {
              bg = theme.colors.successSurface;
              border = theme.colors.primary;
              textCol = theme.colors.primary;
            }
          }

          return (
            <TouchableOpacity
              key={tag}
              activeOpacity={0.7}
              hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
              onPress={() => onToggleTag(tag)}
              style={[
                styles.tagChip,
                {
                  backgroundColor: bg,
                  borderColor: border,
                },
              ]}
            >
              <ThemedText
                variant="caption"
                style={{
                  color: textCol,
                  fontWeight: isSelected ? '700' : '600',
                  fontSize: 13,
                }}
              >
                {tag}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  tagChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
  },
});

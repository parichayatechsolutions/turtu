import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme, spacing, radii, hairline, hairline1, hairline2, palette } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon, Check } from '@/icons';
import type { CustomisationGroup } from '@/features/restaurants/types';

type Props = {
  group: CustomisationGroup;
  selected: string[];
  onToggle: (choiceId: string) => void;
};

export function CustomisationChoiceGroup({ group, selected, onToggle }: Props) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <Row align="flex-start" justify="space-between" style={styles.sectionHeader}>
        <Stack gap="none">
          <ThemedText variant="bodyStrong">{group.title}</ThemedText>
          {group.subTitle && (
            <ThemedText variant="small" color="textSecondary">
              {group.subTitle}
            </ThemedText>
          )}
        </Stack>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: group.required
                ? theme.colors.dangerSurface
                : theme.colors.surfaceMuted,
              borderColor: group.required
                ? theme.colors.dangerBorder
                : theme.colors.border,
            },
          ]}
        >
          <ThemedText
            variant="label"
            style={{ color: group.required ? theme.colors.danger : theme.colors.textSecondary }}
          >
            {group.required ? 'REQUIRED' : 'OPTIONAL'}
          </ThemedText>
        </View>
      </Row>

      {group.choices.map((choice) => {
        const isSelected = selected.includes(choice.id);
        const isDisabled = !!choice.outOfStock;

        return (
          <Pressable
            key={choice.id}
            onPress={() => !isDisabled && onToggle(choice.id)}
            style={[
              styles.choice,
              {
                borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                backgroundColor: isSelected ? theme.colors.successSurface : theme.colors.surface,
                opacity: isDisabled ? 0.55 : 1,
              },
            ]}
          >
            <View
              style={[
                group.multiSelect ? styles.checkbox : styles.radio,
                {
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.transparent,
                },
              ]}
            >
              {isSelected && (
                group.multiSelect ? (
                  <Icon icon={Check} size={14} color="textOnDark" />
                ) : (
                  <View
                    style={[
                      styles.radioDot,
                      { backgroundColor: palette.white },
                    ]}
                  />
                )
              )}
            </View>

            <Stack gap="none" style={styles.flex1}>
              <Row align="center" gap="xs">
                <ThemedText
                  variant="smallStrong"
                  style={{ color: isSelected ? theme.colors.primary : theme.colors.text }}
                >
                  {choice.name}
                </ThemedText>
                {choice.popular && (
                  <View style={[styles.popularTag, { backgroundColor: theme.colors.warning }]}>
                    <ThemedText variant="label" style={{ color: theme.colors.textOnDark }}>
                      ⭐ Popular
                    </ThemedText>
                  </View>
                )}
              </Row>
              {choice.desc && (
                <ThemedText variant="caption" color="textSecondary">
                  {choice.desc}
                </ThemedText>
              )}
            </Stack>

            {choice.outOfStock ? (
              <View
                style={[
                  styles.oosBadge,
                  {
                    backgroundColor: theme.colors.dangerSurface,
                    borderColor: theme.colors.dangerBorder,
                  },
                ]}
              >
                <ThemedText variant="label" style={{ color: theme.colors.danger }}>
                  OUT OF STOCK
                </ThemedText>
              </View>
            ) : choice.price === 0 ? (
              <View style={[styles.freeBadge, { backgroundColor: theme.colors.successSurface }]}>
                <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>
                  FREE
                </ThemedText>
              </View>
            ) : (
              <ThemedText
                variant="smallStrong"
                style={{ color: group.multiSelect ? theme.colors.primary : theme.colors.text }}
              >
                {group.multiSelect ? `+₹${choice.price}` : `₹${choice.price}`}
              </ThemedText>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionHeader: { marginBottom: spacing.sm, marginTop: spacing.lg },
  badge: {
    paddingHorizontal: spacing.sm, paddingVertical: hairline,
    borderRadius: radii.pill, borderWidth: hairline1,
  },
  choice: {
    flexDirection: 'row', alignItems: 'center',
    gap: spacing.sm, padding: spacing.md,
    borderWidth: hairline2, borderRadius: radii.card,
    marginBottom: spacing.sm,
  },
  flex1: { flex: 1, minWidth: 0 },
  radio: {
    width: radii.radioOuter * 2, height: radii.radioOuter * 2,
    borderRadius: radii.radioOuter, borderWidth: hairline2,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  radioDot: {
    width: spacing.xs * 2, height: spacing.xs * 2, borderRadius: radii.radioInner,
  },
  checkbox: {
    width: radii.radioOuter * 2, height: radii.radioOuter * 2,
    borderRadius: radii.sm, borderWidth: hairline2,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  popularTag: {
    paddingHorizontal: spacing.xs, paddingVertical: hairline2, borderRadius: radii.xs,
  },
  oosBadge: {
    paddingHorizontal: spacing.sm, paddingVertical: hairline,
    borderRadius: radii.sm, borderWidth: hairline1, flexShrink: 0,
  },
  freeBadge: {
    paddingHorizontal: spacing.sm, paddingVertical: hairline,
    borderRadius: radii.sm, flexShrink: 0,
  },
});

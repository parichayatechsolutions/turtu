import { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Modal } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useTheme, spacing, radii, hairline1, hairline2, shadows, animation } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon, X } from '@/icons';
import type { MenuItem, CustomisationGroup } from '@/features/restaurants/types';

import { CustomisationChoiceGroup } from '@/features/restaurants/components/customisation-choice-group';
import {
  SpiceLevelSelector,
  InstructionsField,
  CustomisationActionBar,
} from '@/features/restaurants/components/customisation-controls';

type CustomisationResult = {
  choices: Record<string, string[]>;
  spiceLevel?: string;
  totalAddonPrice: number;
};

type Props = {
  visible: boolean;
  item: MenuItem;
  restaurantId: string;
  onClose: () => void;
  onAdd: (qty: number, customisation: CustomisationResult, instructions: string) => void;
  initialInstructions?: string;
  initialCustomisation?: CustomisationResult;
  initialQty?: number;
  mode?: 'add' | 'edit';
};

export function ItemCustomisationSheet({
  visible,
  item,
  restaurantId: _restaurantId,
  onClose,
  onAdd,
  initialInstructions = '',
  initialCustomisation,
  initialQty = 1,
  mode = 'add',
}: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedChoices, setSelectedChoices] = useState<Record<string, string[]>>({});
  const [spiceLevel, setSpiceLevel] = useState(item.spiceLevels?.[1] ?? '');
  const [qty, setQty] = useState(1);
  const [instructions, setInstructions] = useState('');
  const [addState, setAddState] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    if (visible) {
      if (mode === 'edit' && initialCustomisation) {
        setSelectedChoices(initialCustomisation.choices);
        setSpiceLevel(initialCustomisation.spiceLevel ?? item.spiceLevels?.[1] ?? '');
        setQty(initialQty);
      } else {
        setSelectedChoices({});
        setSpiceLevel(item.spiceLevels?.[1] ?? '');
        setQty(1);
      }
      setInstructions(initialInstructions);
      setAddState('idle');
    }
  }, [visible, item.spiceLevels, initialInstructions, initialCustomisation, initialQty, mode]);

  const groups = item.customisationGroups ?? [];

  // ── Derived state ─────────────────────────────────────────────────────────

  const isRequiredDone = groups
    .filter((g) => g.required)
    .every((g) => (selectedChoices[g.id]?.length ?? 0) > 0);

  // Base price from the first required group's selection (or the item's base price)
  const requiredGroup = groups.find((g) => g.required && !g.multiSelect);
  const selectedRequiredId = requiredGroup
    ? selectedChoices[requiredGroup.id]?.[0]
    : undefined;
  let basePrice = item.price;
  if (requiredGroup) {
    if (selectedRequiredId) {
      basePrice = requiredGroup.choices.find((c) => c.id === selectedRequiredId)?.price ?? item.price;
    } else {
      basePrice = 0;
    }
  }

  const totalAddonPrice = groups
    .filter((g) => g.multiSelect)
    .flatMap((g) =>
      (selectedChoices[g.id] ?? []).map((id) => g.choices.find((c) => c.id === id)?.price ?? 0)
    )
    .reduce((a, b) => a + b, 0);

  const lineTotal = (basePrice + totalAddonPrice) * qty;

  // ── Choice toggle ─────────────────────────────────────────────────────────

  function toggleChoice(group: CustomisationGroup, choiceId: string) {
    setSelectedChoices((prev) => {
      const current = prev[group.id] ?? [];
      if (group.multiSelect) {
        const next = current.includes(choiceId)
          ? current.filter((id) => id !== choiceId)
          : [...current, choiceId];
        return { ...prev, [group.id]: next };
      } else {
        // Radio — replace
        return { ...prev, [group.id]: [choiceId] };
      }
    });
  }

  async function handleAdd() {
    if (!isRequiredDone) return;
    if (addState !== 'idle') return;
    setAddState('loading');

    // Simulated processing delay to show the loading spinner
    await new Promise((resolve) => setTimeout(resolve, animation.buttonLoading));

    setAddState('success');
    // Execute the actual cart addition behind the scenes
    onAdd(qty, { choices: selectedChoices, spiceLevel: spiceLevel || undefined, totalAddonPrice }, instructions);

    // Show success checkmark briefly before closing
    await new Promise((resolve) => setTimeout(resolve, animation.buttonSuccess));
    onClose();
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={StyleSheet.absoluteFill}>
        <BlurView tint="dark" intensity={80} style={StyleSheet.absoluteFill} />
      </Pressable>

      <View
        style={[
          styles.sheet,
          {
            backgroundColor: theme.colors.surface,
            paddingBottom: spacing.lg,
            ...theme.shadows.sheet,
          },
        ]}
      >
        <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <View style={[styles.itemImageBox, { backgroundColor: theme.colors.allert }]}>
            {item.imageUrl ? (
              <Image source={item.imageUrl} style={styles.itemImage} contentFit="cover" />
            ) : (
              <ThemedText style={{ fontSize: 36 }}>🍛</ThemedText>
            )}
          </View>

          <Stack gap="xs" style={styles.flex1}>
            <Row align="center" gap="xs">
              <View
                style={[
                  styles.vegBox,
                  { borderColor: item.isVeg ? theme.colors.primary : theme.colors.danger },
                ]}
              >
                {item.isVeg ? (
                  <View style={[styles.vegDot, { backgroundColor: theme.colors.primary }]} />
                ) : (
                  <View style={[styles.nonVegTriangle, { borderBottomColor: theme.colors.danger }]} />
                )}
              </View>
              {item.bestseller && (
                <View style={[styles.bestsellerTag, { backgroundColor: theme.colors.warning }]}>
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.textOnDark }}>
                    ⭐ BESTSELLER
                  </ThemedText>
                </View>
              )}
            </Row>

            <ThemedText variant="h3">{item.name}</ThemedText>
            <ThemedText variant="small" color="textSecondary">
              Starts from{' '}
              <ThemedText variant="smallStrong" color="text">
                ₹{item.price}
              </ThemedText>
            </ThemedText>
          </Stack>

          <Pressable
            onPress={onClose}
            hitSlop={spacing.sm}
            style={[styles.closeBtn, { backgroundColor: theme.colors.background }]}
          >
            <Icon icon={X} size="sm" color="textSecondary" />
          </Pressable>
        </View>

        <ScrollView
          style={styles.body}
          contentContainerStyle={{ paddingBottom: spacing.xl }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {groups.map((group) => (
            <CustomisationChoiceGroup
              key={group.id}
              group={group}
              selected={selectedChoices[group.id] ?? []}
              onToggle={(choiceId) => toggleChoice(group, choiceId)}
            />
          ))}

          {(item.spiceLevels?.length ?? 0) > 0 && (
            <View style={styles.section}>
              <Row align="flex-start" justify="space-between" style={styles.sectionHeader}>
                <Stack gap="none">
                  <ThemedText variant="bodyStrong">Spice level</ThemedText>
                  <ThemedText variant="small" color="textSecondary">
                    Default: {item.spiceLevels![1]}
                  </ThemedText>
                </Stack>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border },
                  ]}
                >
                  <ThemedText variant="label" style={{ color: theme.colors.textSecondary }}>
                    OPTIONAL
                  </ThemedText>
                </View>
              </Row>
              <SpiceLevelSelector
                levels={item.spiceLevels!}
                selected={spiceLevel}
                onSelect={setSpiceLevel}
              />
            </View>
          )}

          <InstructionsField value={instructions} onChange={setInstructions} />
        </ScrollView>

        <CustomisationActionBar
          isReady={isRequiredDone}
          qty={qty}
          total={lineTotal}
          addState={addState}
          mode={mode}
          onDecQty={() => setQty((q) => Math.max(1, q - 1))}
          onIncQty={() => setQty((q) => Math.min(10, q + 1))}
          onAdd={handleAdd}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    height: '90%',
    display: 'flex',
    flexDirection: 'column',
  },
  handle: {
    width: 36, height: spacing.xs, borderRadius: radii.xxs,
    alignSelf: 'center', marginTop: spacing.md, flexShrink: 0,
  },
  header: {
    flexDirection: 'row', alignItems: 'flex-start',
    gap: spacing.md, padding: spacing.lg,
    borderBottomWidth: hairline1, flexShrink: 0,
  },
  itemImageBox: {
    width: 76, height: 76, borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden', flexShrink: 0,
  },
  itemImage: { width: '100%', height: '100%' },
  flex1: { flex: 1, minWidth: 0 },
  vegBox: {
    width: 14, height: 14, borderRadius: radii.xxs, borderWidth: hairline2,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  vegDot: { width: spacing.sm - 2, height: spacing.sm - 2, borderRadius: radii.xs },
  nonVegTriangle: {
    width: 0, height: 0, backgroundColor: 'transparent', borderStyle: 'solid',
    borderLeftWidth: 3.5, borderRightWidth: 3.5, borderBottomWidth: spacing.sm - 2,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
  },
  bestsellerTag: {
    paddingHorizontal: spacing.xs, paddingVertical: hairline2, borderRadius: radii.xs,
  },
  closeBtn: {
    width: spacing['3xl'], height: spacing['3xl'], borderRadius: radii.pill,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  body: { flex: 1 },
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionHeader: { marginBottom: spacing.sm, marginTop: spacing.lg },
  badge: {
    paddingHorizontal: spacing.sm, paddingVertical: hairline2,
    borderRadius: radii.pill, borderWidth: hairline1,
  },
});

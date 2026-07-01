import { StyleSheet, View, TextInput, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectParcelDescription } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { setDescription } from '@/features/PickAndDrop/ParcelDetails/store/ParcelDetailsSlice';
import { useToast } from '@/components/ui/toast';

const HINTS = [
  { label: '🎂 Cake', value: "🎂 Birthday cake — please don't tilt" },
  { label: '📄 Documents', value: '📄 Important documents inside' },
  { label: '👕 Clothes', value: '👕 Clothes / fabric items' },
  { label: '🎁 Gift', value: '🎁 Gift — please handle carefully' },
];

export function DescriptionInput() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const description = useAppSelector(selectParcelDescription);
  const toast = useToast();

  const handleHintClick = (value: string) => {
    dispatch(setDescription(value));
    toast.show('Tip added', 'success');
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface }, shadows.card]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          What's <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>inside</ThemedText>?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXs }}>
          Optional · Helps your partner handle the parcel right
        </ThemedText>
      </View>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            color: theme.colors.text
          }
        ]}
        placeholder="e.g., birthday cake — please don't tilt · 2 pairs of jeans · documents in folder"
        placeholderTextColor={theme.colors.textSecondary}
        multiline
        maxLength={200}
        value={description}
        onChangeText={(text) => dispatch(setDescription(text))}
      />

      <View style={styles.metaRow}>
        <View style={styles.hints}>
          {HINTS.map((hint, idx) => (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.7}
              style={[styles.chip, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
              onPress={() => handleHintClick(hint.value)}
            >
              <ThemedText variant="labelStrong" style={{ color: theme.colors.text }}>{hint.label}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, marginTop: spacing.xs, alignSelf: 'flex-end' }}>
        {description.length} / 200
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  input: {
    width: '100%',
    minHeight: pickAndDropSize.illusHeight,
    padding: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.md,
    fontFamily: 'DMSans_400Regular', // matching ThemedText default
    fontSize: 13,
    lineHeight: 19.5,
    textAlignVertical: 'top',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  hints: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  chip: {
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.pill,
    paddingVertical: pickAndDropSize.gapXs,
    paddingHorizontal: pickAndDropSize.chipPaddingH,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

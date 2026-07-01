import { View, Pressable, StyleSheet, Image } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Clock, PenLine } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';

type StoreNotesProps = {
  storeGroups: StoreGroup[];
  notes: Record<string, string>;
  onOpenNoteModal: (storeId: string) => void;
};

export function StoreNotes({ storeGroups, notes, onOpenNoteModal }: StoreNotesProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.sectionTitle, styles.sectionSpacer]}>
        <ThemedText style={[styles.sectionTitleText, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}>
          Delivery <ThemedText style={{ fontFamily: theme.fontFamilies.displayItalic, color: theme.palette.forest }}>instructions</ThemedText>
        </ThemedText>
        <ThemedText variant="microStrong" color="textSecondary">Optional · per store</ThemedText>
      </View>

      <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
        {storeGroups.map((group, index) => {
          const hasValue = !!notes[group.storeId];
          const val = notes[group.storeId];
          const isLast = index === storeGroups.length - 1;
          const isFirst = index === 0;

          return (
            <View
              key={group.storeId}
              style={[
                styles.storeNoteRow,
                { borderBottomColor: theme.colors.border },
                isLast && { borderBottomWidth: 0, paddingBottom: 0 },
                isFirst && { paddingTop: 0 }
              ]}
            >
              <View style={styles.snrHeader}>
                <View style={[styles.snrLogo, { backgroundColor: theme.colors.background }]}>
                  {group.logoImage ? (
                    <Image source={group.logoImage} style={styles.logoImg} />
                  ) : (
                    <ThemedText style={{ fontSize: 15 }}>{group.emoji}</ThemedText>
                  )}
                </View>
                <ThemedText variant="smallStrong" color="text" style={styles.snrName}>
                  {group.name}
                </ThemedText>
                <View style={[styles.snrEta, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
                  <Icon icon={Clock} size={9} color={theme.palette.forest} strokeWidth={2.5} />
                  <ThemedText style={{ fontSize: 10, fontWeight: '700', letterSpacing: 0.4, color: theme.colors.text }}>
                    {group.etaMinutes} MIN
                  </ThemedText>
                </View>
              </View>

              <View style={styles.snrNoteRow}>
                <Icon icon={PenLine} size={13} color={theme.colors.textSecondary} strokeWidth={2.4} style={styles.snrNoteIcon} />
                <Pressable
                  style={({ pressed }) => [
                    styles.snrNoteInput,
                    { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
                    hasValue && { backgroundColor: theme.palette.frost, borderColor: theme.palette.forest, borderStyle: 'solid' },
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={() => onOpenNoteModal(group.storeId)}
                >
                  <ThemedText
                    style={[
                      styles.snrNoteInputText,
                      hasValue ? { color: theme.colors.text, fontWeight: '600' } : { color: theme.colors.textSecondary, fontStyle: 'italic', fontWeight: '500' }
                    ]}
                    numberOfLines={1}
                  >
                    {hasValue ? `"${val}"` : `Add a note for ${group.name.replace(' Bakery', '').replace(' Bakehouse', "'s").replace(' Book House', '')}`}
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionSpacer: {
    marginTop: spacing.md,
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.01,
  },
  card: {
    marginHorizontal: spacing.lg,
    borderRadius: radii.cardLg,
    padding: spacing.md,
  },
  storeNoteRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
  },
  snrHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  snrLogo: {
    width: 30,
    height: 30,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    overflow: 'hidden',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  snrName: {
    flex: 1,
    minWidth: 0,
  },
  snrEta: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  snrNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 40,
  },
  snrNoteIcon: {
    flexShrink: 0,
  },
  snrNoteInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: 10,
    paddingVertical: 7,
    minHeight: 30,
    justifyContent: 'center',
  },
  snrNoteInputText: {
    fontSize: 11,
  },
});

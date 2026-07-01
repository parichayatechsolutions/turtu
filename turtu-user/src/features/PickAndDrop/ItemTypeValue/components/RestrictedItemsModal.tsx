import { Modal, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View, ScrollView } from 'react-native';
import { Icon, X, Check } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';

type RestrictedItemsModalProps = {
  visible: boolean;
  onClose: () => void;
};

const RESTRICTED_ITEMS = [
  { name: 'Cash, gold, jewellery, valuables above declared limit', desc: 'High-value items beyond ₹10,000 require courier-level insurance — out of scope for our delivery network.' },
  { name: 'Illegal substances, drugs, alcohol', desc: 'Includes prescription drugs without verified order from a partner pharmacy.' },
  { name: 'Weapons, ammunition, explosives', desc: 'Includes pepper spray, knives, fireworks, and any flammable/combustible material.' },
  { name: 'Live animals or human remains', desc: 'Use specialist transport services for animal or biological transport.' },
  { name: 'Loose lithium batteries, hazardous chemicals', desc: 'Battery-operated devices are OK. Standalone batteries (especially damaged) are not.' },
  { name: 'Perishable food without ice/cold-pack', desc: 'Cakes, frozen food, dairy must be packed with cold-pack and marked fragile.' },
  { name: 'Original IDs / passports without insurance', desc: 'Documents need at least ₹2,000 declared value cover for replacement protection.' },
];

const ALLOWED_ITEMS = [
  { name: 'Phones, laptops, electronics (in original/secure packaging)', desc: 'Mark as fragile · Declare correct value' },
  { name: 'Cakes, dairy, perishables with cold-pack', desc: 'Mark as fragile · Same-day delivery recommended' },
  { name: 'Documents, books, clothes, gifts', desc: 'Standard handling · Cover not mandatory but recommended' },
];

export function RestrictedItemsModal({ visible, onClose }: RestrictedItemsModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity
          style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.backdrop }]}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
          <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

          <View style={styles.header}>
            <ThemedText variant="h2" style={styles.title}>
              Restricted items <ThemedText variant="h2" style={{ color: theme.colors.primary, fontStyle: 'italic' }}>— full list</ThemedText>
            </ThemedText>
            <TouchableOpacity style={[styles.closeBtn, { backgroundColor: theme.colors.surface }]} onPress={onClose}>
              <Icon icon={X} size="sm" color="textSecondary" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            <ThemedText variant="labelStrong" style={styles.sectionTitle}>❌ Cannot be sent</ThemedText>
            {RESTRICTED_ITEMS.map((item, i) => (
              <View key={i} style={[styles.row, { backgroundColor: theme.colors.dangerBorder }]}>
                <View style={[styles.iconBox, { backgroundColor: theme.colors.background }]}>
                  <Icon icon={X} size={14} color="danger" strokeWidth={2.5} />
                </View>
                <View style={styles.content}>
                  <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>{item.name}</ThemedText>
                  <ThemedText variant="caption" style={styles.desc}>{item.desc}</ThemedText>
                </View>
              </View>
            ))}

            <ThemedText variant="labelStrong" style={styles.sectionTitle}>✓ Can be sent</ThemedText>
            {ALLOWED_ITEMS.map((item, i) => (
              <View key={i} style={[styles.row, { backgroundColor: theme.colors.successSurface }]}>
                <View style={[styles.iconBox, { backgroundColor: theme.colors.background }]}>
                  <Icon icon={Check} size={14} color="success" strokeWidth={2.5} />
                </View>
                <View style={styles.content}>
                  <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>{item.name}</ThemedText>
                  <ThemedText variant="caption" style={styles.desc}>{item.desc}</ThemedText>
                </View>
              </View>
            ))}

            <View style={styles.bottomSpacer} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    paddingHorizontal: pickAndDropSize.modalPadding,
    maxHeight: '85%',
  },
  handle: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.dividerHeight,
    borderRadius: radii.xxs,
    alignSelf: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  closeBtn: {
    width: pickAndDropSize.iconLg,
    height: pickAndDropSize.iconLg,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    color: 'textSecondary',
    marginVertical: spacing.md,
    letterSpacing: 0.8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: pickAndDropSize.cardPaddingSmall,
    borderRadius: radii.lg,
    marginBottom: pickAndDropSize.gapXs,
  },
  iconBox: {
    width: pickAndDropSize.iconSm,
    height: pickAndDropSize.iconSm,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingTop: pickAndDropSize.gapXxs,
  },
  desc: {
    color: 'textSecondary',
    marginTop: pickAndDropSize.gapXxs,
    lineHeight: 15.4,
  },
  bottomSpacer: {
    height: spacing['4xl'],
  },
});

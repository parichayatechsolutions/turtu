import { Modal, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Icon, X, Search, ChevronRight } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import type { ContactAddress } from '@/features/PickAndDrop/types';

type ContactsSheetProps = {
  visible: boolean;
  onClose: () => void;
  onSelectContact: (contact: ContactAddress) => void;
};

// Mock contacts
const RECENT_CONTACTS: ContactAddress[] = [
  { name: 'Priya Sharma', phone: '+91 9876543220', placeRaw: 'Manyata Tech Park, Hebbal 560045', label: 'Office' },
  { name: 'Sunita Sharma', phone: '+91 9876543230', placeRaw: 'Indiranagar 12th Main, 4th Cross 560038', label: 'Mom' },
  { name: 'Suresh Kumar', phone: '+91 9876543290', placeRaw: 'Gokulam 3rd Stage, Mysore 570002', label: 'Uncle' },
  { name: 'Rohan Mehta', phone: '+91 9876543240', placeRaw: 'JP Nagar 7th Phase 560078', label: 'Friend' },
  { name: 'Kavya Iyer', phone: '+91 9876543250', placeRaw: 'Whitefield Phase 2, ITPL 560066', label: 'Cousin' },
];

export function ContactsSheet({ visible, onClose, onSelectContact }: ContactsSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]} activeOpacity={1} onPress={onClose}>
        <TouchableWithoutFeedback>
          <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />

            <View style={styles.header}>
              <ThemedText variant="h2">Choose recipient</ThemedText>
              <TouchableOpacity style={[styles.closeBtn, { backgroundColor: theme.colors.surface }]} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </TouchableOpacity>
            </View>

            <View style={[styles.searchBox, { backgroundColor: theme.colors.surface }]}>
              <Icon icon={Search} size="sm" color="textSecondary" />
              <TextInput
                style={[styles.searchInput, { color: theme.colors.text }]}
                placeholder="Search by name or phone..."
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <ThemedText variant="small" style={styles.recentLabel} color="textSecondary">
              RECENT
            </ThemedText>

            {RECENT_CONTACTS.map((contact, i) => (
              <TouchableOpacity
                key={i}
                style={styles.contactRow}
                onPress={() => onSelectContact(contact)}
              >
                <View style={[
                  styles.avatar,
                  { backgroundColor: i % 2 === 0 ? theme.colors.primary : theme.colors.info }
                ]}>
                  <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>
                    {contact.name.charAt(0)}
                  </ThemedText>
                </View>
                <View style={styles.contactInfo}>
                  <ThemedText variant="bodyStrong">{contact.name}</ThemedText>
                  <ThemedText variant="small" color="textSecondary">
                    {contact.phone} · {contact.placeRaw.split(',')[0]}
                  </ThemedText>
                </View>
                <Icon icon={ChevronRight} size="sm" color="textSecondary" />
              </TouchableOpacity>
            ))}
          </View>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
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
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    maxHeight: '80%',
  },
  handle: {
    width: pickAndDropSize.iconXl,
    height: spacing.xs,
    borderRadius: radii.xxs,
    alignSelf: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  closeBtn: {
    width: spacing['3xl'],
    height: spacing['3xl'],
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radii.md,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'DM Sans',
  },
  recentLabel: {
    letterSpacing: 0.6,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  avatar: {
    width: spacing['4xl'],
    height: spacing['4xl'],
    borderRadius: radii.hero,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
});

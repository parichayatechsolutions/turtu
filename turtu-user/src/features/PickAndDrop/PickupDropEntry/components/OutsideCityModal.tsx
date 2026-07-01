import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Icon, MapPin } from '@/icons';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';

type OutsideCityModalProps = {
  visible: boolean;
  onClose: () => void;
  onNotify: () => void;
};

export function OutsideCityModal({ visible, onClose, onNotify }: OutsideCityModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
        <View style={[styles.modal, { backgroundColor: theme.colors.background }]}>
          <View style={[styles.iconWrap, { backgroundColor: theme.colors.successSurface }]}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.secondary }]}>
              <Icon icon={MapPin} size="lg" color={theme.colors.accent} />
            </View>
          </View>

          <View style={styles.body}>
            <ThemedText variant="h2" style={styles.title}>Intercity coming soon</ThemedText>
            <ThemedText variant="body" color="textSecondary" style={styles.desc}>
              We currently deliver parcels within <ThemedText variant="bodyStrong">Bengaluru only</ThemedText>.
              Mysore and other cities will be available in a future update.
            </ThemedText>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.btn, styles.btnCancel, { backgroundColor: theme.colors.surface }]} onPress={onClose}>
              <ThemedText variant="bodyStrong">Got it</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnConfirm, { backgroundColor: theme.colors.secondary }]} onPress={onNotify}>
              <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>Notify Me</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  modal: {
    width: '100%',
    maxWidth: 320,
    borderRadius: radii.hero,
    overflow: 'hidden',
  },
  iconWrap: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    alignItems: 'center',
  },
  iconCircle: {
    width: pickAndDropSize.heroIcon,
    height: pickAndDropSize.heroIcon,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  title: {
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  desc: {
    textAlign: 'center',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  btn: {
    flex: 1,
    height: pickAndDropSize.buttonHeight,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCancel: {},
  btnConfirm: {},
});

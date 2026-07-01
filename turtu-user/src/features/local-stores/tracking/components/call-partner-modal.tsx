import { Modal, View, StyleSheet, Pressable, Text } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Phone, Info, Lock } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';
import type { TrackingPartner } from '@/features/local-stores/types/tracking-types';

interface CallPartnerModalProps {
  visible: boolean;
  partner: TrackingPartner | null;
  storeName: string;
  onClose: () => void;
  onCall: () => void;
}

export function CallPartnerModal({ visible, partner, storeName, onClose, onCall }: CallPartnerModalProps) {
  const theme = useTheme();

  if (!partner) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.colors.surface, ...theme.shadows.sheet }]}>

          <View style={[styles.iconWrap, { backgroundColor: theme.palette.forest }]}>
            <Icon icon={Phone} size={20} color="white" fill="white" />
          </View>

          <ThemedText variant="microStrong" color="textSecondary" style={styles.status}>CONNECTING SECURELY</ThemedText>
          <ThemedText style={{ fontFamily: theme.fontFamilies.display, fontSize: 22, fontWeight: '500', marginBottom: 2 }}>
            {partner.name}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={{ marginBottom: spacing.sm }}>
            {storeName} delivery partner
          </ThemedText>
          <ThemedText style={styles.number}>+91 80 4467 92XX</ThemedText>

          <View style={[styles.maskedStrip, { borderColor: theme.colors.border, backgroundColor: theme.colors.background }]}>
            <Icon icon={Lock} size={15} color={theme.colors.textSecondary} style={{ marginTop: 3 }} />
            <ThemedText style={[styles.maskedText, { color: theme.colors.textSecondary }]}>
              <Text style={{ fontWeight: '700', color: theme.colors.text }}>Masked number</Text> · Your real number is hidden from the partner. Call routed via LocalBites.
            </ThemedText>
          </View>

          <View style={styles.actions}>
            <Pressable style={[styles.btn, { backgroundColor: theme.colors.background }]} onPress={onClose}>
              <ThemedText style={{ fontWeight: '700' }}>Cancel</ThemedText>
            </Pressable>
            <Pressable style={[styles.btn, { backgroundColor: theme.palette.forest }]} onPress={onCall}>
              <Icon icon={Phone} size={14} color="white" />
              <ThemedText style={{ color: 'white', fontWeight: '700' }}>Call now</ThemedText>
            </Pressable>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,29,47,0.65)', justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  modal: { width: '100%', maxWidth: 320, borderRadius: radii.cardLg, padding: 22, alignItems: 'center' },
  iconWrap: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  status: { marginBottom: 4, letterSpacing: 0.8 },
  number: { fontFamily: 'monospace', fontSize: 14, fontWeight: '700', marginBottom: spacing.md, letterSpacing: 0.5 },
  maskedStrip: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: radii.md, borderWidth: 1, marginBottom: spacing.lg },
  maskedText: { flex: 1, fontSize: 10.5, lineHeight: 16 },
  actions: { flexDirection: 'row', gap: spacing.sm, width: '100%' },
  btn: { flex: 1, height: 44, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
});

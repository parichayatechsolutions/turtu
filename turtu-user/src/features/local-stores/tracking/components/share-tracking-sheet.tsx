import { Modal, View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Copy, MessageCircle } from '@/icons';
import { useTheme, spacing, radii, palette } from '@/theme';

interface ShareTrackingSheetProps {
  visible: boolean;
  orderId: string;
  onClose: () => void;
}

export function ShareTrackingSheet({ visible, orderId, onClose }: ShareTrackingSheetProps) {
  const theme = useTheme();

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.colors.surface, ...theme.shadows.sheet }]}>
          <View style={styles.handle} />
          
          <ThemedText style={styles.title}>Share live tracking</ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.sub}>
            All store deliveries · Valid until last delivery + 2h
          </ThemedText>

          <View style={[styles.linkRow, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
            <ThemedText style={styles.linkText} numberOfLines={1}>
              localbites.app/track/{orderId}
            </ThemedText>
            <Pressable style={[styles.copyBtn, { backgroundColor: theme.colors.text }]}>
              <ThemedText style={{ fontSize: 10, fontWeight: '700', color: theme.palette.amber }}>COPY</ThemedText>
            </Pressable>
          </View>

          <View style={styles.options}>
            <Pressable style={styles.option}>
              <View style={[styles.optionIcon, { backgroundColor: '#25D366' }]}><Icon icon={MessageCircle} size={24} color="white" /></View>
              <ThemedText style={styles.optionLabel}>WhatsApp</ThemedText>
            </Pressable>
            <Pressable style={styles.option}>
              <View style={[styles.optionIcon, { backgroundColor: '#0088CC' }]}><Icon icon={MessageCircle} size={24} color="white" /></View>
              <ThemedText style={styles.optionLabel}>Telegram</ThemedText>
            </Pressable>
            <Pressable style={styles.option}>
              <View style={[styles.optionIcon, { backgroundColor: theme.palette.slate }]}><Icon icon={MessageCircle} size={24} color="white" /></View>
              <ThemedText style={styles.optionLabel}>SMS</ThemedText>
            </Pressable>
            <Pressable style={styles.option}>
              <View style={[styles.optionIcon, { backgroundColor: theme.colors.text }]}><Icon icon={Copy} size={24} color={theme.palette.amber} /></View>
              <ThemedText style={styles.optionLabel}>Copy</ThemedText>
            </Pressable>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,29,47,0.55)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: palette.mist, alignSelf: 'center', marginBottom: spacing.md },
  title: { fontFamily: 'Fraunces', fontSize: 18, fontWeight: '500', textAlign: 'center', marginBottom: 4 },
  sub: { textAlign: 'center', marginBottom: spacing.md },
  linkRow: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: radii.md, borderWidth: 1, marginBottom: spacing.md },
  linkText: { flex: 1, fontFamily: 'monospace', fontSize: 11, fontWeight: '600' },
  copyBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.sm },
  options: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.sm },
  option: { alignItems: 'center', gap: 6 },
  optionIcon: { width: 50, height: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  optionLabel: { fontSize: 10.5, fontWeight: '700' },
});

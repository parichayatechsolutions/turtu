import { Modal, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Zap } from '@/icons';
import { useTheme } from '@/theme';

type SponsoredInfoModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function SponsoredInfoModal({ visible, onClose }: SponsoredInfoModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.content}>
            <ThemedText variant="h2" style={styles.title}>How featured stores work</ThemedText>

            <Stack gap="md" style={styles.list}>
              <View style={[styles.row, { borderBottomColor: theme.colors.border }]}>
                <View style={[styles.badge, { backgroundColor: theme.colors.successSurface }]}>
                  <Icon icon={Star} size={10} color="primary" />
                  <ThemedText variant="caption" style={{ fontSize: 9, fontWeight: '700', color: theme.colors.primary }}>
                    HANDPICKED
                  </ThemedText>
                </View>
                <View style={styles.textContent}>
                  <ThemedText variant="bodyStrong">Editor's pick</ThemedText>
                  <ThemedText variant="caption" color="textSecondary" style={styles.desc}>
                    Curated by our local team based on quality, ratings, and customer feedback. No fees paid.
                  </ThemedText>
                </View>
              </View>

              <View style={[styles.row, { borderBottomWidth: 0, paddingBottom: 0 }]}>
                <View style={[styles.badge, { backgroundColor: theme.colors.surfaceInverse }]}>
                  <Icon icon={Zap} size={10} color="warning" />
                  <ThemedText variant="caption" style={{ fontSize: 9, fontWeight: '700', color: theme.colors.warning }}>
                    SPONSORED
                  </ThemedText>
                </View>
                <View style={styles.textContent}>
                  <ThemedText variant="bodyStrong">Paid promotion</ThemedText>
                  <ThemedText variant="caption" color="textSecondary" style={styles.desc}>
                    Store paid for higher visibility. They still meet our quality bar and FSSAI verification.
                  </ThemedText>
                </View>
              </View>
            </Stack>
          </View>
          
          <TouchableOpacity onPress={onClose} activeOpacity={0.9} style={[styles.btn, { backgroundColor: theme.colors.text }]}>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.surface }}>GOT IT</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 18,
    overflow: 'hidden',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    textAlign: 'left',
    marginBottom: 20,
  },
  list: {
    marginBottom: 10,
  },
  row: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  textContent: {
    flex: 1,
    gap: 4,
  },
  desc: {
    lineHeight: 18,
  },
  btn: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

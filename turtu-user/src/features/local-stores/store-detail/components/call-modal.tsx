import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Phone, Lock, X } from '@/icons';
import { useTheme } from '@/theme';

type CallModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  storeName: string;
  maskedPhone: string;
};

export function CallModal({
  visible,
  onClose,
  onConfirm,
  storeName,
  maskedPhone,
}: CallModalProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={[styles.overlay, { paddingTop: insets.top }]}>
        <BlurView tint="dark" intensity={80} style={StyleSheet.absoluteFill} />
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />

        <View style={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          {/* Phone icon ring */}
          <View
            style={[styles.iconRing, { backgroundColor: theme.colors.primary }]}
          >
            <Icon icon={Phone} size={32} color="textOnDark" />
          </View>

          <ThemedText
            style={[styles.statusLabel, { color: theme.colors.textSecondary }]}
          >
            CONNECTING SECURELY
          </ThemedText>

          <ThemedText
            variant="h1"
            style={[styles.storeName, { fontFamily: theme.fontFamilies.display, color: theme.colors.text }]}
          >
            {storeName}
          </ThemedText>

          <ThemedText style={[styles.phoneNum, { color: theme.colors.textSecondary }]}>
            {maskedPhone}
          </ThemedText>

          {/* Privacy strip */}
          <View
            style={[
              styles.privacyStrip,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}
          >
            <Icon icon={Lock} size={14} color="textSecondary" />
            <ThemedText variant="caption" color="textSecondary" style={styles.privacyText}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                This is a masked number
              </ThemedText>
              {' '}· Your real number is hidden. Calls are routed via Turtu for your privacy.
            </ThemedText>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onClose}
              style={[
                styles.actionBtn,
                { backgroundColor: theme.colors.background },
              ]}
            >
              <ThemedText
                variant="labelStrong"
                style={{ color: theme.colors.text, textTransform: 'uppercase', fontSize: 12, letterSpacing: 0.04 }}
              >
                Cancel
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={onConfirm}
              style={[
                styles.actionBtn,
                { backgroundColor: theme.colors.primary, ...theme.shadows.green },
              ]}
            >
              <Icon icon={Phone} size={14} color="textOnDark" />
              <ThemedText
                variant="labelStrong"
                style={{
                  color: theme.colors.textOnDark,
                  textTransform: 'uppercase',
                  fontSize: 12,
                  letterSpacing: 0.04,
                }}
              >
                Call now
              </ThemedText>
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
    paddingHorizontal: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    padding: 22,
    paddingBottom: 18,
    alignItems: 'center',
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.30,
    shadowRadius: 40,
    elevation: 20,
  },
  iconRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.08,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  storeName: {
    fontSize: 22,
    letterSpacing: -0.01,
    marginBottom: 8,
    textAlign: 'center',
  },
  phoneNum: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.05,
    marginBottom: 14,
  },
  privacyStrip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    marginBottom: 18,
    width: '100%',
  },
  privacyText: {
    flex: 1,
    fontSize: 10.5,
    lineHeight: 15,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  actionBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
});

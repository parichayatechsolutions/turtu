import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Phone, X } from '@/icons';
import { CALL_NUMBERS } from '@/features/account/HelpSupport/Data/MockData';

type CallModalProps = {
  visible: boolean;
  onClose: () => void;
  onCallConfirm: () => void;
};

export function CallModal({ visible, onClose, onCallConfirm }: CallModalProps) {
  const theme = useTheme();

  if (!visible) return null;

  return (
    <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
      <View style={[styles.modal, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
        <View style={styles.content}>
          {/* Phone icon with ring pulse */}
          <View style={styles.iconCenter}>
            <View style={[styles.iconWrap, { backgroundColor: theme.palette.forest }]}>
              <Icon icon={Phone} color={theme.palette.white} size={28} strokeWidth={2.2} />
            </View>
          </View>

          <ThemedText variant="h2" color="text" style={styles.title}>
            Call LocalBites support
          </ThemedText>

          <ThemedText variant="small" color="textSecondary" style={styles.sub}>
            Available <ThemedText variant="smallStrong" style={{ color: theme.colors.text, fontWeight: '700' }}>24/7</ThemedText> for live
            orders. Standard call rates apply.
          </ThemedText>

          {/* Numbers */}
          <View style={[styles.numbersCard, { backgroundColor: theme.colors.surfaceMuted }]}>
            <View style={styles.numRow}>
              <ThemedText variant="label" color="textSecondary" style={styles.numLabel}>
                TOLL-FREE
              </ThemedText>
              <ThemedText variant="smallStrong" color="text" style={styles.numValue}>
                {CALL_NUMBERS.tollFree}
              </ThemedText>
            </View>
            <View style={[styles.numRow, { borderTopWidth: 1, borderTopColor: theme.colors.border }]}>
              <ThemedText variant="label" color="textSecondary" style={styles.numLabel}>
                {CALL_NUMBERS.local.label}
              </ThemedText>
              <ThemedText variant="smallStrong" color="text" style={styles.numValue}>
                {CALL_NUMBERS.local.number}
              </ThemedText>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: theme.colors.surfaceMuted },
                pressed && styles.btnPressed,
              ]}
            >
              <ThemedText variant="captionStrong" color="text" style={styles.cancelText}>
                CANCEL
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={onCallConfirm}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: theme.palette.forest, shadowColor: theme.palette.pine, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 12, elevation: 4 },
                pressed && styles.btnPressed,
              ]}
            >
              <Icon icon={Phone} color={theme.palette.white} size={13} strokeWidth={2.5} />
              <ThemedText variant="captionStrong" style={[styles.confirmText, { color: theme.colors.primaryOn }]}>
                CALL NOW
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 60,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    borderRadius: 20,
    width: '100%',
    maxWidth: 320,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.30,
    shadowRadius: 50,
    elevation: 16,
  },
  content: {
    padding: 22,
    alignItems: 'center',
  },
  iconCenter: {
    marginBottom: 12,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 6,
  },
  sub: {
    textAlign: 'center',
    marginBottom: 16,
  },
  numbersCard: {
    borderRadius: 10,
    padding: 10,
    paddingHorizontal: 12,
    marginBottom: 14,
    width: '100%',
  },
  numRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  numLabel: {
    flex: 1,
  },
  numValue: {},
  actions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  btnPressed: {
    transform: [{ scale: 0.97 }],
  },
  cancelText: {},
  confirmText: {},
});

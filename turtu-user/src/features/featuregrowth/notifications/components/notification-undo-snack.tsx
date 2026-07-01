import { StyleSheet, Pressable, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Info } from '@/icons';

interface NotificationUndoSnackProps {
  theme: any;
  showUndo: boolean;
  undoOpacity: Animated.Value;
  undoTranslateY: Animated.Value;
  undoType: 'dismiss' | 'mark_all';
  dismissedQueue: string[];
  onUndo: () => void;
}

export function NotificationUndoSnack({
  theme,
  showUndo,
  undoOpacity,
  undoTranslateY,
  undoType,
  dismissedQueue,
  onUndo,
}: NotificationUndoSnackProps) {
  if (!showUndo) return null;

  return (
    <Animated.View
      style={[
        styles.undoSnack,
        {
          backgroundColor: theme.colors.surfaceInverse,
          opacity: undoOpacity,
          transform: [{ translateY: undoTranslateY }],
        },
        theme.shadows.lg,
      ]}
    >
      <Icon icon={Info} size="sm" color="accent" />
      <ThemedText variant="body" style={{ color: theme.colors.textOnDark, flex: 1, marginLeft: 8 }}>
        {undoType === 'dismiss'
          ? dismissedQueue.length === 1
            ? 'Notification dismissed'
            : `${dismissedQueue.length} notifications dismissed`
          : 'All notifications marked as read.'}
      </ThemedText>
      <Pressable onPress={onUndo} style={styles.undoBtn}>
        <ThemedText variant="smallStrong" style={{ color: theme.colors.accent }}>
          UNDO
        </ThemedText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  undoSnack: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 100,
  },
  undoBtn: {
    borderWidth: 1.5,
    borderColor: 'rgba(255, 192, 31, 0.45)',
    borderRadius: 100,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
});

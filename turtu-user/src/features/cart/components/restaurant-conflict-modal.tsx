/**
 * RestaurantConflictModal
 *
 * Bottom-sheet-style modal that appears when the user attempts to add
 * items from a different restaurant. Gives them the option to clear the
 * current cart or cancel.
 */
import { View, Modal, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ShoppingCart, X } from '@/icons';
import { useTheme } from '@/theme';

type Props = {
  visible: boolean;
  currentRestaurantName: string;
  newRestaurantName: string;
  onClearAndAdd: () => void;
  onCancel: () => void;
};

export function RestaurantConflictModal({
  visible,
  currentRestaurantName,
  newRestaurantName,
  onClearAndAdd,
  onCancel,
}: Props) {
  const theme = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
      accessibilityViewIsModal
    >
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable
          style={[
            styles.modalCard,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radii.hero,
              ...theme.shadows.lg,
            },
          ]}
          // Stop presses from bubbling to backdrop
          onPress={() => {}}
        >
          <View
            style={[
              styles.iconWrap,
              { backgroundColor: theme.colors.dangerSurface },
            ]}
          >
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: theme.colors.danger,
                  borderRadius: theme.radii.cardLg,
                },
              ]}
            >
              <Icon icon={ShoppingCart} size="md" color="#fff" />
            </View>
          </View>

          <View style={styles.body}>
            <ThemedText variant="h2" color="text" style={{ textAlign: 'center', marginBottom: 8 }}>
              Replace cart items?
            </ThemedText>
            <ThemedText
              variant="body"
              color="textSecondary"
              style={{ textAlign: 'center', lineHeight: 20 }}
            >
              Your cart has items from{' '}
              <ThemedText variant="bodyStrong" color="text">
                {currentRestaurantName}
              </ThemedText>
              . Adding items from{' '}
              <ThemedText variant="bodyStrong" color="text">
                {newRestaurantName}
              </ThemedText>{' '}
              will clear your existing cart.
            </ThemedText>
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={onClearAndAdd}
              style={({ pressed }) => [
                styles.btn,
                {
                  backgroundColor: theme.colors.danger,
                  borderRadius: theme.radii.card,
                  opacity: pressed ? 0.85 : 1,
                  ...theme.shadows.card,
                },
              ]}
              accessibilityLabel="Clear cart and add new restaurant items"
            >
              <ThemedText variant="bodyStrong" style={{ color: '#fff' }}>
                Clear Cart & Add
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.btn,
                {
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.radii.card,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              accessibilityLabel="Cancel and keep current cart"
            >
              <ThemedText variant="bodyStrong" color="text">
                Cancel
              </ThemedText>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 320,
    overflow: 'hidden',
  },
  iconWrap: {
    paddingTop: 24,
    paddingBottom: 16,
    alignItems: 'center',
  },
  iconBadge: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: 22,
    paddingBottom: 14,
  },
  actions: {
    paddingHorizontal: 18,
    paddingBottom: 22,
    gap: 8,
  },
  btn: {
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

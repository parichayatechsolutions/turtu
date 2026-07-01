/**
 * GroceryOrderHelpCard
 *
 * Shows "Need to make changes?" or a support message if locked.
 */
import { View, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, HelpCircle, ChevronRight, Phone } from '@/icons';
import { useTheme, spacing, radii } from '@/theme';
import type { OrderStep } from '@/features/grocery/grocery-order-confirmed/components/grocery-order-progress-stepper';

type Props = {
  currentStep: OrderStep;
  onPress: () => void;
};

export function GroceryOrderHelpCard({ currentStep, onPress }: Props) {
  const theme = useTheme();
  
  // Locked if step is 'packing' or beyond
  const isLocked = currentStep !== 'confirmed';

  const helpText = isLocked
    ? 'Contact support team'
    : 'Need to make changes?';
  const helpSub = isLocked
    ? 'Order is being packed. Tap to reach out.'
    : 'Cancel free · Get help anytime';
  const CurrentIcon = isLocked ? Phone : HelpCircle;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, opacity: pressed ? 0.8 : 1 },
      ]}
      accessibilityLabel={helpText}
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surface }]}>
        <Icon icon={CurrentIcon} size="sm" color={theme.colors.textSecondary} />
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText variant="bodyStrong" style={{ fontSize: 13 }}>
          {helpText}
        </ThemedText>
        <ThemedText variant="caption" color="textSecondary">
          {helpSub}
        </ThemedText>
      </View>
      <Icon icon={ChevronRight} size="sm" color={theme.colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: spacing.md },
  iconWrap: {
    width: 36, height: 36,
    borderRadius: radii.lg,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0 } });

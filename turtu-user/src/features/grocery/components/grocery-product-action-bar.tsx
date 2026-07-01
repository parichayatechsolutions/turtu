import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Zap, ArrowRight, Bell } from '@/icons';
import { ProductVariant } from '@/features/grocery/types';
import { useToast } from '@/components/ui/toast';

interface GroceryProductActionBarProps {
  currentVariant: ProductVariant;
  cartQuantity: number;
  isOos: boolean;
  handleAdd: () => void;
  handleRemove: () => void;
}

export function GroceryProductActionBar({ currentVariant, cartQuantity, isOos, handleAdd, handleRemove }: GroceryProductActionBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const toast = useToast();

  return (
    <View style={[styles.actionBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, shadowColor: theme.colors.text, paddingBottom: Math.max(insets.bottom, 24) }]}>
      {(currentVariant.discount || 0) > 0 && !isOos && (
        <Row align="center" gap="xs" style={[styles.savingsStrip, { backgroundColor: theme.colors.successSurface }]}>
          <Icon icon={Zap} size="sm" color="success" style={{ width: 14, height: 14 }} />
          <ThemedText variant="label" style={{ color: theme.colors.success, fontSize: 11 }}>
            You save <ThemedText variant="labelStrong" style={{ color: theme.colors.success, fontSize: 11 }}>₹{currentVariant.oldPrice! - currentVariant.price}</ThemedText> on this pack
          </ThemedText>
        </Row>
      )}
      <Row align="center" gap="md">
        <View style={{ flex: 1 }}>
          <ThemedText variant="label" style={{ color: theme.colors.textSecondary, letterSpacing: 0.5, textTransform: 'uppercase' }}>Total</ThemedText>
          <ThemedText variant="h1" style={{ fontFamily: theme.typography.display.fontFamily, fontSize: 18, lineHeight: 22 }}>₹{currentVariant.price * (cartQuantity || 1)}</ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 1 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{currentVariant.weight}</ThemedText> · {cartQuantity || 1} unit{cartQuantity > 1 ? 's' : ''}
          </ThemedText>
        </View>
        
        {isOos ? (
          <Pressable 
            style={[styles.notifyBtn, { backgroundColor: theme.colors.info }]}
            onPress={() => toast.show("We'll notify you when this is back in stock", "info")}
          >
            <Icon icon={Bell} size="sm" color="surface" />
            <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, fontSize: 13, letterSpacing: 0.5 }}>NOTIFY ME</ThemedText>
          </Pressable>
        ) : cartQuantity > 0 ? (
          <Row align="center" style={[styles.stepperLarge, { borderColor: theme.colors.primary }]}>
            <Pressable onPress={handleRemove} style={styles.stepperBtn}>
              <ThemedText variant="h2" style={{ color: theme.colors.primary }}>-</ThemedText>
            </Pressable>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <ThemedText variant="h2" style={{ color: theme.colors.primary }}>{cartQuantity}</ThemedText>
            </View>
            <Pressable onPress={handleAdd} style={styles.stepperBtn}>
              <ThemedText variant="h2" style={{ color: theme.colors.primary }}>+</ThemedText>
            </Pressable>
          </Row>
        ) : (
          <Pressable style={[styles.addBtn, { backgroundColor: theme.colors.text }]} onPress={handleAdd}>
            <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, fontSize: 13, letterSpacing: 0.5 }}>ADD TO CART</ThemedText>
            <Icon icon={ArrowRight} size="sm" color="surface" />
          </Pressable>
        )}
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 10,
  },
  savingsStrip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 8,
  },
  addBtn: {
    flex: 1.4,
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  notifyBtn: {
    flex: 1.4,
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  stepperLarge: {
    width: 130,
    height: 52,
    borderWidth: 2,
    borderRadius: 14,
  },
  stepperBtn: {
    width: 44,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

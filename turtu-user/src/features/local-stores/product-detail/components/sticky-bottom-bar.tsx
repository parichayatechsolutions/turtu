import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row } from '@/components/layout';
import type { Variant } from '@/features/local-stores/types';

type Props = {
  qty: number;
  setQty: (qty: number) => void;
  selectedVariant: Variant;
  isEggless: boolean;
  egglessSurchargeInPaise: number;
  onAddToCart: () => void;
};

export function StickyBottomBar({ qty, setQty, selectedVariant, isEggless, egglessSurchargeInPaise, onAddToCart }: Props) {
  const theme = useTheme();

  const unitPrice = selectedVariant.priceInPaise + (isEggless ? egglessSurchargeInPaise : 0);
  const total = unitPrice * qty;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: theme.spacing.xl + theme.spacing.sm }]}>
      <View style={[styles.stepper, { backgroundColor: theme.colors.background }]}>
        <TouchableOpacity 
          style={[styles.stepperBtn, { shadowColor: theme.colors.text }, qty <= 1 && styles.stepperBtnDisabled]} 
          disabled={qty <= 1}
          onPress={() => setQty(qty - 1)}
          activeOpacity={0.8}
        >
          <ThemedText style={{ fontSize: 18, lineHeight: 20 }}>−</ThemedText>
        </TouchableOpacity>
        
        <ThemedText style={styles.qtyNum}>{qty}</ThemedText>
        
        <TouchableOpacity 
          style={[styles.stepperBtn, { shadowColor: theme.colors.text }]} 
          onPress={() => setQty(qty + 1)}
          activeOpacity={0.8}
        >
          <ThemedText style={{ fontSize: 18, lineHeight: 20 }}>+</ThemedText>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.addBtn, { backgroundColor: theme.colors.text, shadowColor: theme.colors.text }]}
        activeOpacity={0.8}
        onPress={onAddToCart}
      >
        <ThemedText variant="bodyStrong" color="textOnDark" style={styles.addBtnText}>ADD TO CART</ThemedText>
        <View style={styles.addBtnDivider} />
        <ThemedText variant="h3" color="textOnDark" style={styles.addBtnPrice}>
          ₹{(total / 100).toFixed(0)}
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
    padding: 4,
  },
  stepperBtn: {
    width: 32,
    height: 32,
    backgroundColor: 'white',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  stepperBtnDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
    elevation: 0,
  },
  qtyNum: {
    minWidth: 32,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'JetBrains Mono',
  },
  addBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.20,
    shadowRadius: 20,
    elevation: 4,
  },
  addBtnText: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  addBtnDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  addBtnPrice: {
    fontWeight: '600',
  },
});

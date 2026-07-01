/**
 * GrocerySubstituteSheet
 *
 * Bottom sheet shown when a user clicks "Find Substitute" on an out-of-stock item.
 * Displays alternatives with price differences and tags (e.g. "Best match").
 */
import { useState } from 'react';
import { Modal, View, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, X } from '@/icons';
import { useTheme, type Theme, spacing, radii } from '@/theme';
import type { GroceryCartItem } from '@/features/grocery/grocery-cart/types/cart';

export type SubstituteItem = {
  id: string;
  name: string;
  brand: string;
  weightLabel: string;
  priceInPaise: number;
  isVeg: boolean;
  bestMatch?: boolean;
  notes?: string;
  imageUrl?: any;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  targetItem: GroceryCartItem | null;
  substitutes: SubstituteItem[];
  onSelectSubstitute: (sub: SubstituteItem) => void;
};

export function GrocerySubstituteSheet({
  visible,
  onClose,
  targetItem,
  substitutes,
  onSelectSubstitute }: Props) {
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();
  const [pendingSubstitute, setPendingSubstitute] = useState<SubstituteItem | null>(null);

  if (!visible || !targetItem) return null;

  const targetPrice = targetItem.priceInPaise;

  const handleSelect = (sub: SubstituteItem) => {
    if (sub.priceInPaise > targetPrice) {
      setPendingSubstitute(sub);
    } else {
      onSelectSubstitute(sub);
    }
  };

  const handleConfirm = () => {
    if (pendingSubstitute) {
      onSelectSubstitute(pendingSubstitute);
      setPendingSubstitute(null);
    }
  };

  const handleCancelConfirm = () => {
    setPendingSubstitute(null);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.overlay, { backgroundColor: theme.colors.backdrop }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close substitute sheet" />
        
        <View style={[styles.sheet, { paddingBottom: Math.max(24, insets.bottom + 12) }]}>
          <View style={styles.handle} />
          
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.titleWrap}>
                <ThemedText variant="h2" style={styles.title}>Find substitute</ThemedText>
                <ThemedText style={styles.sub}>
                  For <ThemedText style={styles.subBold}>{targetItem.name} {targetItem.weightLabel}</ThemedText> · {substitutes.length} alternatives available in your area
                </ThemedText>
              </View>
              <Pressable onPress={onClose} style={styles.closeBtn}>
                <Icon icon={X} size="sm" color={theme.colors.steel ?? theme.colors.textMuted} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 400 }}>
              {substitutes.map((sub) => {
                const diff = sub.priceInPaise - targetPrice;
                const diffRupees = Math.abs(diff) / 100;
                
                return (
                  <Pressable
                    key={sub.id}
                    onPress={() => handleSelect(sub)}
                    style={({ pressed }) => [
                      styles.subItem,
                      { opacity: pressed ? 0.7 : 1 }
                    ]}
                  >
                    <View style={styles.subImg}>
                      <ThemedText style={{ fontSize: 26 }}>🛒</ThemedText>
                    </View>
                    
                    <View style={styles.subInfo}>
                      <View style={styles.subNameRow}>
                        <View style={[styles.vegDot, !sub.isVeg && styles.nonVegDot]}>
                          <View style={[styles.vegDotInner, !sub.isVeg && styles.nonVegDotInner]} />
                        </View>
                        <ThemedText style={styles.subName} numberOfLines={1}>
                          {sub.name}
                        </ThemedText>
                        {sub.bestMatch && (
                          <View style={styles.bestTag}>
                            <ThemedText style={styles.bestTagText}>BEST MATCH</ThemedText>
                          </View>
                        )}
                      </View>
                      
                      <ThemedText style={styles.subMeta}>
                        {sub.weightLabel} · {sub.brand} {sub.notes ? `· ${sub.notes}` : ''}
                      </ThemedText>
                    </View>
                    
                    <View style={styles.subPriceCol}>
                      <ThemedText style={styles.subPrice}>
                        ₹{sub.priceInPaise / 100}
                      </ThemedText>
                      {diff !== 0 && (
                        <ThemedText style={[
                          styles.subDiff,
                          diff < 0 ? styles.diffCheaper : styles.diffCostlier
                        ]}>
                          {diff < 0 ? `– ₹${diffRupees}` : `+ ₹${diffRupees}`}
                        </ThemedText>
                      )}
                    </View>
                  </Pressable>
                );
              })}

              <View style={styles.infoBox}>
                <ThemedText style={styles.infoText}>
                  <ThemedText style={styles.infoTextBold}>💡 How substitution works:</ThemedText> If your chosen item costs less, the difference is automatically refunded. If it costs more, you'll be asked to confirm before we add it.
                </ThemedText>
              </View>
            </ScrollView>
          </View>
        </View>
      </View>

      {/* Confirmation Modal */}
      {pendingSubstitute && (
        <Modal transparent animationType="fade" visible={!!pendingSubstitute} onRequestClose={handleCancelConfirm}>
          <View style={[styles.confirmOverlay, { backgroundColor: theme.colors.backdrop }]}>
            <View style={styles.confirmModal}>
              <View style={styles.confirmHeader}>
                <View style={styles.confirmIconWrap}>
                  <ThemedText variant="bodyStrong" style={{fontSize: 24, color: theme.colors.warning }}>$</ThemedText>
                </View>
              </View>
              <View style={styles.confirmBody}>
                <ThemedText variant="h2" style={styles.confirmTitle}>Confirm price difference</ThemedText>
                <ThemedText style={styles.confirmText}>
                  <ThemedText variant="bodyStrong" style={{color: theme.colors.text}}>{pendingSubstitute.name}</ThemedText> costs more than your original item. Confirm to add it to your cart.
                </ThemedText>
                
                <View style={styles.confirmDiffRow}>
                  <ThemedText style={styles.confirmDiffLabel}>Extra you'll pay</ThemedText>
                  <ThemedText style={styles.confirmDiffValue}>+ ₹{(pendingSubstitute.priceInPaise - targetPrice) / 100}</ThemedText>
                </View>

                <View style={styles.confirmActions}>
                  <Pressable onPress={handleCancelConfirm} style={styles.confirmCancelBtn}>
                    <ThemedText style={styles.confirmCancelText}>Cancel</ThemedText>
                  </Pressable>
                  <Pressable onPress={handleConfirm} style={styles.confirmAddBtn}>
                    <ThemedText style={styles.confirmAddText}>Yes, add it</ThemedText>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </Modal>
  );
}

function getStyles(theme: Theme) {
  return StyleSheet.create({
    overlay: {
    flex: 1,
    justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    shadowColor: theme.colors.text,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
    elevation: 10 },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: radii.xxs,
    alignSelf: 'center',
    marginTop: spacing.md },
  content: {
    padding: 14,
    paddingHorizontal: spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    gap: 10 },
  titleWrap: {
    flex: 1 },
  title: {
    color: theme.colors.text,
    marginBottom: spacing.xs },
  sub: {
    fontSize: 12,
    color: theme.colors.textMuted,
    lineHeight: 16 },
  subBold: {
    color: theme.colors.text,
    fontWeight: '700',
    fontSize: 13 },
  closeBtn: {
    width: 32,
    height: 32,
    backgroundColor: theme.colors.background,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center' },
  subItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: radii.card,
    marginBottom: spacing.sm,
    backgroundColor: theme.colors.surface },
  subImg: {
    width: 50,
    height: 50,
    borderRadius: radii.lg,
    backgroundColor: theme.colors.warningSurface,
    alignItems: 'center',
    justifyContent: 'center' },
  subInfo: {
    flex: 1 },
  subNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3 },
  vegDot: {
    width: 12, height: 12,
    borderRadius: 3,
    borderWidth: 1.3,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center' },
  nonVegDot: {
    borderColor: theme.colors.danger },
  vegDotInner: {
    width: 5, height: 5,
    borderRadius: 2.5,
    backgroundColor: theme.colors.primary },
  nonVegDotInner: {
    backgroundColor: theme.colors.danger },
  subName: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.text,
    flexShrink: 1 },
  bestTag: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3 },
  bestTagText: {
    color: theme.colors.textOnDark,
    fontSize: 9,
    fontWeight: '700' },
  subMeta: {
    fontSize: 11,
    color: theme.colors.textMuted },
  subPriceCol: {
    alignItems: 'flex-end' },
  subPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.text },
  subDiff: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2 },
  diffCheaper: {
    color: theme.colors.primary },
  diffCostlier: {
    color: theme.colors.warning },
  infoBox: {
    backgroundColor: theme.colors.background,
    padding: 10,
    borderRadius: radii.lg,
    marginTop: spacing.md },
  infoText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    lineHeight: 16 },
  infoTextBold: {
    color: theme.colors.text,
    fontWeight: '700',
    fontSize: 11 },
  confirmOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl },
  confirmModal: {
    backgroundColor: theme.colors.surface,
    borderRadius: radii.sheet,
    width: '100%',
    overflow: 'hidden' },
  confirmHeader: {
    backgroundColor: theme.colors.accentHover,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center' },
  confirmIconWrap: {
    width: 56,
    height: 56,
    backgroundColor: theme.colors.text,
    borderRadius: radii.cardLg,
    alignItems: 'center',
    justifyContent: 'center' },
  confirmBody: {
    padding: spacing.xxl,
    alignItems: 'center' },
  confirmTitle: {
    color: theme.colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center' },
  confirmText: {
    fontSize: 13,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: spacing.xl },
  confirmDiffRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.warningSurface,
    width: '100%',
    padding: spacing.lg,
    borderRadius: radii.card,
    marginBottom: spacing.xxl },
  confirmDiffLabel: {
    color: theme.colors.textMuted,
    fontSize: 13 },
  confirmDiffValue: {
    color: theme.colors.warning,
    fontWeight: '700',
    fontSize: 14 },
  confirmActions: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%' },
  confirmCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: theme.colors.background,
    borderRadius: radii.card,
    alignItems: 'center' },
  confirmCancelText: {
    color: theme.colors.text,
    fontWeight: '700',
    fontSize: 14 },
  confirmAddBtn: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: theme.colors.text,
    borderRadius: radii.card,
    alignItems: 'center' },
  confirmAddText: {
    color: theme.colors.textOnDark,
    fontWeight: '700',
    fontSize: 14 } });
}
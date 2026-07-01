import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Row, Stack } from '@/components/layout';
import { Icon, Info, Store } from '@/icons';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';

type ConflictModalProps = {
  visible: boolean;
  onClose: () => void;
  onKeepNew: () => void;
  onAddBoth: () => void;
  existingGroups: StoreGroup[];
  newStoreName: string;
  newStoreLogo: any;
  newItemName: string;
  newItemPrice: number;
};

export function ConflictModal({
  visible,
  onClose,
  onKeepNew,
  onAddBoth,
  existingGroups,
  newStoreName,
  newStoreLogo,
  newItemName,
  newItemPrice,
}: ConflictModalProps) {
  const theme = useTheme();

  const oldGroup = existingGroups[0];
  if (!oldGroup) return null;

  const oldItemsCount = oldGroup.items.reduce((sum, it) => sum + it.qty, 0);
  const oldSubtotal = oldGroup.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0);

  const fmt = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN')}`;

  const storeCount = existingGroups.length + 1;
  const ordinalWords = ['zero', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
  const ordinal = ordinalWords[storeCount] || `${storeCount}th`;

  const addActionText = existingGroups.length > 1 ? 'Add anyway' : 'Add both';
  const subText = existingGroups.length > 1 
    ? `Your cart will have items from ${storeCount} stores. Each will be delivered separately by their own delivery partner.`
    : `Your cart will have items from both stores. Each will be delivered separately by their own delivery partner.`;

  const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const deliveriesWord = numberWords[storeCount] || storeCount.toString();

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.iconWrap}>
            <Icon icon={Store} size={28} color={theme.palette.gold} strokeWidth={2.2} />
          </View>
          
          <ThemedText variant="h2" style={styles.title}>Adding from a {ordinal} store?</ThemedText>
          <ThemedText style={styles.subText}>{subText}</ThemedText>

          <Stack gap="xs" style={{ marginBottom: 8 }}>
            <ScrollView style={{ maxHeight: 180 }} showsVerticalScrollIndicator={true}>
              <Stack gap="xs">
                {existingGroups.map((group) => {
                  const itemsCount = group.items.reduce((sum, it) => sum + it.qty, 0);
                  const subtotal = group.items.reduce((sum, it) => sum + it.unitPriceInPaise * it.qty, 0);
                  return (
                    <Row key={group.storeId} align="center" gap="sm" style={[styles.storeRow, { backgroundColor: theme.colors.background }]}>
                      <View style={[styles.storeIcon, { backgroundColor: '#FFE9A8' }]}>
                        {group.logoImage ? (
                          <Image source={group.logoImage} style={styles.logoImg} />
                        ) : (
                          <ThemedText style={{ fontSize: 16 }}>{group.emoji}</ThemedText>
                        )}
                      </View>
                      <View style={styles.storeText}>
                        <ThemedText style={styles.storeName}>{group.name}</ThemedText>
                        <ThemedText variant="caption" color="textSecondary">
                          {itemsCount} item{itemsCount !== 1 ? 's' : ''} · {fmt(subtotal)} · {group.etaMinutes} min
                        </ThemedText>
                      </View>
                      <View style={styles.tagInCart}>
                        <ThemedText variant="label" style={styles.tagInCartText}>IN CART</ThemedText>
                      </View>
                    </Row>
                  );
                })}
              </Stack>
            </ScrollView>

            <Row align="center" gap="sm" style={[styles.storeRow, { backgroundColor: theme.colors.background }]}>
              <View style={[styles.storeIcon, { backgroundColor: '#F5E6D3' }]}>
                {newStoreLogo ? (
                  <Image source={newStoreLogo} style={styles.logoImg} />
                ) : (
                  <ThemedText style={{ fontSize: 16 }}>📦</ThemedText>
                )}
              </View>
              <View style={styles.storeText}>
                <ThemedText style={styles.storeName}>{newStoreName}</ThemedText>
                <ThemedText variant="caption" color="textSecondary">
                  + {newItemName} · {fmt(newItemPrice)}
                </ThemedText>
              </View>
              <View style={styles.tagAdding}>
                <ThemedText variant="label" style={styles.tagAddingText}>ADDING</ThemedText>
              </View>
            </Row>
          </Stack>

          <Row align="flex-start" gap="sm" style={styles.explainer}>
            <Icon icon={Info} size="sm" color={theme.palette.pine} style={{ marginTop: 2 }} />
            <ThemedText style={styles.explainerText}>
              <ThemedText style={{ fontWeight: '700', color: theme.palette.pine }}>One checkout, {deliveriesWord} deliveries</ThemedText> · Pay once · Track each store separately. Independent fulfilment per PRD 9.6.2.
            </ThemedText>
          </Row>

          <Row gap="sm" style={styles.actions}>
            <TouchableOpacity 
              style={[styles.btn, { backgroundColor: theme.colors.background }]} 
              activeOpacity={0.8}
              onPress={onKeepNew}
            >
              <ThemedText variant="bodyStrong" style={[styles.btnText, { color: theme.colors.text }]}>Keep just {newStoreName.split(' ')[0]}</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.btn, { backgroundColor: theme.colors.text }]} 
              activeOpacity={0.8}
              onPress={onAddBoth}
            >
              <ThemedText variant="bodyStrong" color="textOnDark" style={[styles.btnText, { color: theme.colors.background }]}>{addActionText}</ThemedText>
            </TouchableOpacity>
          </Row>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,29,47,0.55)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.30,
    shadowRadius: 50,
    elevation: 24,
  },
  iconWrap: {
    width: 52,
    height: 52,
    backgroundColor: '#FFF8E1',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    alignSelf: 'center',
  },
  title: {
    fontWeight: '500',
    marginBottom: 4,
    letterSpacing: -0.2,
    textAlign: 'center',
    fontFamily: 'Fraunces', // Ensure display font
  },
  subText: {
    fontSize: 11.5,
    color: '#5C8198',
    lineHeight: 17,
    marginBottom: 14,
    textAlign: 'center',
  },
  storeRow: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  storeIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  storeText: {
    flex: 1,
  },
  storeName: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  tagInCart: {
    backgroundColor: '#DEF3DF',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagInCartText: {
    color: '#306B30',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  tagAdding: {
    backgroundColor: '#FFC01F',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagAddingText: {
    color: '#001D2F',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  explainer: {
    backgroundColor: '#DEF3DF',
    borderWidth: 1,
    borderColor: '#92CAAF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginTop: 8,
  },
  explainerText: {
    flex: 1,
    fontSize: 10.5,
    color: '#306B30',
    lineHeight: 15,
  },
  actions: {
    marginTop: 14,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    fontSize: 12,
  },
});

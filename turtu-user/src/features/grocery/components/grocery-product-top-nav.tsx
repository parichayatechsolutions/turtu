import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Share2, Heart, ShoppingCart } from '@/icons';

interface GroceryProductTopNavProps {
  cartQuantity: number;
  isFav?: boolean;
  onFav?: () => void;
}

export function GroceryProductTopNav({ cartQuantity, isFav, onFav }: GroceryProductTopNavProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.topActions, { top: insets.top || 16, zIndex: 100 }]}>
      <Pressable onPress={() => router.back()} style={[styles.iconBtn, { backgroundColor: theme.colors.surface }]}>
        <Icon icon={ArrowLeft} size="md" color="text" />
      </Pressable>
      <Row gap="sm">
        <Pressable style={[styles.iconBtn, { backgroundColor: theme.colors.surface }]}>
          <Icon icon={Share2} size="sm" color="text" />
        </Pressable>
        <Pressable onPress={onFav} style={[styles.iconBtn, { backgroundColor: theme.colors.surface }]}>
          <Icon icon={Heart} size="sm" color={isFav ? "danger" : "text"} fill={isFav ? theme.colors.danger : "transparent"} />
        </Pressable>
        <Pressable style={[styles.iconBtn, { backgroundColor: theme.colors.surface }]} onPress={() => router.push('/(app)/grocery-cart' as any)}>
          <Icon icon={ShoppingCart} size="sm" color="text" />
          {cartQuantity > 0 && (
            <View style={[styles.cartBadge, { backgroundColor: theme.colors.text, borderColor: theme.colors.surface }]}>
              <ThemedText variant="labelStrong" style={{ color: theme.colors.surface, fontSize: 9 }}>{cartQuantity}</ThemedText>
            </View>
          )}
        </Pressable>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  topActions: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
});

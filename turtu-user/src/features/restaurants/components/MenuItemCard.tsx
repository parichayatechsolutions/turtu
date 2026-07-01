import { useState, useRef } from 'react';
import { palette } from '@/theme/colors';
import { View, StyleSheet, Pressable, Image, ScrollView, TextInput } from 'react-native';
import { useTheme, spacing, radii } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, Plus, Minus, Settings2, Heart, ChevronUp, ChevronDown, CheckCircle2 } from '@/icons';
import { Row, Stack } from '@/components/layout';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart, removeFromCart, setInstructions, updateCartItem } from '@/features/restaurants/store/CartSlice';
import { selectCartItemQty, selectCartInstructions, selectCartItems } from '@/features/restaurants/store/CartSelectors';
import { useToast } from '@/components/ui/toast';
import type { MenuItem } from '@/features/restaurants/types';
import { ItemCustomisationSheet } from '@/features/restaurants/components/item-customisation-sheet';
import { useListFavouritesQuery, useAddFavouriteMutation, useRemoveFavouriteMutation } from '@/features/account/Favourites/Services/FavouritesApi';

type Props = { item: MenuItem; restaurantId: string; restaurantName?: string; disabled?: boolean };

export function MenuItemCard({ item, restaurantId, restaurantName = 'Restaurant', disabled = false }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const toast = useToast();
  
  const qty = useAppSelector(selectCartItemQty(item.id));
  const instructions = useAppSelector(selectCartInstructions(item.id));
  const cartItems = useAppSelector(selectCartItems);
  
  const [showInstructions, setShowInstructions] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [sheetMode, setSheetMode] = useState<'add' | 'edit'>('add');
  
  const { data: favData } = useListFavouritesQuery();
  const [addFav] = useAddFavouriteMutation();
  const [removeFav] = useRemoveFavouriteMutation();
  const isFav = favData?.dishes?.some((d) => d.id === item.id) || false;

  const scrollViewRef = useRef<ScrollView>(null);
  const scrollY = useRef(0);

  const isDisabled = disabled || item.outOfStock;
  const inCart = qty > 0;
  
  const myCartItems = cartItems.filter(i => i.itemId === item.id);
  const lastCartItem = myCartItems.length > 0 ? myCartItems[myCartItems.length - 1] : undefined;

  function handleAdd() {
    if (isDisabled) return;
    if (item.customisable && (item.customisationGroups?.length ?? 0) > 0) {
      setSheetMode('add');
      setSheetVisible(true);
      return;
    }
    dispatch(addToCart({ itemId: item.id, restaurantId, restaurantName, name: item.name, price: item.price, isVeg: item.isVeg, imageUrl: item.imageUrl } as any));

    if (qty === 0) {
      toast.show(`${item.name} added to cart`, 'success');
    }
  }

  function handleDec() {
    dispatch(removeFromCart({ itemId: item.id }));
  }

  return (
    <>
    <View style={[styles.card, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
      <Row align="flex-start" gap="md">
        <Stack gap="xs" style={styles.flex1}>
          <Row align="center" gap="xs">
            <View style={[styles.vegBox, { borderColor: item.isVeg ? theme.colors.primary : theme.colors.danger }]}>
              {item.isVeg ? (
                <View style={[styles.vegDot, { backgroundColor: theme.colors.primary }]} />
              ) : (
                <View style={[styles.nonVegTriangle, { borderBottomColor: theme.colors.danger }]} />
              )}
            </View>
            {item.bestseller && (
              <View style={[styles.bestsellerTag, { backgroundColor: theme.colors.warning }]}>
                <Icon icon={Star} size={9} color="textOnDark" fill={theme.colors.textOnDark} />
                <ThemedText variant="captionStrong" style={[styles.bestsellerText, { color: theme.colors.textOnDark }]}>
                  BESTSELLER
                </ThemedText>
              </View>
            )}
          </Row>

          <ThemedText variant="bodyStrong" color="text">{item.name}</ThemedText>

          <Row align="center" gap="xs">
            <ThemedText variant="bodyStrong" color="text">₹{item.price}</ThemedText>
            {item.oldPrice && (
              <ThemedText variant="small" color="textSecondary" style={{ textDecorationLine: 'line-through' }}>
                ₹{item.oldPrice}
              </ThemedText>
            )}
          </Row>

          {item.rating !== undefined && (
            <Row align="center" gap="xs">
              <Icon icon={Star} size={11} color="warning" fill={theme.colors.warning} />
              <ThemedText variant="caption" style={{ color: theme.colors.warning }}>{item.rating}</ThemedText>
              <ThemedText variant="caption" color="textSecondary">({item.ratingCount})</ThemedText>
            </Row>
          )}

          <ThemedText variant="small" color="textSecondary" numberOfLines={2}>{item.desc}</ThemedText>

          {item.customisable && !isDisabled && (
            <Pressable
              onPress={() => {
                setSheetMode('edit');
                setSheetVisible(true);
              }}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <Row align="center" gap="xs">
                <Icon icon={Settings2} size="xs" color="steel" />
                <ThemedText variant="caption" color="textSecondary" style={{ textDecorationLine: 'underline' }}>
                  Customisable
                </ThemedText>
              </Row>
            </Pressable>
          )}

          {inCart && !isDisabled && !showInstructions && (
            <Pressable
              onPress={() => setShowInstructions(true)}
              style={[styles.instrToggle, {
                backgroundColor: theme.colors.successSurface,
                borderColor: theme.colors.successBorder,
              }]}
            >
              <ThemedText variant="caption" style={{ color: theme.colors.success }}>
                {instructions.length > 0 ? '✏ Edit cooking instructions' : '✏ Add cooking instructions (optional)'}
              </ThemedText>
            </Pressable>
          )}

          {inCart && showInstructions && (
            <View style={[styles.instrBox, {
              backgroundColor: theme.colors.successSurface,
              borderColor: theme.colors.successBorder,
            }]}>
              <View
                style={[styles.instrInputWrap, {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.successBorder,
                }]}
              >
                <ScrollView
                  ref={scrollViewRef}
                  style={{ flex: 1 }}
                  contentContainerStyle={{ flexGrow: 1 }}
                  showsVerticalScrollIndicator={false}
                  scrollEventThrottle={16}
                  onScroll={(e) => scrollY.current = e.nativeEvent.contentOffset.y}
                >
                  <TextInput
                    value={instructions}
                    onChangeText={(t) => dispatch(setInstructions({ itemId: item.id, text: t.slice(0, 100) }))}
                    placeholder="e.g. Less spicy, no onion..."
                    placeholderTextColor={theme.colors.textMuted}
                    multiline
                    maxLength={100}
                    scrollEnabled={false}
                    style={[styles.instrInput, {
                      color: theme.colors.text,
                      ...({ outlineStyle: 'none' } as any),
                    }]}
                  />
                </ScrollView>

                <View style={styles.customScrollTrack}>
                  <Pressable
                    onPress={() => scrollViewRef.current?.scrollTo({ y: Math.max(0, scrollY.current - 25), animated: true })}
                    style={styles.customScrollBtn}
                  >
                    <Icon icon={ChevronUp} size={14} color="steel" />
                  </Pressable>
                  <Pressable
                    onPress={() => scrollViewRef.current?.scrollTo({ y: scrollY.current + 25, animated: true })}
                    style={styles.customScrollBtn}
                  >
                    <Icon icon={ChevronDown} size={14} color="steel" />
                  </Pressable>
                </View>
              </View>
              <Row align="center" justify="space-between" style={{ marginTop: spacing.xs }}>
                <Pressable
                  hitSlop={8}
                  style={[styles.doneBtn, {
                    backgroundColor: instructions.length > 0 ? theme.colors.success : theme.colors.successSurface
                  }]}
                  onPress={() => {
                    setShowInstructions(false);
                    if (instructions.trim().length > 0) {
                      toast.show(`Instructions added to ${item.name} successfully`, 'success');
                    }
                  }}
                >
                  <Icon icon={CheckCircle2} size={14} color={instructions.length > 0 ? 'textOnDark' : 'success'} fill="transparent" />
                  <ThemedText variant="captionStrong" style={{ color: instructions.length > 0 ? theme.colors.surface : theme.colors.success }}>Done</ThemedText>
                </Pressable>
                <ThemedText variant="caption" color="textSecondary">
                  {instructions.length} / 100
                </ThemedText>
              </Row>
            </View>
          )}
        </Stack>

        <View style={styles.imageCol}>
          <View style={[styles.imageBox, { backgroundColor: theme.colors.warningSurface }]}>
            {item.imageUrl ? (
              <Image source={item.imageUrl} style={styles.itemImage} />
            ) : (
              <View style={[styles.itemImage, { backgroundColor: theme.colors.surfaceMuted }]} />
            )}

            <Pressable
              onPress={(e) => {
                e.stopPropagation();
                if (isFav) {
                  removeFav({ id: item.id, type: 'dishes' });
                  toast.show('Removed from favorites', 'success');
                } else {
                  addFav({
                    type: 'dishes',
                    item: {
                      id: item.id,
                      name: item.name,
                      merchantName: restaurantName,
                      priceInPaise: item.price * 100,
                      isVeg: item.isVeg,
                      emoji: item.isVeg ? '🥗' : '🍗',
                      savedAt: new Date().toISOString(),
                      imageUrl: item.imageUrl,
                    }
                  });
                  toast.show('Added to favorites', 'success');
                }
              }}
              style={[styles.favBadge, { backgroundColor: theme.colors.surface }]}
            >
              <Icon
                icon={Heart}
                size={14}
                color={isFav ? 'danger' : 'textSecondary'}
                fill={isFav ? theme.colors.danger : 'transparent'}
              />
            </Pressable>

            {item.outOfStock && (
              <View style={[styles.oosOverlay, { backgroundColor: theme.colors.surface, opacity: 0.88 }]}>
                <View style={[styles.oosTag, { backgroundColor: theme.colors.surface, borderColor: theme.colors.dangerBorder }]}>
                  <ThemedText variant="captionStrong" style={{ color: theme.colors.danger }}>OUT OF STOCK</ThemedText>
                </View>
              </View>
            )}
          </View>

          <View style={styles.btnWrap}>
            {isDisabled ? (
              <View style={[styles.addBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface, opacity: 0.4 }]}>
                <ThemedText variant="captionStrong" color="textSecondary">
                  {item.outOfStock ? 'OOS' : 'CLOSED'}
                </ThemedText>
              </View>
            ) : inCart ? (
              <View style={[styles.stepper, { borderColor: theme.colors.primary, backgroundColor: theme.colors.surface }]}>
                <Pressable onPress={handleDec} style={styles.stepBtn} hitSlop={8}>
                  <Icon icon={Minus} size="sm" color="primary" />
                </Pressable>
                <ThemedText variant="smallStrong" color="primary">{qty}</ThemedText>
                <Pressable onPress={handleAdd} style={styles.stepBtn} hitSlop={8}>
                  <Icon icon={Plus} size="sm" color="primary" />
                </Pressable>
              </View>
            ) : (
              <Pressable
                onPress={handleAdd}
                style={({ pressed }) => [styles.addBtn, {
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                  opacity: pressed ? 0.8 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                }]}
              >
                <ThemedText variant="smallStrong" color="primary">ADD</ThemedText>
              </Pressable>
            )}
          </View>
        </View>
      </Row>
    </View>

    {item.customisationGroups && (
      <ItemCustomisationSheet
        visible={sheetVisible}
        item={item}
        restaurantId={restaurantId}
        initialInstructions={sheetMode === 'edit' ? (lastCartItem?.instructions ?? '') : ''}
        initialCustomisation={sheetMode === 'edit' ? lastCartItem?.customisation : undefined}
        initialQty={sheetMode === 'edit' ? lastCartItem?.qty : 1}
        mode={sheetMode}
        onClose={() => setSheetVisible(false)}
        onAdd={(qty, customisation, instructions) => {
          const portionPrice =
            item.customisationGroups!.find((g) => g.id === 'portion')?.choices.find(
              (c) => c.id === customisation.choices['portion']?.[0]
            )?.price ?? item.price;
            
          if (sheetMode === 'edit' && lastCartItem) {
            dispatch(
              updateCartItem({
                itemId: item.id,
                oldCustomisation: lastCartItem.customisation,
                newItem: {
                  itemId: item.id,
                  restaurantId,
                  name: item.name,
                  price: portionPrice,
                  customisation,
                  instructions: instructions || undefined,
                  imageUrl: item.imageUrl,
                },
                qty,
              })
            );
            toast.show(`${item.name} updated`, 'success');
          } else {
            for (let i = 0; i < qty; i++) {
              dispatch(
                addToCart({
                  itemId: item.id,
                  restaurantId,
                  restaurantName,
                  name: item.name,
                  price: portionPrice,
                  isVeg: item.isVeg,
                  customisation,
                  instructions: instructions || undefined,
                  imageUrl: item.imageUrl,
                } as any)
              );
            }
            toast.show(`${item.name} added to cart`, 'success');
          }
        }}
      />
    )}
    </>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radii.cardLg, padding: spacing.md, marginBottom: spacing.sm },
  flex1: { flex: 1, minWidth: 0 },
  vegBox: {
    width: 16, height: 16, borderRadius: radii.xxs, borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center',
  },
  vegDot: { width: 7, height: 7, borderRadius: 4 },
  nonVegTriangle: {
    width: 0, height: 0, backgroundColor: 'transparent', borderStyle: 'solid',
    borderLeftWidth: 4, borderRightWidth: 4, borderBottomWidth: 8,
    borderLeftColor: 'transparent', borderRightColor: 'transparent',
  },
  bestsellerTag: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    paddingHorizontal: 5, paddingVertical: 2, borderRadius: radii.xs,
  },
  bestsellerText: { marginLeft: 2 },
  imageCol: { width: 110, alignItems: 'center' },
  imageBox: {
    width: 110, height: 110, borderRadius: radii.card,
    alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  },
  favBadge: {
    position: 'absolute', top: 6, right: 6, width: 26, height: 26,
    borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    shadowColor: palette.black, shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 3, elevation: 2,
  },
  itemImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  oosOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  oosTag: {
    paddingHorizontal: spacing.sm, paddingVertical: spacing.xs,
    borderRadius: radii.pill, borderWidth: 1,
  },
  btnWrap: { marginTop: -spacing.lg, alignItems: 'center' },
  addBtn: {
    borderWidth: 1.5, borderRadius: radii.lg, height: 36, width: 90,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: palette.midnight, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 8, elevation: 3,
  },
  stepper: {
    borderWidth: 1.5, borderRadius: radii.lg, height: 36, width: 90,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    shadowColor: palette.forest, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 8, elevation: 3,
  },
  stepBtn: { width: 30, height: '100%', alignItems: 'center', justifyContent: 'center' },
  instrToggle: {
    marginTop: spacing.xs, paddingHorizontal: spacing.sm, paddingVertical: 6,
    borderRadius: radii.pill, borderWidth: 1, alignSelf: 'flex-start',
  },
  instrBox: {
    marginTop: spacing.xs, padding: spacing.sm, borderRadius: radii.lg, borderWidth: 1,
  },
  instrInputWrap: {
    height: 60, borderRadius: radii.md, borderWidth: 1, padding: spacing.xs,
    flexDirection: 'row',
  },
  instrInput: {
    flex: 1, fontSize: 13, fontFamily: 'Inter_400Regular', textAlignVertical: 'top', padding: 0,
  },
  customScrollTrack: {
    width: 20, borderLeftWidth: 1, borderLeftColor: '#E2E8F0', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 2,
  },
  customScrollBtn: {
    width: 16, height: 16, alignItems: 'center', justifyContent: 'center',
  },
  doneBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radii.pill,
  },
});

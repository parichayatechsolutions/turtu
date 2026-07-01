import { StyleSheet, View, TouchableOpacity, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, pickAndDropSize } from '@/theme';
import { Icon, Ban, X, Check } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectRestrictedConfirmed } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { toggleRestrictedConfirmed } from '@/features/PickAndDrop/ItemTypeValue/store/ItemTypeValueSlice';
import { useState, useRef, useEffect } from 'react';
import { RestrictedItemsModal } from '@/features/PickAndDrop/ItemTypeValue/components/RestrictedItemsModal';

export function RestrictedItemsCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isConfirmed = useAppSelector(selectRestrictedConfirmed);
  const [modalVisible, setModalVisible] = useState(false);

  // Simple animation for the checkbox
  const anim = useRef(new Animated.Value(isConfirmed ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: isConfirmed ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [isConfirmed]);

  const bgInterpolate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.background, theme.colors.primary]
  });

  const borderInterpolate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.border, theme.colors.primary]
  });

  const confirmBg = isConfirmed ? theme.colors.successSurface : theme.colors.background;
  const confirmBorder = isConfirmed ? theme.colors.primary : theme.colors.border;

  return (
    <>
      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.header}>
          <View style={[styles.iconBox, { backgroundColor: theme.colors.dangerSurface }]}>
            <Icon icon={Ban} size={18} color="danger" />
          </View>
          <View style={styles.textWrap}>
            <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>Restricted items</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.danger }}>Do not send</ThemedText> these items. Bookings found violating these rules are auto-cancelled.
            </ThemedText>
          </View>
        </View>

        <View style={[styles.list, { borderColor: theme.colors.border, backgroundColor: theme.colors.background }]}>
          <View style={styles.listItem}>
            <View style={[styles.xBox, { backgroundColor: theme.colors.dangerSurface }]}>
              <Icon icon={X} size={9} color="danger" strokeWidth={3} />
            </View>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text, flex: 1 }}>Cash, gold, jewellery beyond declared value</ThemedText>
          </View>
          <View style={styles.listItem}>
            <View style={[styles.xBox, { backgroundColor: theme.colors.dangerSurface }]}>
              <Icon icon={X} size={9} color="danger" strokeWidth={3} />
            </View>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text, flex: 1 }}>Drugs, alcohol, illegal substances</ThemedText>
          </View>
          <View style={styles.listItem}>
            <View style={[styles.xBox, { backgroundColor: theme.colors.dangerSurface }]}>
              <Icon icon={X} size={9} color="danger" strokeWidth={3} />
            </View>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text, flex: 1 }}>Weapons, ammunition, explosives</ThemedText>
          </View>
          <View style={styles.listItem}>
            <View style={[styles.xBox, { backgroundColor: theme.colors.dangerSurface }]}>
              <Icon icon={X} size={9} color="danger" strokeWidth={3} />
            </View>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text, flex: 1 }}>Live animals or hazardous chemicals</ThemedText>
          </View>
          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.viewFullBtn}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary, textDecorationLine: 'underline' }}>
              View full list →
            </ThemedText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          activeOpacity={0.8}
          onPress={() => dispatch(toggleRestrictedConfirmed())}
          style={[styles.confirmBox, { backgroundColor: confirmBg, borderColor: confirmBorder }]}
        >
          <Animated.View style={[styles.checkbox, { backgroundColor: bgInterpolate, borderColor: borderInterpolate }]}>
            <Icon icon={Check} size={13} color="background" strokeWidth={3} />
          </Animated.View>
          <ThemedText variant="small" style={{ color: isConfirmed ? theme.colors.primary : theme.colors.text, flex: 1 }}>
            I confirm my parcel does <ThemedText variant="smallStrong">not contain restricted items</ThemedText> as listed above. Bookings found violating these rules are auto-cancelled with no refund.
          </ThemedText>
        </TouchableOpacity>
      </View>

      <RestrictedItemsModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  iconBox: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.iconXl,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  list: {
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.md,
    paddingVertical: pickAndDropSize.cardPaddingSmall,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: pickAndDropSize.gapXs,
  },
  xBox: {
    width: 16,
    height: 16,
    borderRadius: radii.xs,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: pickAndDropSize.borderWidthThin,
  },
  viewFullBtn: {
    paddingVertical: pickAndDropSize.gapXs,
    marginTop: pickAndDropSize.gapXs,
    alignSelf: 'flex-start',
  },
  confirmBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.md,
  },
  checkbox: {
    width: pickAndDropSize.emojiLg,
    height: pickAndDropSize.emojiLg,
    borderWidth: pickAndDropSize.borderWidthBadge,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: pickAndDropSize.borderWidthThin,
  },
});

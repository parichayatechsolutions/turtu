import { StyleSheet, View, TouchableOpacity, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize } from '@/theme';
import { Icon, Check } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsFragile } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { toggleFragile } from '@/features/PickAndDrop/ParcelDetails/store/ParcelDetailsSlice';
import { useEffect, useRef } from 'react';
import { useToast } from '@/components/ui/toast';

export function FragileToggleCard() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isFragile = useAppSelector(selectIsFragile);
  const toast = useToast();

  const toggleAnim = useRef(new Animated.Value(isFragile ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(toggleAnim, {
      toValue: isFragile ? 1 : 0,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [isFragile]);

  const toggleBg = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.border, theme.colors.text]
  });

  const thumbTransform = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [3, 21] // width 44, thumb 20, padding 3 => 44-20-3 = 21
  });

  return (
    <View style={[
      styles.card,
      shadows.card,
      isFragile ? { backgroundColor: theme.colors.warningSurface, borderColor: theme.colors.warning } : { backgroundColor: theme.colors.surface, borderColor: 'transparent' }
    ]}>
      <View style={styles.row}>
        <View style={[styles.iconBox, isFragile ? { backgroundColor: theme.colors.infoSurface } : { backgroundColor: theme.colors.surface }]}>
          <ThemedText style={{ fontSize: pickAndDropSize.emojiLg }}>🪟</ThemedText>
        </View>

        <View style={styles.textWrap}>
          <View style={styles.titleRow}>
            <ThemedText variant="bodyStrong" style={{ color: theme.colors.text }}>Mark as fragile</ThemedText>
            <View style={[styles.chargeBadge, isFragile ? { backgroundColor: theme.colors.text } : { backgroundColor: theme.colors.text }]}>
              <ThemedText variant="captionStrong" style={{ color: theme.colors.warning }}>+₹20</ThemedText>
            </View>
          </View>

          <ThemedText variant="caption" style={{ color: isFragile ? theme.colors.text : theme.colors.textSecondary, opacity: isFragile ? 0.85 : 1 }}>
            Partner gets a fragile flag · Padded handling · Vertical-only loading
          </ThemedText>

          {isFragile && (
            <View style={[styles.callout, { backgroundColor: theme.colors.surface }]}>
              <Icon icon={Check} size={13} color="text" strokeWidth={2.4} style={{ marginTop: pickAndDropSize.gapXxs }} />
              <ThemedText variant="caption" style={{ color: theme.colors.text, flex: 1, lineHeight: 15.4 }}>
                <ThemedText variant="captionStrong">Fragile handling enabled. </ThemedText>
                Your partner will be alerted to handle this parcel with extra care.
              </ThemedText>
            </View>
          )}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            dispatch(toggleFragile());
            if (!isFragile) {
              toast.show('Fragile handling enabled · +₹20', 'success');
            }
          }}
          style={styles.toggleTouch}
        >
          <Animated.View style={[styles.toggleTrack, { backgroundColor: toggleBg }]}>
            <Animated.View style={[styles.toggleThumb, shadows.cardMd, { backgroundColor: theme.colors.surface, transform: [{ translateX: thumbTransform }] }]} />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderRadius: radii.cardLg,
    marginBottom: spacing.md,
    borderWidth: pickAndDropSize.borderWidthThin,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  iconBox: {
    width: pickAndDropSize.icon44,
    height: pickAndDropSize.icon44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
    flexWrap: 'wrap',
  },
  chargeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
  },
  callout: {
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  toggleTouch: {
    marginTop: spacing.sm,
  },
  toggleTrack: {
    width: pickAndDropSize.toggleWidth,
    height: pickAndDropSize.toggleHeight,
    borderRadius: radii.pill,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: pickAndDropSize.iconXs,
    height: pickAndDropSize.iconXs,
    borderRadius: radii.lg,
    position: 'absolute',
    left: spacing.none,
  },
});

import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize, palette } from '@/theme';
import { Icon, Check } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useToast } from '@/components/ui/toast';
import { selectParcelSize } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { setSize } from '@/features/PickAndDrop/ParcelDetails/store/ParcelDetailsSlice';
import type { ParcelSize } from '@/features/PickAndDrop/types';
import { SmallIllustration, MediumIllustration, LargeIllustration, XLIllustration } from '@/features/PickAndDrop/ParcelDetails/components/SizeIllustrations';

const SIZES: Record<ParcelSize, { name: string; weight: string; base: number; examples: string; Illustration: any }> = {
  small: { name: 'Small', weight: 'Up to 5 kg', base: 40, examples: 'Documents · Phones · Books', Illustration: SmallIllustration },
  medium: { name: 'Medium', weight: 'Up to 10 kg', base: 60, examples: 'Clothes · Small electronics · Cake box', Illustration: MediumIllustration },
  large: { name: 'Large', weight: 'Up to 20 kg', base: 100, examples: 'Multiple bags · Large electronics', Illustration: LargeIllustration },
  xl: { name: 'Extra Large', weight: 'Up to 50 kg', base: 180, examples: 'Furniture · Heavy items', Illustration: XLIllustration },
};
export function SizeGrid() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const selectedSize = useAppSelector(selectParcelSize);
  const toast = useToast();

  const handleSelect = (sizeKey: ParcelSize) => {
    dispatch(setSize(sizeKey));
    toast.show(`${SIZES[sizeKey].name} (${SIZES[sizeKey].weight}) selected`, 'success');
  };

  return (
    <View style={styles.grid}>
      {(Object.keys(SIZES) as ParcelSize[]).map((sizeKey) => {
        const item = SIZES[sizeKey];
        const isSelected = selectedSize === sizeKey;
        const { Illustration } = item;

        return (
          <TouchableOpacity
            key={sizeKey}
            activeOpacity={0.8}
            onPress={() => handleSelect(sizeKey)}
            style={[
              styles.tile,
              { borderColor: isSelected ? theme.colors.text : theme.colors.border },
              isSelected && { backgroundColor: theme.colors.successSurface },
              isSelected && shadows.cardMd,
            ]}
          >
            {isSelected && (
              <View style={[styles.checkBadge, { backgroundColor: theme.colors.primary }]}>
                <Icon icon={Check} size={11} color="white" strokeWidth={3} />
              </View>
            )}

            <View style={styles.illusBox}>
              <Illustration color={isSelected ? theme.colors.text : theme.colors.textSecondary} />
            </View>

            <ThemedText variant="bodyStrong" style={styles.name}>{item.name}</ThemedText>

            <ThemedText variant="labelStrong" style={[styles.weight, { color: isSelected ? theme.colors.success : theme.colors.textSecondary }]}>
              {item.weight}
            </ThemedText>

            <ThemedText variant="small" color="textSecondary" style={styles.examples}>
              {item.examples}
            </ThemedText>

            <View style={[styles.priceBox, { backgroundColor: isSelected ? theme.colors.text : theme.colors.surface }]}>
              <ThemedText variant="captionStrong" style={{ color: isSelected ? theme.colors.surface : theme.colors.text }}>
                From ₹{item.base}
              </ThemedText>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: pickAndDropSize.gapMd,
    paddingVertical: spacing.md,
  },
  tile: {
    width: '48%',
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.card,
    paddingTop: spacing.md,
    paddingHorizontal: pickAndDropSize.cardPaddingSmall,
    paddingBottom: pickAndDropSize.cardPadding,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  checkBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: pickAndDropSize.iconXs,
    height: pickAndDropSize.iconXs,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: palette.forest,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  illusBox: {
    height: pickAndDropSize.illusHeight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    textAlign: 'center',
  },
  weight: {
    marginBottom: pickAndDropSize.gapSm,
  },
  examples: {
    textAlign: 'center',
    minHeight: pickAndDropSize.iconSm,
  },
  priceBox: {
    marginTop: pickAndDropSize.gapSm,
    borderRadius: radii.sm,
    paddingVertical: 3,
    paddingHorizontal: 7,
  },
});

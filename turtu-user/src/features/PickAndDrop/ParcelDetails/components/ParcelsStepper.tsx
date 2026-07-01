import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize } from '@/theme';
import { Icon, Package, Info } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectParcelsCount } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import { incrementParcels, decrementParcels } from '@/features/PickAndDrop/ParcelDetails/store/ParcelDetailsSlice';
import { useToast } from '@/components/ui/toast';

export function ParcelsStepper() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const parcelsCount = useAppSelector(selectParcelsCount);
  const toast = useToast();

  const handleInc = () => {
    if (parcelsCount < 5) {
      dispatch(incrementParcels());
    } else {
      toast.show('Maximum 5 parcels per booking', 'error');
    }
  };

  const handleDec = () => {
    dispatch(decrementParcels());
  };

  return (
    <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <ThemedText variant="h3" style={{ color: theme.colors.text }}>
          How <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>many</ThemedText> parcels?
        </ThemedText>
        <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: 4 }}>
          All parcels are picked up together. Max 5 per booking.
        </ThemedText>
      </View>

      <View style={[styles.stepperRow, { backgroundColor: theme.colors.background }]}>
        <View style={[styles.iconBox, { backgroundColor: theme.colors.surface }]}>
          <Icon icon={Package} size={18} color="textSecondary" strokeWidth={2.2} />
        </View>

        <View style={styles.textWrap}>
          <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>Number of parcels</ThemedText>
          <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {parcelsCount === 1 ? '1 parcel' : `${parcelsCount} parcels`}
            </ThemedText>
            {' · same size and contents'}
          </ThemedText>
        </View>

        <View style={[styles.stepperCtrl, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
          <TouchableOpacity
            style={[styles.stepBtn, parcelsCount === 1 && { opacity: 0.5 }]}
            onPress={handleDec}
            activeOpacity={0.7}
            disabled={parcelsCount === 1}
          >
            <ThemedText style={styles.stepTxt}>−</ThemedText>
          </TouchableOpacity>

          <ThemedText variant="bodyStrong" style={styles.qtyVal}>{parcelsCount}</ThemedText>

          <TouchableOpacity
            style={[styles.stepBtn, parcelsCount === 5 && { opacity: 0.5 }]}
            onPress={handleInc}
            activeOpacity={0.7}
            disabled={parcelsCount === 5}
          >
            <ThemedText style={styles.stepTxt}>+</ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      {parcelsCount > 1 && (
        <View style={[styles.multiCallout, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.success }]}>
          <Icon icon={Info} size={14} color="primary" strokeWidth={2.4} style={{ marginTop: 2 }} />
          <ThemedText variant="caption" style={{ color: theme.colors.success, flex: 1, lineHeight: 15.4 }}>
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>{parcelsCount} parcels </ThemedText>
            in one booking · all should be the same size and going to the same drops. Different drops? Restart with multi-stop.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: pickAndDropSize.gapMd,
    padding: pickAndDropSize.cardPadding,
    borderRadius: radii.card,
  },
  iconBox: {
    width: pickAndDropSize.iconXl,
    height: pickAndDropSize.iconXl,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
  },
  stepperCtrl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.lg,
    height: pickAndDropSize.iconXl,
    overflow: 'hidden',
  },
  stepBtn: {
    width: pickAndDropSize.iconXl,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTxt: {
    fontSize: 18,
    fontFamily: 'DMSans_700Bold',
    lineHeight: 20,
  },
  qtyVal: {
    minWidth: pickAndDropSize.iconXxl,
    textAlign: 'center',
  },
  multiCallout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.card,
    borderWidth: pickAndDropSize.borderWidthThin,
    marginTop: spacing.sm,
  },
});

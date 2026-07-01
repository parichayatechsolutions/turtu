import { StyleSheet, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { pickAndDropSize, radii, spacing, shadows } from '@/theme';
import { Screen } from '@/components/layout';
import { Icon, ArrowLeft, ArrowRight } from '@/icons';
import { useRouter } from 'expo-router';
import { useAppSelector } from '@/store/hooks';
import { selectSelectedTier, selectRestrictedConfirmed } from '@/features/PickAndDrop/ItemTypeValue/store/selectors';
import { selectParcelsCount, selectParcelSize, selectIsFragile } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import type { ParcelSize } from '@/features/PickAndDrop/types';
import { ItemCategoryGrid } from '@/features/PickAndDrop/ItemTypeValue/components/ItemCategoryGrid';
import { RestrictedItemsCard } from '@/features/PickAndDrop/ItemTypeValue/components/RestrictedItemsCard';
import { DeclaredValueTiers } from '@/features/PickAndDrop/ItemTypeValue/components/DeclaredValueTiers';

export function ItemTypeValueScreen({ navigation }: any) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const selectedTier = useAppSelector(selectSelectedTier);
  const isConfirmed = useAppSelector(selectRestrictedConfirmed);
  const size = useAppSelector(selectParcelSize);
  const isFragile = useAppSelector(selectIsFragile);
  const parcelsCount = useAppSelector(selectParcelsCount);

  // Progress Bar Animation
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, []);

  const SIZES_BASE: Record<ParcelSize, number> = {
    small: 40,
    medium: 60,
    large: 100,
    xl: 180,
  };

  const basePrice = SIZES_BASE[size];
  let PARCEL_EXTRAS = 0;

  if (isFragile) {
    PARCEL_EXTRAS += 20;
  }
  if (parcelsCount > 1) {
    PARCEL_EXTRAS += (parcelsCount - 1) * Math.round(basePrice * 0.5);
  }

  const tierFees: Record<string, number> = {
    free: 0,
    '2k': 15,
    '5k': 30,
    '10k': 60,
    high: 100,
  };

  const tierFee = selectedTier ? tierFees[selectedTier] : 0;
  const total = basePrice + PARCEL_EXTRAS + tierFee;

  const valid = selectedTier !== null && isConfirmed;
  
  let continueLabel = 'Pick a value tier';
  if (selectedTier && !isConfirmed) {
    continueLabel = 'Confirm restricted items';
  } else if (valid) {
    continueLabel = 'Continue to Quote';
  }

  const handleBack = () => {
    router.back();
  };

  const handleContinue = () => {
    if (!valid) return;
    router.push('/pick-and-drop/price-quote');
  };

  return (
    <Screen padding="none" edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.topNav, { paddingTop: spacing.md, backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <View style={styles.topNavRow}>
          <TouchableOpacity 
            style={[styles.backBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]} 
            onPress={handleBack}
          >
            <Icon icon={ArrowLeft} size={20} color="text" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.topNavText}>
            <ThemedText variant="h2" style={{ color: theme.colors.text }}>Send a Parcel</ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXxs }}>
              Step <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>3</ThemedText> of 4 · Item Type & Value
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border, overflow: 'hidden' }]}>
            <Animated.View style={{
              backgroundColor: theme.colors.secondary,
              height: '100%',
              width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
            }} />
          </View>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
        <ItemCategoryGrid />
        <RestrictedItemsCard />
        <DeclaredValueTiers />
      </ScrollView>

      <View style={[styles.actionBar, shadows.sheet, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom + spacing.sm, spacing.xl) }]}>
        <View style={styles.actionInfo}>
          <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Parcel total
          </ThemedText>
          <ThemedText variant="h2" style={{ color: theme.colors.text }}>₹{total}</ThemedText>
          {(PARCEL_EXTRAS > 0 || tierFee > 0) && (
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>
              +₹{PARCEL_EXTRAS + tierFee} {tierFee > 0 ? 'cover & extras' : 'extras'}
            </ThemedText>
          )}
        </View>

        <TouchableOpacity 
          style={[
            styles.continueBtn, 
            { backgroundColor: valid ? theme.colors.text : theme.colors.border },
            valid && shadows.lg
          ]}
          disabled={!valid}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <ThemedText 
            variant="bodyStrong" 
            style={{ color: valid ? theme.colors.surface : theme.colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6, flexShrink: 1, textAlign: 'right' }}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {continueLabel}
          </ThemedText>
          <Icon icon={ArrowRight} size={16} color={valid ? "surface" : "textSecondary"} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topNav: {
    paddingHorizontal: spacing.md,
    borderBottomWidth: pickAndDropSize.borderWidthThin,
    zIndex: 5,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  backBtn: {
    width: pickAndDropSize.iconXxl,
    height: pickAndDropSize.iconXxl,
    borderRadius: radii.card,
    borderWidth: pickAndDropSize.borderWidthThin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavText: {
    flex: 1,
  },
  stepProgress: {
    flexDirection: 'row',
    height: pickAndDropSize.dividerHeight,
    marginHorizontal: -spacing.md,
  },
  stepBar: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: spacing.md,
    paddingBottom: pickAndDropSize.safeBottomPadding,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: pickAndDropSize.borderWidthThin,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionInfo: {
    flexShrink: 0,
    maxWidth: '45%',
  },

  continueBtn: {
    flex: 1,
    height: spacing['13'],
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});

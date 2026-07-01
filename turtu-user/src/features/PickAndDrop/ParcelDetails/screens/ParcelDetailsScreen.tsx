import { StyleSheet, View, ScrollView, TouchableOpacity, Animated } from 'react-native';

import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { radii, spacing, shadows, pickAndDropSize } from '@/theme';
import { Screen } from '@/components/layout';
import { Icon, ArrowLeft, ArrowRight } from '@/icons';

import { useAppSelector } from '@/store/hooks';
import { selectParcelSize, selectIsFragile, selectParcelsCount } from '@/features/PickAndDrop/ParcelDetails/store/selectors';
import type { ParcelSize } from '@/features/PickAndDrop/types';

import { RouteChip } from '@/features/PickAndDrop/ParcelDetails/components/RouteChip';
import { SizeGrid } from '@/features/PickAndDrop/ParcelDetails/components/SizeGrid';
import { UpgradeHint } from '@/features/PickAndDrop/ParcelDetails/components/UpgradeHint';
import { FragileToggleCard } from '@/features/PickAndDrop/ParcelDetails/components/FragileToggleCard';
import { DescriptionInput } from '@/features/PickAndDrop/ParcelDetails/components/DescriptionInput';
import { ParcelsStepper } from '@/features/PickAndDrop/ParcelDetails/components/ParcelsStepper';

const SIZES_BASE: Record<ParcelSize, number> = {
  small: 40,
  medium: 60,
  large: 100,
  xl: 180,
};

export function ParcelDetailsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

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

  // Price Calculation
  const basePrice = SIZES_BASE[size];
  let extras = 0;
  const extrasText: string[] = [];

  if (isFragile) {
    extras += 20;
    extrasText.push('fragile');
  }
  if (parcelsCount > 1) {
    extras += (parcelsCount - 1) * Math.round(basePrice * 0.5);
    extrasText.push(`${parcelsCount}× parcels`);
  }

  const totalPrice = basePrice + extras;

  const handleContinue = () => {
    router.push('/pick-and-drop/item-type-value');
  };

  return (
    <Screen padding="none" edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.topNav, { paddingTop: spacing.md, backgroundColor: theme.colors.background, borderBottomColor: theme.colors.border }]}>
        <View style={styles.topNavRow}>
          <TouchableOpacity
            style={[styles.backBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceMuted }]}
            onPress={() => router.back()}
          >
            <Icon icon={ArrowLeft} size={20} color="text" strokeWidth={2.5} />
          </TouchableOpacity>

          <View style={styles.topNavText}>
            <ThemedText variant="h2">Send a Parcel</ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2, letterSpacing: 0.4 }}>
              Step <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>2</ThemedText> of 4 · Parcel Details
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.primary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border, overflow: 'hidden' }]}>
            <Animated.View style={{
              backgroundColor: theme.colors.secondary,
              height: '100%',
              width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
            }} />
          </View>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
        </View>
      </View>

      {/* Body */}
      <ScrollView style={styles.scrollBody} contentContainerStyle={styles.scrollContent}>
        <RouteChip />

        <View style={[styles.card, shadows.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.header}>
            <ThemedText variant="h3" style={{ color: theme.colors.text }}>
              What <ThemedText variant="displayItalicSmall" style={{ color: theme.colors.primary }}>size</ThemedText> is your parcel?
            </ThemedText>
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXs }}>
              Pick the closest match. Pricing scales with size and distance.
            </ThemedText>
          </View>

          <SizeGrid />
          <UpgradeHint />
        </View>

        <FragileToggleCard />
        <DescriptionInput />
        <ParcelsStepper />
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View style={[styles.actionBar, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, paddingBottom: Math.max(insets.bottom + spacing.sm, spacing.xl) }]}>
        <View style={styles.actionInfo}>
          <ThemedText variant="labelStrong" style={{ color: theme.colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Estimate from
          </ThemedText>
          <ThemedText variant="h2" style={{ color: theme.colors.text }}>₹{totalPrice}</ThemedText>
          {extras > 0 && (
            <ThemedText variant="captionStrong" style={{ color: theme.colors.primary }}>
              +₹{extras} {extrasText.join(' · ')}
            </ThemedText>
          )}
        </View>

        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: theme.colors.text }]}
          activeOpacity={0.8}
          onPress={handleContinue}
        >
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.background, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Continue
          </ThemedText>
          <Icon icon={ArrowRight} size={16} color="background" strokeWidth={2.5} />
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
    borderBottomWidth: 1,
    zIndex: 5,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  backBtn: {
    width: pickAndDropSize.iconXxl,
    height: pickAndDropSize.iconXxl,
    borderWidth: 1,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavText: {
    flex: 1,
  },
  stepProgress: {
    flexDirection: 'row',
    height: spacing.xs,
    marginHorizontal: -spacing.md,
  },
  stepBar: {
    flex: 1,
  },
  scrollBody: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: pickAndDropSize.safeBottomPadding,
  },
  card: {
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing.md,
  },
  header: {
    marginBottom: 0,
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
    ...shadows.sheet,
  },
  actionInfo: {
    flexShrink: 0,
  },
  primaryBtn: {
    flex: 1,
    height: spacing['13'],
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.lg,
  },
});

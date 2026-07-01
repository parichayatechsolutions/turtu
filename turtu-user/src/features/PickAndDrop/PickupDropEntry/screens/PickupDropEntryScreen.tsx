import { useState, useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, ArrowRight } from '@/icons';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { radii, spacing, pickAndDropSize, shadows } from '@/theme';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectPickup,
  selectDrops,
  selectSameAddrErrorIndex
} from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import {
  swapPickupAndFirstDrop,
  swapWithDrop,
  addDrop,
  removeDrop
} from '@/features/PickAndDrop/PickupDropEntry/store/PickupDropEntrySlice';

import { CityNoticeStrip } from '@/features/PickAndDrop/PickupDropEntry/components/CityNoticeStrip';
import { PickupCard } from '@/features/PickAndDrop/PickupDropEntry/components/PickupCard';
import { DropListCard } from '@/features/PickAndDrop/PickupDropEntry/components/DropListCard';
import { MultiStopStrip } from '@/features/PickAndDrop/PickupDropEntry/components/MultiStopStrip';
import { ContactsSheet } from '@/features/PickAndDrop/PickupDropEntry/components/ContactsSheet';
import { OutsideCityModal } from '@/features/PickAndDrop/PickupDropEntry/components/OutsideCityModal';
import { SwapSheet } from '@/features/PickAndDrop/PickupDropEntry/components/SwapSheet';

import type { ContactAddress } from '@/features/PickAndDrop/types';

export function PickupDropEntryScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const toast = useToast();

  const pickup = useAppSelector(selectPickup);
  const drops = useAppSelector(selectDrops);
  const sameAddrErrorIndex = useAppSelector(selectSameAddrErrorIndex);

  const [sheetVisible, setSheetVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [swapSheetVisible, setSwapSheetVisible] = useState(false);

  const handleSwap = () => {
    if (drops.length === 0) {
      toast.show('Add a drop address to swap', 'info');
      return;
    }
    if (drops.length === 1) {
      dispatch(swapPickupAndFirstDrop());
      toast.show('Addresses swapped', 'success');
      return;
    }
    setSwapSheetVisible(true);
  };

  const handleSelectSwapDrop = (index: number) => {
    dispatch(swapWithDrop(index));
    setSwapSheetVisible(false);
    toast.show('Addresses swapped', 'success');
  };

  const handleEditPickup = () => toast.show('Navigating to map picker...', 'info');
  const handleEditDrop = (idx: number) => toast.show(`Editing drop ${idx + 1}...`, 'info');
  const handleRemoveDrop = (idx: number) => {
    dispatch(removeDrop(idx));
    toast.show('Drop location removed', 'success');
  };

  const handleAddStop = () => setSheetVisible(true);

  const handleSelectContact = (contact: ContactAddress) => {
    // Check outside city for the mock
    if (contact.placeRaw.toLowerCase().includes('mysore')) {
      setSheetVisible(false);
      setTimeout(() => setModalVisible(true), 300);
      return;
    }

    // Check duplicate among drops only
    if (drops.some(d => d.placeRaw === contact.placeRaw)) {
      setSheetVisible(false);
      setTimeout(() => toast.show('This drop location is already added', 'error'), 300);
      return;
    }

    dispatch(addDrop(contact));
    setSheetVisible(false);
    toast.show('Drop location added', 'success');
  };

  const arrowAnim = useRef(new Animated.Value(0)).current;

  const handleContinue = () => {
    Animated.timing(arrowAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      router.push('/(app)/pick-and-drop/parcel-details');
      arrowAnim.setValue(0); // Reset for when we come back
    });
  };

  const canContinue = drops.length > 0 && sameAddrErrorIndex === -1;
  const continueText = drops.length === 0
    ? 'Add a drop to continue'
    : sameAddrErrorIndex !== -1
      ? 'Fix drop address'
      : 'Continue to Parcel Details';

  return (
    <Screen padding="none" edges={['top']} style={[styles.root, { backgroundColor: theme.colors.background }]}>
      {/* Top Nav */}
      <View style={[styles.topNav, { paddingTop: spacing.md, borderBottomColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
        <View style={styles.topNavRow}>
          <TouchableOpacity style={[styles.backBtn, { borderColor: theme.colors.border }]} onPress={() => router.back()}>
            <Icon icon={ChevronLeft} size="sm" color="text" />
          </TouchableOpacity>
          <View style={styles.topNavText}>
            <ThemedText variant="h2">Send a Parcel</ThemedText>
            <ThemedText variant="small" color="textSecondary">
              Step <ThemedText variant="small" style={{ fontWeight: '700', color: theme.colors.text }}>1</ThemedText> of 4 · Pickup & Drop
            </ThemedText>
          </View>
        </View>
        <View style={styles.stepProgress}>
          <View style={[styles.stepBar, { backgroundColor: theme.colors.secondary }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
          <View style={[styles.stepBar, { backgroundColor: theme.colors.border }]} />
        </View>
      </View>

      <ScrollView
        style={[styles.scrollBody, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <CityNoticeStrip />

        <PickupCard
          pickup={pickup}
          onSwap={handleSwap}
          onEdit={handleEditPickup}
        />

        <DropListCard
          drops={drops}
          sameAddrErrorIndex={sameAddrErrorIndex}
          onAddStop={handleAddStop}
          onEmptyPress={handleAddStop}
          onEdit={handleEditDrop}
          onRemove={handleRemoveDrop}
        />

        <MultiStopStrip dropCount={drops.length} />
      </ScrollView>

      {/* Sticky Bottom */}
      <View style={[styles.actionBar, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.surface, paddingBottom: Math.max(insets.bottom + spacing.sm, spacing.xl) }]}>
        <TouchableOpacity
          style={[
            styles.continueBtn,
            { backgroundColor: canContinue ? theme.colors.text : theme.colors.border },
            !canContinue && styles.continueBtnDisabled
          ]}
          disabled={!canContinue}
          onPress={handleContinue}
        >
          <ThemedText variant="bodyStrong" style={{ color: canContinue ? theme.colors.surface : theme.colors.textSecondary }}>
            {continueText}
          </ThemedText>
          {canContinue && (
            <Animated.View style={{ transform: [{ translateX: arrowAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 8] }) }] }}>
              <Icon icon={ArrowRight} size="sm" color="surface" />
            </Animated.View>
          )}
        </TouchableOpacity>
      </View>

      <ContactsSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        onSelectContact={handleSelectContact}
      />

      <OutsideCityModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onNotify={() => {
          setModalVisible(false);
          toast.show('We will notify you when intercity launches.', 'success');
        }}
      />

      <SwapSheet
        visible={swapSheetVisible}
        drops={drops}
        onClose={() => setSwapSheetVisible(false)}
        onSelectDrop={handleSelectSwapDrop}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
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
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  backBtn: {
    width: pickAndDropSize.iconXxl,
    height: pickAndDropSize.iconXxl,
    borderWidth: pickAndDropSize.borderWidthThin,
    borderRadius: radii.sm,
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
  scrollBody: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: pickAndDropSize.safeBottomPadding,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    borderTopWidth: pickAndDropSize.borderWidthThin,
    ...shadows.sheet,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: spacing['13'],
    borderRadius: radii.md,
  },
  continueBtnDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
});

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Share2, HelpCircle } from 'lucide-react-native';
import { palette } from '@/theme/colors';
import { spacing, radii, shadows, pickAndDropSize, hairline } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { useToast } from '@/components/ui/toast';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { Screen } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft } from '@/icons';
import { useTheme } from '@/theme';

import { selectPickup, selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';
import { selectTrackingStatus, selectCurrentDropIndex } from '@/features/PickAndDrop/ParcelTracking/store/selectors';
import { simulateTrackingFlow, clearTrackingSimulation } from '@/features/PickAndDrop/ParcelTracking/store/ParcelTrackingSlice';

import { HeroEta } from '@/features/PickAndDrop/ParcelTracking/components/HeroEta';
import { MapCard } from '@/features/PickAndDrop/ParcelTracking/components/MapCard';
import { TrackingActionCard } from '@/features/PickAndDrop/ParcelTracking/components/TrackingActionCard';
import { PartnerCard } from '@/features/PickAndDrop/ParcelTracking/components/PartnerCard';
import { TimelineCard } from '@/features/PickAndDrop/ParcelTracking/components/TimelineCard';
import { MultiStopCard } from '@/features/PickAndDrop/ParcelTracking/components/MultiStopCard';

import { ShareTrackingCard } from '@/features/PickAndDrop/BookingConfirmed/components/ShareTrackingCard';
import { HelpCard } from '@/features/PickAndDrop/BookingConfirmed/components/HelpCard';

import type { TrackingStatus } from '@/features/PickAndDrop/types';

export function ParcelTrackingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const status = useAppSelector(selectTrackingStatus);
  const currentDropIndex = useAppSelector(selectCurrentDropIndex);
  const pickup = useAppSelector(selectPickup);
  const drops = useAppSelector(selectDrops);

  const pickupName = pickup?.placeRaw?.split(',')[0] || 'Koramangala';
  const receiverName = drops[0]?.name || 'Priya';
  const isPriya = receiverName.toLowerCase().includes('priya');
  const isRohan = receiverName.toLowerCase().includes('rohan mehta') || receiverName.toLowerCase().includes('rohan');

  const [refreshKey, setRefreshKey] = useState(0);
  const toast = useToast();

  const showToast = (message: string, type: 'default' | 'success' | 'warn' | 'danger' | 'info' = 'default') => {
    let globalType: 'info' | 'success' | 'error' = 'info';
    if (type === 'success') globalType = 'success';
    if (type === 'danger' || type === 'warn') globalType = 'error';
    toast.show(message, globalType);
  };

  useEffect(() => {
    dispatch(simulateTrackingFlow(drops, (msg, type) => showToast(msg, type)));

    return () => {
      clearTrackingSimulation();
    };
  }, [refreshKey, dispatch]);

  const activeDrop = drops[currentDropIndex];
  const activeReceiverName = activeDrop?.name || receiverName;
  const activeDropName = activeDrop?.placeRaw?.split(',')[0] || 'Drop location';

  let etaValue = 'Arriving in 12-15 min';
  let etaSub = `En route to ${activeReceiverName}`;
  if (status === 'assigned') {
    etaValue = 'Vinay R. is on his way';
    etaSub = `Arriving at ${pickupName} in 8 min`;
  } else if (status === 'picked_up') {
    etaValue = 'Arriving in 20-25 min';
  } else if (status === 'otp_entry') {
    etaValue = 'Partner at drop point';
    etaSub = 'Receiver entering 4-digit OTP';
  } else if (status === 'waiting') {
    etaValue = 'Partner at the door';
    etaSub = `${activeReceiverName} not responding · 5-min wait`;
  } else if (status === 'failed_pickup') {
    etaValue = "Couldn't reach pickup";
    etaSub = 'Partner waited 5 min · No one available';
  } else if (status === 'delivered') {
    if (drops.length > 1 && currentDropIndex < drops.length - 1) {
      etaValue = `Stop ${currentDropIndex + 1} Done`;
      etaSub = `Heading to ${drops[currentDropIndex + 1]?.placeRaw?.split(',')[0] || 'next stop'}`;
    } else {
      etaValue = 'Delivered safely';
      etaSub = 'Rate your experience';
    }
  }

  const isFailed = status === 'failed_pickup';
  const isDelivered = status === 'delivered' && currentDropIndex === drops.length - 1;

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Track my Turtu parcel delivery live here: https://turtu.com/track/LBP47K2N9',
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Screen padding="none" edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.topNav, { paddingTop: spacing.md, backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border }]}>
        <View style={styles.topNavRow}>
          <TouchableOpacity 
            style={[styles.backBtn, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]} 
            onPress={() => router.back()}
          >
            <Icon icon={ArrowLeft} size={20} color="text" strokeWidth={2.5} />
          </TouchableOpacity>
          <View style={styles.topNavText}>
            <ThemedText variant="h2" style={{ color: theme.colors.text }}>Parcel #LBP47K2N9</ThemedText>
            <View style={styles.topNavSubRow}>
              <View style={[styles.liveDot, isDelivered && { backgroundColor: palette.forest }]} />
              <ThemedText variant="caption" style={{ color: theme.colors.textSecondary, marginTop: pickAndDropSize.gapXxs }}>
                {status === 'delivered' ? 'COMPLETED · 12 min ago' : 
                 status === 'failed_pickup' ? 'PICKUP FAILED · Action needed' :
                 status === 'waiting' ? 'WAITING · Action needed' :
                 status === 'multi_stop' ? 'LIVE · 8 min to next drop' :
                 `LIVE · ${status === 'assigned' ? '8 min away' : status === 'picked_up' ? '22 min to drop' : status === 'in_transit' ? '12 min to drop' : 'OTP entry in progress'}`}
              </ThemedText>
            </View>
          </View>
          <TouchableOpacity style={styles.iconBtn} onPress={handleShare}>
            <Share2 color={theme.colors.text} size={20} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <HeroEta status={status} etaValue={etaValue} etaSub={etaSub} />
        
        <MapCard status={status} />

        <TrackingActionCard status={status} receiverName={activeReceiverName} pickupLocation={pickupName} showToast={showToast} />

        {drops.length > 1 && status !== 'assigned' && status !== 'failed_pickup' && (
          <MultiStopCard />
        )}

        <PartnerCard status={status} />
        <TimelineCard status={status} />

        <View style={{ marginTop: spacing[3], marginHorizontal: spacing[4], gap: spacing[3] }}>
          {!isFailed && <ShareTrackingCard receiverName={activeReceiverName} />}
          <HelpCard />
        </View>
      </ScrollView>

      <View style={[styles.actionBar, { paddingBottom: Math.max(insets.bottom, spacing[4]) }]}>
        {isFailed ? (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/(app)/pick-and-drop/price-quote')}>
            <Text style={styles.primaryBtnText}>Reschedule (free)</Text>
          </TouchableOpacity>
        ) : isDelivered ? (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/')}>
            <Text style={styles.primaryBtnText}>Send another parcel</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.bottomActionRow}>
            {status === 'assigned' ? (
              <TouchableOpacity style={styles.btnCancelActive} onPress={() => {
                router.push('/(app)/pick-and-drop/price-quote');
              }}>
                <Text style={styles.btnCancelText}>CANCEL · ₹20</Text>
              </TouchableOpacity>
            ) : (
              <View style={[styles.btnCancelActive, { opacity: 0.5 }]}>
                <Text style={styles.btnCancelText}>CANCEL NOT ALLOWED</Text>
              </View>
            )}
            <TouchableOpacity style={styles.btnPrimary} onPress={() => setRefreshKey(prev => prev + 1)}>
              <Text style={styles.btnPrimaryText}>TRACK LIVE</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  topNav: {
    backgroundColor: palette.white,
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
  topNavSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  liveDot: {
    width: pickAndDropSize.gapSm,
    height: pickAndDropSize.gapSm,
    backgroundColor: palette.danger,
    borderRadius: radii.pill,
  },
  iconBtn: {
    width: spacing['10'],
    height: spacing['10'],
    borderRadius: radii.pill,
    backgroundColor: palette.mist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareStrip: {
    backgroundColor: palette.white,
    borderRadius: radii.card,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.card,
  },
  shareIcon: {
    width: pickAndDropSize.iconLg,
    height: pickAndDropSize.iconLg,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    flex: 1,
  },
  shareTitle: {
    ...typography.smallStrong,
    fontSize: 13,
  },
  shareSub: {
    ...typography.caption,
    fontSize: 10,
    marginTop: 1,
  },
  bottomActionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  btnCancelActive: {
    flex: 1,
    height: pickAndDropSize.buttonHeightLg,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.mist,
    borderRadius: radii.card,
    backgroundColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  btnCancelText: {
    ...typography.bodyStrong,
    color: palette.midnight,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  btnPrimary: {
    flex: 1.4,
    height: pickAndDropSize.buttonHeightLg,
    backgroundColor: palette.midnight,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: {
    ...typography.bodyStrong,
    color: palette.white,
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: palette.white,
    paddingHorizontal: spacing[4],
    paddingTop: spacing[3],
    borderTopWidth: hairline,
    borderTopColor: palette.mist,
    ...shadows.sheet,
  },
  
  secondaryBtn: {
    height: pickAndDropSize.buttonHeightLg,
    backgroundColor: palette.white,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderColor: palette.mist,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    ...typography.bodyStrong,
    color: palette.midnight,
  },
  primaryBtn: {
    height: pickAndDropSize.buttonHeightLg,
    backgroundColor: palette.midnight,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    ...typography.labelStrong,
    color: palette.white,
    letterSpacing: 0.6,
  },
});

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Icon, Bell, MapPin, AlertCircle, Clock, RefreshCw, Coffee } from '@/icons';
import { useTheme, palette } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectLocalDutyStatus,
  selectToggleLocked,
  selectDispatchOutage,
} from '@/features/Duty/Store/Selectors';
import { setLocalStatus, setToggleLocked, setDispatchOutage } from '@/features/Duty/Store/DutySlice';
import {
  useGetDutyStatusQuery,
  useGetDutySnapshotQuery,
  useUpdateDutyStatusMutation,
} from '@/features/Duty/Services/DutyApi';
import type { DutyStatus } from '@/features/Duty/Types';
import { DutyToast } from '@/features/Duty/Components/DutyToast';
import { DutyBand } from '@/features/Duty/Components/DutyBand';
import { SnapshotSection } from '@/features/Duty/Components/SnapshotSection';
import { OfflinePrompt } from '@/features/Duty/Components/OfflinePrompt';
import { WaitingZone } from '@/features/Duty/Components/WaitingZone';
import { NoJobsZone } from '@/features/Duty/Components/NoJobsZone';
import { SnapshotSkeleton } from '@/features/Duty/Components/SnapshotSkeleton';

/** Debounce window in ms — rapid taps within this window are ignored. */
const TOGGLE_DEBOUNCE_MS = 1200;

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning,';
  if (h < 17) return 'Good afternoon,';
  return 'Good evening,';
}

function formatOnlineTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
}

function formatEarnings(paise: number): string {
  return (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

type ToastState = { visible: boolean; message: string; type: 'default' | 'success' | 'danger' | 'warn' };

export function DutyHomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const localStatus = useAppSelector(selectLocalDutyStatus);
  const toggleLocked = useAppSelector(selectToggleLocked);
  const dispatchOutage = useAppSelector(selectDispatchOutage);

  const [toast, setToast] = useState<ToastState>({ visible: false, message: '', type: 'default' });
  const [locationEnabled, setLocationEnabled] = useState(true);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    data: dutyStatusData,
    isLoading: statusLoading,
  } = useGetDutyStatusQuery();

  const {
    data: snapshot,
    isLoading: snapshotLoading,
    isError: snapshotError,
    refetch: refetchSnapshot,
  } = useGetDutySnapshotQuery();

  const [updateDutyStatus] = useUpdateDutyStatusMutation();

  // Effective status = local optimistic override, then server data, then default offline
  const serverStatus: DutyStatus = dutyStatusData?.status ?? 'offline';
  const effectiveStatus: DutyStatus = localStatus ?? serverStatus;
  const isOnline = effectiveStatus === 'online' || effectiveStatus === 'going-online' || effectiveStatus === 'no-jobs';
  const isBlocked = effectiveStatus === 'blocked';
  const isLoading = statusLoading || effectiveStatus === 'going-online' || effectiveStatus === 'loading';

  const showToast = useCallback(
    (message: string, type: ToastState['type'] = 'default') => {
      setToast({ visible: true, message, type });
      setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
    },
    [],
  );

  // Midnight reset: subscribe to date change
  useEffect(() => {
    const checkMidnight = () => {
      const now = new Date();
      if (now.getHours() === 0 && now.getMinutes() === 0) {
        refetchSnapshot();
      }
    };
    const interval = setInterval(checkMidnight, 60_000);
    return () => clearInterval(interval);
  }, [refetchSnapshot]);

  // 30-sec timeout for 'no-jobs' testing
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (effectiveStatus === 'online') {
      timer = setTimeout(() => {
        dispatch(setLocalStatus('no-jobs'));
        showToast('Demand updated in your area', 'warn');
      }, 30000);
    }
    return () => clearTimeout(timer);
  }, [effectiveStatus, dispatch, showToast]);

  const handleToggle = useCallback(() => {
    if (effectiveStatus === 'loading' || effectiveStatus === 'going-online') return;

    if (isBlocked) {
      dispatch(setLocalStatus('loading'));
      showToast('Verification in progress\u2026', 'warn');
      setTimeout(() => dispatch(setLocalStatus('blocked')), 2000);
      return;
    }

    if (toggleLocked) return;
    dispatch(setToggleLocked(true));
    debounceRef.current = setTimeout(() => dispatch(setToggleLocked(false)), TOGGLE_DEBOUNCE_MS);

    const goingOnline = !isOnline;

    if (dispatchOutage) {
      showToast('Dispatch system is currently unavailable. Please try again shortly.', 'danger');
      return;
    }

    dispatch(setLocalStatus(goingOnline ? 'going-online' : 'offline'));
    if (goingOnline) showToast('Going online\u2026');

    updateDutyStatus({ online: goingOnline })
      .unwrap()
      .then((res) => {
        dispatch(setLocalStatus(res.status));
        if (res.status === 'online') showToast('You\'re online \u2014 ready for jobs', 'success');
        else if (res.status === 'offline') showToast('You\'re now offline');
      })
      .catch(() => {
        dispatch(setLocalStatus(isOnline ? 'online' : 'offline'));
        dispatch(setDispatchOutage(true));
        showToast('Dispatch system is currently unavailable. Please try again shortly.', 'danger');
        setTimeout(() => dispatch(setDispatchOutage(false)), 30_000);
      });
  }, [isBlocked, isOnline, toggleLocked, dispatchOutage, dispatch, showToast, updateDutyStatus, effectiveStatus]);

  const riderName = 'Suresh Kumar';
  const initials = riderName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const greeting = getGreeting();

  const isDataVisible = snapshot && (effectiveStatus === 'online' || effectiveStatus === 'no-jobs');
  const earnedStr = isDataVisible ? formatEarnings(snapshot.earnedTodayInPaise) : snapshotError ? '--' : '0';
  const tripsStr = isDataVisible ? String(snapshot.tripsToday) : snapshotError ? '--' : '0';
  const onlineTimeStr = isDataVisible ? formatOnlineTime(snapshot.onlineSeconds) : snapshotError ? '--' : '0h 0m';

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      {/* ── Duty Band (Header + Toggle) ── */}
      <DutyBand
        status={effectiveStatus}
        riderName={riderName}
        initials={initials}
        greeting={greeting}
        locationEnabled={locationEnabled}
        onToggle={handleToggle}
        onNotificationPress={() => showToast('Notifications coming soon')}
        onLocationPress={() => setLocationEnabled(true)}
        onSafetyPress={() => router.push('/(app)/emergency-sos' as any)}
        insetTop={insets.top}
      />

      {/* ── Scrollable Body ── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 90 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Today's Snapshot */}
        {isLoading && !snapshot ? (
          <SnapshotSkeleton />
        ) : (
          <SnapshotSection
            earnedStr={earnedStr}
            tripsStr={tripsStr}
            onlineTimeStr={onlineTimeStr}
            isError={!!snapshotError}
            isOnline={!!isDataVisible}
            onRetry={refetchSnapshot}
          />
        )}

        {/* State-dependent content zone */}
        <View style={styles.contentZone}>
          {effectiveStatus === 'loading' || effectiveStatus === 'blocked' ? (
            <BlockedCard onCheckStatus={() => showToast('Opening approval status\u2026', 'warn')} />
          ) : effectiveStatus === 'offline' ? (
            <OfflinePrompt />
          ) : effectiveStatus === 'online' || effectiveStatus === 'going-online' ? (
            <WaitingZone />
          ) : effectiveStatus === 'no-jobs' ? (
            <NoJobsZone onHotspotPress={() => showToast('Opening demand hotspots...', 'default')} />
          ) : null}
        </View>
      </ScrollView>

      {/* Toast */}
      <DutyToast visible={toast.visible} message={toast.message} type={toast.type} />
    </View>
  );
}

/* ── Blocked card ── */
function BlockedCard({ onCheckStatus }: { onCheckStatus: () => void }) {
  const theme = useTheme();
  return (
    <View style={[styles.blockedCard, { backgroundColor: theme.colors.surface, borderColor: palette.warningBorder }]}>
      <View style={[styles.blockedIco, { backgroundColor: palette.warningSurface }]}>
        <Icon icon={Clock} size="xl" color="warning" />
      </View>
      <Text variant="h2" color="text" style={styles.blockedTitle}>
        Verification still in progress
      </Text>
      <Text variant="small" color="textSecondary" style={styles.blockedSub}>
        You can{'\''}t go online until our team approves your documents and vehicle. We{'\''}ll notify you the moment you{'\''}re cleared.
      </Text>
      <TouchableOpacity
        style={[styles.blockedBtn, { backgroundColor: palette.gold }]}
        onPress={onCheckStatus}
        activeOpacity={0.85}
      >
        <Text variant="smallStrong" style={{ color: palette.midnight }}>Check approval status</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 18 },
  contentZone: { marginTop: 20 },

  blockedCard: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
  },
  blockedIco: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  blockedTitle: {
    marginBottom: 6,
    textAlign: 'center',
  },
  blockedSub: {
    textAlign: 'center',
  },
  blockedBtn: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
});

/**
 * ApprovalPendingScreen — shown after the rider completes all onboarding steps.
 *
 * Modes (derived from item statuses):
 *   pending  — all docs submitted, awaiting review
 *   rejected — ≥1 document rejected, re-upload required
 *   approved — all docs verified, duty toggle unlocked
 */
import { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight, Send } from '@/icons';
import { Camera, Image as ImageIcon } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Screen, Stack } from '@/components/layout';
import { Button, useToast, BottomSheet } from '@/components/ui';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon } from '@/icons';
import { useTheme } from '@/theme';

import { ApprovalHero } from '@/features/onboarding/components/approval-hero';
import { ApprovalChecklist } from '@/features/onboarding/components/approval-checklist';
import {
  ApprovalTimeline,
  ApprovalLockNote,
} from '@/features/onboarding/components/approval-timeline';

import type { VerificationItem, ApprovalScreenMode } from '@/features/onboarding/types';
import { useAppDispatch } from '@/store/hooks';
import {
  applyVerificationResults,
  clearApprovalStatus,
  setDocumentState,
  updateDocumentState,
} from '@/features/onboarding/store/onboarding-slice';
import { completeOnboarding } from '@/features/auth/store/auth-slice';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// Drops element in from above — starts at initialY (negative px) and glides to 0.
// Much more dramatic than the default 8px nudge-up.
function useDropIn(delayMs: number, initialY = -40) {
  const opacity = useSharedValue(0);
  const y = useSharedValue(initialY);
  function start() {
    const ease = { duration: 600, easing: Easing.bezier(0.16, 1, 0.3, 1) };
    opacity.value = withDelay(delayMs, withTiming(1, { duration: 350 }));
    y.value = withDelay(delayMs, withTiming(0, ease));
  }
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: y.value }],
  }));
  return { start, animatedStyle };
}

import { useAppSelector } from '@/store/hooks';
import {
  selectApprovalScreenMode,
  selectProfile,
  selectApplicationId,
  selectDocuments,
} from '@/features/onboarding/store/selectors';
import { useVerificationSimulation } from '../hooks/use-verification-simulation';

function deriveMode(items: VerificationItem[]): ApprovalScreenMode {
  if (items.every((i) => i.status === 'approved')) return 'approved';
  if (items.some((i) => i.status === 'rejected'))  return 'rejected';
  return 'pending';
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export function ApprovalPendingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { show } = useToast();
  const dispatch = useAppDispatch();

  const reduxMode = useAppSelector(selectApprovalScreenMode);
  const profile = useAppSelector(selectProfile);
  const documents = useAppSelector(selectDocuments);
  const applicationId = useAppSelector(selectApplicationId);

  const [showSheet, setShowSheet] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const uploadTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (uploadTimer.current) clearInterval(uploadTimer.current);
    };
  }, []);

  const { items } = useVerificationSimulation();
  const mode = reduxMode;
  const appId = applicationId || 'RID-77204';

  // Request strip drops in from above, staggered after the hero animation
  const stripAnim = useDropIn(500);
  useEffect(() => { stripAnim.start(); }, []);

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '1.2 MB';
    const mb = bytes / (1024 * 1024);
    if (mb < 1) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${mb.toFixed(1)} MB`;
  };

  const handleStartUpload = async (uri: string, source: 'camera' | 'gallery', fileSize: string) => {
    setShowSheet(false);
    setIsUploading(true);

    // 1. Dispatch starting state to Redux
    dispatch(setDocumentState({
      type: 'VEHICLE_RC',
      docState: {
        status: 'uploading',
        progress: 0,
        fileName: source === 'camera' ? 'photo.jpg' : 'image.jpg',
        fileUri: uri,
        uploadSource: source,
      }
    }));

    // 2. Simulate progress
    let pct = 0;
    uploadTimer.current = setInterval(() => {
      pct += 15;
      if (pct > 90) pct = 90;
      dispatch(updateDocumentState({
        type: 'VEHICLE_RC',
        updates: { progress: pct }
      }));
    }, 150);

    // 3. Complete after a short delay
    setTimeout(() => {
      if (uploadTimer.current) clearInterval(uploadTimer.current);

      dispatch(updateDocumentState({
        type: 'VEHICLE_RC',
        updates: {
          status: 'uploaded',
          progress: 100,
          fileUri: uri,
          fileName: source === 'camera' ? 'photo.jpg' : 'image.jpg',
          fileSize,
          uploadSource: source,
        }
      }));

      setIsUploading(false);
      show('Vehicle RC uploaded successfully. Verification starting…', 'success');

      // Reset the checklist items in Redux so RC is back to pending, triggering verification again!
      const updatedItems = items.map((item) => {
        if (item.key === 'rc') {
          return { ...item, status: 'pending' as const, rejectReason: undefined };
        }
        return item;
      });

      // Dispatch updated items and set overall status to pending
      dispatch(applyVerificationResults(updatedItems) as any);
    }, 1500);
  };

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') return show('Camera permission is required.', 'warning');

      const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
      if (!result.canceled) {
        handleStartUpload(result.assets[0].uri, 'camera', formatBytes(result.assets[0].fileSize));
      }
    } catch (e) {
      console.log(e);
      setShowSheet(false);
    }
  };

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') return show('Gallery permission is required.', 'warning');

      const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5 });
      if (!result.canceled) {
        handleStartUpload(result.assets[0].uri, 'gallery', formatBytes(result.assets[0].fileSize));
      }
    } catch (e) {
      console.log(e);
      setShowSheet(false);
    }
  };

  const handleReupload = (key: string) => {
    if (key === 'rc') {
      setShowSheet(true);
    } else {
      show(`Re-opening upload for ${key}…`, 'warning');
      setTimeout(() => router.push('/(auth)/onboarding/documents'), 600);
    }
  };

  const handlePrimary = () => {
    if (mode === 'approved') {
      show('Entering Turtu Rider…', 'success');
      dispatch(completeOnboarding() as any);
      dispatch(clearApprovalStatus() as any);
      setTimeout(() => router.replace('/(app)/(tabs)'), 800);
    } else if (mode === 'rejected') {
      const rejectedItem = items.find((item) => item.status === 'rejected');
      if (rejectedItem && rejectedItem.key === 'rc') {
        setShowSheet(true);
      } else {
        router.push('/(auth)/onboarding/documents');
      }
    }
  };

  const handleContact = () => {
    show('Connecting you to support…');
  };

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>

      {/* Hero gradient header */}
      <ApprovalHero mode={mode} topPadding={insets.top + 36} riderName={profile.fullName} />

      {/* Scrollable body */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Request-sent confirmation strip */}
        <Animated.View style={stripAnim.animatedStyle}>
          <View
            style={[
              styles.reqStrip,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}
          >
            <View style={[styles.reqIco, { backgroundColor: theme.colors.successSurface }]}>
              <Icon icon={Send} size="md" color={theme.palette.forest} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText style={{ fontSize: 12, color: theme.palette.midnight, lineHeight: 16.8 }}>
                <ThemedText style={{ fontWeight: '700' }}>Request sent to admin</ThemedText>
                {' '}for verification.
              </ThemedText>
              <ThemedText
                style={{
                  fontSize: 11,
                  color: theme.palette.steel,
                  marginTop: 2,
                  fontFamily: 'monospace',
                }}
              >
                Application ID · {appId}
              </ThemedText>
            </View>
          </View>
        </Animated.View>

        {/* Verification checklist */}
        <ApprovalChecklist items={items} onReupload={handleReupload} />

        {/* What happens next */}
        <ApprovalTimeline mode={mode} />

        {/* Lock / unlock note */}
        <View style={{ marginTop: 14 }}>
          <ApprovalLockNote mode={mode} />
        </View>

        {/* Spacer must exceed the pinned CTA height so the lock note is fully visible.
            CTA panel = paddingTop(14) + primaryBtn(56) + gap(10) + secondaryBtn(48) + safeArea(≥34) ≈ 162px */}
        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Pinned bottom CTA */}
      <View
        style={[
          styles.bottomCta,
          {
            paddingBottom: Math.max(insets.bottom, 20),
            backgroundColor: theme.colors.background,
            borderTopColor: theme.colors.border,
          },
        ]}
      >
        <Button
          title={
            isUploading
              ? 'Uploading vehicle RC…'
              : mode === 'approved'
              ? 'Enter Turtu Rider'
              : mode === 'rejected'
              ? 'Re-upload document'
              : 'Approval pending…'
          }
          variant={mode === 'rejected' ? 'danger' : 'primary'}
          size="lg"
          fullWidth
          disabled={mode === 'pending' || isUploading}
          rightIcon={mode === 'approved' ? ArrowRight : undefined}
          onPress={handlePrimary}
        />
        {/* Contact support — matches HTML .cta.ghost:
            white bg · mist border (#E1E4EC) · ink text · 700 weight */}
        <Button
          title="Contact support"
          variant="ghost"
          size="lg"
          fullWidth
          style={{
            marginTop: 10,
            height: 48,
            backgroundColor: theme.colors.surface,
            borderWidth: 1.5,
            borderColor: theme.colors.border,
          }}
          textColor={theme.palette.midnight}
          onPress={handleContact}
        />
      </View>

      <BottomSheet
        visible={showSheet}
        onClose={() => setShowSheet(false)}
        title="Upload Vehicle RC"
      >
        <Stack gap="sm">
          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handleTakePhoto}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={Camera} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Take a photo</ThemedText>
              <ThemedText variant="caption" color="textMuted">Capture the document now</ThemedText>
            </View>
          </Pressable>

          <Pressable
            style={[styles.srcOpt, { borderColor: theme.colors.border }]}
            onPress={handlePickImage}
          >
            <View style={[styles.srcIco, { backgroundColor: theme.palette.frost }]}>
              <Icon icon={ImageIcon} color={theme.palette.forest} size="md" />
            </View>
            <View>
              <ThemedText variant="bodyStrong">Choose from gallery</ThemedText>
              <ThemedText variant="caption" color="textMuted">Upload an existing photo</ThemedText>
            </View>
          </Pressable>
        </Stack>
      </BottomSheet>
    </Screen>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  reqStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 13,
    borderWidth: 1,
    padding: 13,
  },
  reqIco: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bottomCta: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 18,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  srcOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderWidth: 1.5,
    borderRadius: 14,
  },
  srcIco: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

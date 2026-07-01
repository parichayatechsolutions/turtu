import { useState, useRef, useCallback } from 'react';
import {
  StyleSheet, View, ScrollView, TouchableOpacity, Modal,
  Animated, Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import {
  ArrowLeft, Bell, Send, Lock, ChevronRight, Shield, X,
} from '@/icons';
import { useToast } from '@/components/ui/toast';

import { MatrixCard } from '@/features/featuregrowth/pushpreferences/Components/MatrixCard';
import { ChannelStrip } from '@/features/featuregrowth/pushpreferences/Components/ChannelStrip';
import { QuietHoursCard } from '@/features/featuregrowth/pushpreferences/Components/QuietHoursCard';
import { FrequencyCard } from '@/features/featuregrowth/pushpreferences/Components/FrequencyCard';
import { CustomSwitch } from '@/features/featuregrowth/pushpreferences/Components/CustomSwitch';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { toggleMasterEnabled } from '@/features/featuregrowth/Store/PushPreferencesSlice';

// ── In-app notification banner ───────────────────────────────────────────────
function NotifBanner({ visible, onDismiss }: { visible: boolean; onDismiss: () => void }) {
  const theme = useTheme();
  const translateY = useRef(new Animated.Value(-120)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.92)).current;

  const shown = useRef(false);

  if (visible && !shown.current) {
    shown.current = true;
    // Spring slide-in (matches HTML notifSlide + cubic-bezier(0.34,1.56,0.64,1))
    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 14, stiffness: 180 }),
      Animated.timing(opacity,    { toValue: 1, duration: 220, useNativeDriver: true, easing: Easing.out(Easing.ease) }),
      Animated.spring(scale,      { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 180 }),
    ]).start();
  }

  if (!visible && shown.current) {
    shown.current = false;
    Animated.parallel([
      Animated.timing(translateY, { toValue: -120, duration: 240, useNativeDriver: true, easing: Easing.in(Easing.ease) }),
      Animated.timing(opacity,    { toValue: 0,    duration: 200, useNativeDriver: true, easing: Easing.in(Easing.ease) }),
    ]).start();
  }

  if (!visible && !shown.current) return null;

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;

  return (
    <Animated.View
      style={[
        styles.banner,
        {
          transform: [{ translateY }, { scale }],
          opacity,
          backgroundColor: 'rgba(0,29,47,0.92)',
          borderColor: 'rgba(255,255,255,0.15)',
        },
      ]}
    >
      {/* App icon */}
      <View style={[styles.bannerIcon, { backgroundColor: theme.palette.amber }]}>
        <ThemedText style={{ color: theme.palette.midnight, fontSize: 13, fontWeight: '700' }}>T</ThemedText>
      </View>

      {/* Content */}
      <View style={styles.bannerInfo}>
        <ThemedText style={styles.bannerApp}>TURTU · now</ThemedText>
        <ThemedText style={styles.bannerTitle}>🛍 Your test ping is here!</ThemedText>
        <ThemedText style={styles.bannerBody}>
          Tap to see what your real alerts will look like — from Turtu
        </ThemedText>
      </View>

      {/* Dismiss */}
      <TouchableOpacity onPress={onDismiss} style={styles.bannerClose}>
        <X size={12} color="rgba(255,255,255,0.55)" />
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── Main screen ───────────────────────────────────────────────────────────────
export function PushPreferencesScreen() {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  const dispatch = useDispatch();

  const masterEnabled = useSelector((state: RootState) => state.pushPreferences.masterEnabled);

  const totalEnabled = useSelector((state: RootState) => {
    const matrix = state.pushPreferences.matrix;
    let count = 0;
    Object.values(matrix).forEach((row) => {
      Object.values(row).forEach((col) => {
        if (col.on) count++;
      });
    });
    return count;
  });

  const totalCount = 20;

  const [showRequiredModal, setShowRequiredModal] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
  };

  const handleMasterToggle = () => {
    dispatch(toggleMasterEnabled());
    toast.show(
      masterEnabled ? 'All notifications paused · Security alerts still active' : 'All notifications enabled',
      masterEnabled ? 'warning' : 'success'
    );
  };

  // "Send test" — 2 second delay then banner appears, auto-hides after 4s
  const handleTestNotif = useCallback(() => {
    if (isSending) return;
    setIsSending(true);
    toast.show('⏱ Test notification incoming in 2 sec…', 'info');

    setTimeout(() => {
      setBannerVisible(true);
      setIsSending(false);

      // Auto-dismiss after 4 seconds
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
      dismissTimer.current = setTimeout(() => setBannerVisible(false), 4000);
    }, 2000);
  }, [isSending, toast]);

  const dismissBanner = () => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    setBannerVisible(false);
  };

  const handlePrivacy = () => toast.show('→ Privacy & data settings', 'info');
  const handleUnsubscribe = () => toast.show('All marketing notifications disabled', 'warning');

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.surface }]} edges={['top', 'bottom']}>

      {/* ── Floating notification banner (above everything) ── */}
      <NotifBanner visible={bannerVisible} onDismiss={dismissBanner} />

      {/* ── Header ── */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          onPress={handleBack}
          style={[styles.iconBtn, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
        >
          <ArrowLeft size={20} color={theme.colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <ThemedText variant="h2" color="text">Notification preferences</ThemedText>
          <ThemedText variant="micro" color="textSecondary">
            <ThemedText variant="microStrong" color="text">{totalEnabled} of {totalCount}</ThemedText>
            {' '}notifications enabled
          </ThemedText>
        </View>
      </View>

      <ScrollView
        style={[styles.body, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Master Switch */}
        <ThemedText variant="labelStrong" color="textSecondary" style={styles.sectionLabel}>
          Master switch
        </ThemedText>
        <TouchableOpacity
          onPress={handleMasterToggle}
          activeOpacity={0.85}
          style={[styles.masterCard, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}
        >
          <View style={[
            styles.masterIconWrap,
            {
              backgroundColor: masterEnabled ? theme.palette.forest : theme.colors.surfaceMuted,
              borderWidth: masterEnabled ? 0 : 1.5,
              borderColor: theme.colors.border,
              borderStyle: 'dashed' as const,
            },
          ]}>
            <Bell size={20} color={masterEnabled ? theme.palette.white : theme.palette.slate} />
          </View>
          <View style={styles.masterInfo}>
            <ThemedText variant="bodySmallStrong" color={masterEnabled ? 'text' : 'textSecondary'}>
              All notifications
            </ThemedText>
            <ThemedText variant="micro" color="textSecondary" style={{ marginTop: 2 }}>
              All notifications{' '}
              <ThemedText variant="microStrong" color={masterEnabled ? 'text' : 'textSecondary'}>
                {masterEnabled ? 'on' : 'off'}
              </ThemedText>
              {' '}· Critical security alerts always sent
            </ThemedText>
          </View>
          <CustomSwitch
            value={masterEnabled}
            onValueChange={handleMasterToggle}
          />
        </TouchableOpacity>

        {/* Channels */}
        <ThemedText variant="labelStrong" color="textSecondary" style={styles.sectionLabel}>
          Your channels
        </ThemedText>
        <ChannelStrip masterEnabled={masterEnabled} />

        {/* Per-Category Matrix */}
        <ThemedText variant="labelStrong" color="textSecondary" style={styles.sectionLabel}>
          Per-category settings
        </ThemedText>
        <MatrixCard masterEnabled={masterEnabled} onRequiredPress={() => setShowRequiredModal(true)} />

        {/* Quiet Hours */}
        <ThemedText variant="labelStrong" color="textSecondary" style={styles.sectionLabel}>
          Quiet hours
        </ThemedText>
        <QuietHoursCard masterEnabled={masterEnabled} />

        {/* Frequency Cap */}
        <ThemedText variant="labelStrong" color="textSecondary" style={styles.sectionLabel}>
          Offer frequency
        </ThemedText>
        <FrequencyCard masterEnabled={masterEnabled} />

        {/* ── Test Notification card ── */}
        <TouchableOpacity onPress={handleTestNotif} activeOpacity={0.9} style={styles.testCardOuter}>
          <LinearGradient
            colors={[theme.palette.midnight, theme.palette.deepBlue]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.testCard}
          >
            <View style={[styles.testIcon, { backgroundColor: theme.palette.amber }]}>
              <Send size={18} color={theme.palette.midnight} />
            </View>
            <View style={styles.testInfo}>
              <ThemedText variant="bodySmallStrong" style={{ color: theme.palette.white }}>
                Send a test notification
              </ThemedText>
              <ThemedText variant="micro" style={{ color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>
                {isSending ? 'Incoming in 2 sec…' : 'Verify your settings work — push hits in 2 sec'}
              </ThemedText>
            </View>
            <TouchableOpacity
              onPress={handleTestNotif}
              style={[
                styles.testCta,
                { backgroundColor: isSending ? theme.palette.gold : theme.palette.amber },
              ]}
            >
              <ThemedText variant="microStrong" style={{ color: theme.palette.midnight }}>
                {isSending ? '…' : 'SEND'}
              </ThemedText>
            </TouchableOpacity>
          </LinearGradient>
        </TouchableOpacity>

        {/* Footer */}
        <View style={[styles.footerCard, { backgroundColor: theme.colors.surface, ...theme.shadows.card }]}>
          <TouchableOpacity
            onPress={handlePrivacy}
            style={[styles.footerLink, { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingBottom: theme.spacing.sm, marginBottom: theme.spacing.sm }]}
          >
            <Lock size={16} color={theme.palette.steel} />
            <ThemedText variant="bodySmallStrong" color="text" style={styles.footerLinkText}>Privacy & data</ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleUnsubscribe} style={styles.footerLink}>
            <X size={16} color={theme.colors.danger} />
            <ThemedText variant="bodySmallStrong" style={[styles.footerLinkText, { color: theme.colors.danger }]}>
              Unsubscribe from all marketing
            </ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Required-lock modal */}
      <Modal visible={showRequiredModal} transparent animationType="fade" onRequestClose={() => setShowRequiredModal(false)}>
        <View style={[styles.modalOverlay, { backgroundColor: theme.colors.backdrop }]}>
          <View style={[styles.modal, { backgroundColor: theme.colors.surface }]}>

            {/* Shield icon */}
            <View style={styles.modalIconCenter}>
              <View style={[styles.modalIconWrap, { backgroundColor: theme.colors.successSurface }]}>
                <Shield size={32} color={theme.colors.success} />
              </View>
            </View>

            {/* Title */}
            <ThemedText variant="h3" color="text" style={styles.modalTitle}>
              Security alerts can't be off
            </ThemedText>

            {/* Body with bold emphasis */}
            <View style={styles.modalBody}>
              <ThemedText variant="micro" color="textSecondary" style={styles.modalBodyText}>
                For your safety, we always notify you of{' '}
                <ThemedText variant="microStrong" color="text">logins from new devices</ThemedText>
                {', '}
                <ThemedText variant="microStrong" color="text">payment changes</ThemedText>
                {', and '}
                <ThemedText variant="microStrong" color="text">OTPs</ThemedText>
                {'. This applies to '}
                <ThemedText variant="microStrong" color="text">Push, Email, and SMS</ThemedText>
                {'. WhatsApp is optional.'}
              </ThemedText>
            </View>

            {/* GOT IT button */}
            <TouchableOpacity
              onPress={() => setShowRequiredModal(false)}
              style={[styles.modalBtn, { backgroundColor: theme.palette.midnight }]}
            >
              <ThemedText variant="smallStrong" style={{ color: theme.palette.white, letterSpacing: 0.5 }}>
                GOT IT
              </ThemedText>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },

  // Banner
  banner: {
    position: 'absolute', top: 56, left: 16, right: 16, zIndex: 999,
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    padding: 12, borderRadius: 14, borderWidth: 1,
    shadowColor: '#001D2F', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.40, shadowRadius: 24, elevation: 16,
  },
  bannerIcon: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center', flexShrink: 0,
  },
  bannerInfo: { flex: 1 },
  bannerApp: { fontSize: 9, color: 'rgba(255,255,255,0.65)', fontWeight: '700', letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 1 },
  bannerTitle: { fontSize: 13, color: 'white', fontWeight: '700', lineHeight: 16, marginBottom: 2 },
  bannerBody: { fontSize: 11, color: 'rgba(255,255,255,0.85)', lineHeight: 15 },
  bannerClose: { padding: 4 },

  // Header
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  iconBtn: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  headerTitleWrap: { flex: 1, paddingHorizontal: 12 },

  // Body
  body: { flex: 1 },
  bodyContent: { paddingVertical: 12, paddingBottom: 32 },
  sectionLabel: { marginHorizontal: 16, marginTop: 14, marginBottom: 8 },

  // Master card
  masterCard: { marginHorizontal: 16, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  masterIconWrap: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  masterInfo: { flex: 1 },

  // Test card
  testCardOuter: { marginHorizontal: 16, marginBottom: 14, borderRadius: 16, overflow: 'hidden' },
  testCard: { padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  testIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  testInfo: { flex: 1 },
  testCta: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 100, flexShrink: 0 },

  // Footer
  footerCard: { marginHorizontal: 16, borderRadius: 14, padding: 14, marginTop: 4 },
  footerLink: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  footerLinkText: { flex: 1, marginLeft: 12 },

  // Required modal
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  modal: { borderRadius: 20, width: '100%', maxWidth: 320, overflow: 'hidden', padding: 22 },
  modalIconCenter: { alignItems: 'center', marginBottom: 14 },
  modalIconWrap: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center' },
  modalTitle: { textAlign: 'center', marginBottom: 10 },
  modalBody: { marginBottom: 20 },
  modalBodyText: { textAlign: 'center', lineHeight: 18 },
  modalBtn: { height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
});

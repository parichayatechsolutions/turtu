import { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { ArrowLeft, Clock, FileText, Info, AlertTriangle, Award, ChevronRight } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch } from '@/store/hooks';
import {
  addFriend,
  makePayoutReady,
  resetReferEarn,
} from '@/features/featuregrowth/Store/ReferEarnSlice';

// Sub-components
import { HeroCard } from '@/features/featuregrowth/referearn/Components/HeroCard';
import { ShareCard } from '@/features/featuregrowth/referearn/Components/ShareCard';
import { HowItWorks } from '@/features/featuregrowth/referearn/Components/HowItWorks';
import { EarningsStats } from '@/features/featuregrowth/referearn/Components/EarningsStats';
import { MegaBonusBanner } from '@/features/featuregrowth/referearn/Components/MegaBonusBanner';
import { FriendsList } from '@/features/featuregrowth/referearn/Components/FriendsList';
import { ModalsAndSheets } from '@/features/featuregrowth/referearn/Components/ModalsAndSheets';

// Reanimated for Confetti
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';

export function ReferEarnScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  // Screen layout states
  const [activeSheet, setActiveSheet] = useState<
    'wa' | 'earn' | 'mega' | 'report' | null
  >(null);

  // Confetti trigger
  const [confettiActive, setConfettiActive] = useState(false);
  const confettiTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fireConfetti = () => {
    setConfettiActive(false);
    if (confettiTimer.current) clearTimeout(confettiTimer.current);
    // Tiny delay to mount new pieces
    setTimeout(() => {
      setConfettiActive(true);
      confettiTimer.current = setTimeout(() => {
        setConfettiActive(false);
      }, 2000);
    }, 50);
  };

  // Actions Callbacks
  const handleCopySuccess = () => {
    fireConfetti();
    toast.show('Code ARJUN100 copied · Share with friends', 'success');
  };

  const handleClaimSuccess = () => {
    fireConfetti();
    toast.show('₹100 added to your wallet!', 'success');
  };

  const handleReportSubmit = (text: string) => {
    if (text.trim().length < 10) {
      toast.show('Tell us a bit more (min 10 chars)', 'warning');
      return;
    }
    setActiveSheet(null);
    toast.show("Report received · We'll investigate within 48h", 'success');
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      toast.show('← Back to Account', 'info');
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme.colors.surface },
      ]}
      edges={['top', 'bottom']}
    >


      {/* Navigation Header */}
      <View
        style={[
          styles.header,
          {
            borderBottomColor: theme.colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={handleBack}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <ArrowLeft size={20} color={theme.colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <ThemedText variant="h2" color="text">
            Refer & earn
          </ThemedText>
          <ThemedText variant="micro" color="textSecondary">
            Pending payout ·{' '}
            <ThemedText variant="microStrong" style={{ color: theme.palette.gold }}>
              ₹400
            </ThemedText>
          </ThemedText>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            onPress={() => router.push('/refer-earn/leaderboard')}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.surfaceMuted,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Award size={16} color={theme.palette.gold} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveSheet('earn')}
            style={[
              styles.iconBtn,
              {
                backgroundColor: theme.colors.surfaceMuted,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Clock size={16} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Body */}
      <ScrollView
        style={[styles.body, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        <HeroCard onPendingPress={() => setActiveSheet('earn')} />

        <ShareCard
          onCopySuccess={handleCopySuccess}
          onWhatsAppPress={() => setActiveSheet('wa')}
          onRulesPress={() =>
            toast.show('→ Refer & earn rules · Min order ₹199', 'info')
          }
        />

        <HowItWorks />

        <EarningsStats onStatPress={() => setActiveSheet('earn')} />

        <MegaBonusBanner onPress={() => setActiveSheet('mega')} />

        <FriendsList
          onClaimSuccess={handleClaimSuccess}
          onFriendDetailsPress={(name) =>
            toast.show(`→ ${name} referral details`, 'info')
          }
        />

        {/* Footer */}
        <View
          style={[
            styles.footerCard,
            {
              backgroundColor: theme.colors.surface,
              ...theme.shadows.card,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => toast.show('→ Terms & rules', 'info')}
            style={[
              styles.footerLink,
              {
                borderBottomColor: theme.colors.border,
                borderBottomWidth: 1,
                paddingBottom: theme.spacing.sm,
                marginBottom: theme.spacing.sm,
              },
            ]}
          >
            <FileText size={16} color={theme.palette.steel} />
            <ThemedText
              variant="bodySmallStrong"
              color="text"
              style={styles.footerLinkText}
            >
              Terms & rules
            </ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveSheet('report')}
            style={styles.footerLink}
          >
            <AlertTriangle size={16} color={theme.colors.danger} />
            <ThemedText
              variant="bodySmallStrong"
              style={[styles.footerLinkText, { color: theme.colors.danger }]}
            >
              Report referral abuse
            </ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modals & Overlays */}
      <ModalsAndSheets
        activeSheet={activeSheet}
        onClose={() => setActiveSheet(null)}
        onOpenWhatsApp={() => setActiveSheet('wa')}
        onReportSubmit={handleReportSubmit}
      />

      {/* Confetti Overlay */}
      {confettiActive && <ConfettiOverlay />}
    </SafeAreaView>
  );
}

// ── Confetti Helper ──
const CONFETTI_COLORS = [
  '#FFC01F',
  '#DE980D',
  '#008D67',
  '#92CAAF',
  '#FFFFFF',
  '#001D2F',
];

function ConfettiOverlay() {
  const pieces = Array.from({ length: 30 }).map((_, i) => {
    const left = 10 + Math.random() * 80;
    const delay = Math.random() * 400;
    const color =
      CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const size = 6 + Math.random() * 6;
    const isCircle = Math.random() > 0.5;
    return { id: i, left, delay, color, size, isCircle };
  });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} {...p} />
      ))}
    </View>
  );
}

interface PieceProps {
  color: string;
  delay: number;
  left: number;
  size: number;
  isCircle: boolean;
}

function ConfettiPiece({ color, delay, left, size, isCircle }: PieceProps) {
  const translateY = useSharedValue(-20);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withTiming(750, {
        duration: 1500,
        easing: Easing.out(Easing.quad),
      })
    );
    rotate.value = withDelay(
      delay,
      withTiming(720, {
        duration: 1500,
        easing: Easing.out(Easing.ease),
      })
    );
  }, [delay]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: translateY.value > 650 ? 0 : 1,
  }));

  return (
    <Animated.View
      style={[
        style,
        {
          position: 'absolute',
          left: `${left}%`,
          width: size,
          height: size,
          backgroundColor: color,
          borderRadius: isCircle ? size / 2 : 1,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleWrap: {
    flex: 1,
    paddingHorizontal: 12,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingVertical: 12,
    paddingBottom: 32,
  },
  footerCard: {
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
  },
  footerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  footerLinkText: {
    flex: 1,
    marginLeft: 12,
  },
});

import { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { ArrowLeft, Clock, FileText, HelpCircle, ChevronRight } from '@/icons';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  redeemVoucher,
} from '@/features/featuregrowth/Store/RewardsCoinsSlice';
import { type Voucher } from '@/features/featuregrowth/Types';

// Subcomponents
import { HeroCard } from '@/features/featuregrowth/rewardscoins/Components/HeroCard';
import { StatsStrip } from '@/features/featuregrowth/rewardscoins/Components/StatsStrip';
import { GoldCoinMini } from '@/features/featuregrowth/rewardscoins/Components/CoinMini';
import { FeaturedVoucher } from '@/features/featuregrowth/rewardscoins/Components/FeaturedVoucher';
import { VoucherCatalogue } from '@/features/featuregrowth/rewardscoins/Components/VoucherCatalogue';
import { EarnWays } from '@/features/featuregrowth/rewardscoins/Components/EarnWays';
import { RecentActivity } from '@/features/featuregrowth/rewardscoins/Components/RecentActivity';
import { ExpiringCoinsSheet } from '@/features/featuregrowth/rewardscoins/Components/ExpiringCoinsSheet';
import { TierMultiplierSheet } from '@/features/featuregrowth/rewardscoins/Components/TierMultiplierSheet';
import { ActivityHistorySheet } from '@/features/featuregrowth/rewardscoins/Components/ActivityHistorySheet';
import { RedeemConfirmModal } from '@/features/featuregrowth/rewardscoins/Components/RedeemConfirmModal';
import { InsufficientCoinsModal } from '@/features/featuregrowth/rewardscoins/Components/InsufficientCoinsModal';
import { ConfettiOverlay } from '@/features/featuregrowth/rewardscoins/Components/ConfettiOverlay';
import { VOUCHERS_CATALOGUE } from '@/features/featuregrowth/rewardscoins/Components/VouchersData';


export function RewardsCoinsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  // Redux state
  const coinBalance = useAppSelector((state) => state.rewardsCoins.coinBalance);
  const activities = useAppSelector((state) => state.rewardsCoins.activities);

  // Screen UI sheets states
  const [activeSheet, setActiveSheet] = useState<'expire' | 'tier' | 'activity' | null>(null);
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [insufficientVoucher, setInsufficientVoucher] = useState<Voucher | null>(null);

  // Confetti trigger
  const [confettiActive, setConfettiActive] = useState(false);
  const confettiTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fireConfetti = () => {
    setConfettiActive(false);
    if (confettiTimer.current) clearTimeout(confettiTimer.current);
    setTimeout(() => {
      setConfettiActive(true);
      confettiTimer.current = setTimeout(() => {
        setConfettiActive(false);
      }, 2000);
    }, 50);
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      toast.show('← Back to Account', 'info');
    }
  };

  // Redeem Flow Handler
  const handleVoucherPress = (v: Voucher) => {
    if (coinBalance < v.cost) {
      setInsufficientVoucher(v);
    } else {
      setSelectedVoucher(v);
    }
  };

  const confirmRedeem = () => {
    if (!selectedVoucher) return;
    dispatch(
      redeemVoucher({
        voucherId: selectedVoucher.id,
        name: selectedVoucher.merchant,
        cost: selectedVoucher.cost,
      })
    );
    setSelectedVoucher(null);
    fireConfetti();
    toast.show(`${selectedVoucher.name} redeemed · check wallet`, 'success');
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.colors.surface }]}
      edges={['top', 'bottom']}
    >
      {/* Header */}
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
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <ThemedText variant="h2" color="text">
              LocalCoins
            </ThemedText>
            <GoldCoinMini size={18} />
          </View>
          <ThemedText variant="micro" color="textSecondary">
            Balance ·{' '}
            <ThemedText variant="microStrong" style={{ color: theme.palette.gold }}>
              {coinBalance.toLocaleString()} coins
            </ThemedText>{' '}
            · ₹{Math.round(coinBalance * 0.1)} value
          </ThemedText>
        </View>
        <TouchableOpacity
          onPress={() => setActiveSheet('activity')}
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

      <ScrollView
        style={[styles.body, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Card */}
        <HeroCard coinBalance={coinBalance} onWarningPress={() => setActiveSheet('expire')} />

        {/* Quick Stats Strip */}
        <StatsStrip activities={activities} onStatPress={() => setActiveSheet('activity')} />

        {/* Featured Voucher */}
        <View style={styles.sectionHeader}>
          <ThemedText variant="labelStrong" color="textSecondary">
            RECOMMENDED FOR YOU
          </ThemedText>
        </View>
        <FeaturedVoucher onRedeemPress={() => handleVoucherPress(VOUCHERS_CATALOGUE[1])} />

        {/* Catalogue section */}
        <View style={styles.sectionHeaderRow}>
          <ThemedText variant="labelStrong" color="textSecondary">
            REDEMPTION CATALOGUE
          </ThemedText>
          <TouchableOpacity onPress={() => toast.show(`→ Full catalogue · ${VOUCHERS_CATALOGUE.length} items`, 'info')}>
            <ThemedText variant="microStrong" style={{ color: theme.colors.primary }}>
              SEE ALL
            </ThemedText>
          </TouchableOpacity>
        </View>
        <VoucherCatalogue
          coinBalance={coinBalance}
          onVoucherRedeemPress={handleVoucherPress}
          filteredVouchers={VOUCHERS_CATALOGUE}
        />

        {/* Earn More Coins */}
        <View style={styles.sectionHeader}>
          <ThemedText variant="labelStrong" color="textSecondary">
            EARN MORE COINS
          </ThemedText>
        </View>
        <EarnWays onTierPress={() => setActiveSheet('tier')} />

        {/* Recent Activity */}
        <RecentActivity
          activities={activities}
          onSeeAllPress={() => setActiveSheet('activity')}
        />

        {/* Footer Card */}
        <View
          style={[
            styles.footerCard,
            {
              backgroundColor: theme.colors.surface,
              marginHorizontal: theme.spacing.lg,
              borderRadius: theme.radii.cardLg,
              ...theme.shadows.card,
              marginTop: theme.spacing.lg,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => toast.show('→ How LocalCoins work', 'info')}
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
            <HelpCircle size={16} color={theme.palette.steel} />
            <ThemedText variant="bodySmallStrong" color="text" style={styles.footerLinkText}>
              How LocalCoins work
            </ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toast.show('→ Terms & rules', 'info')}
            style={styles.footerLink}
          >
            <FileText size={16} color={theme.palette.steel} />
            <ThemedText variant="bodySmallStrong" color="text" style={styles.footerLinkText}>
              Terms & rules
            </ThemedText>
            <ChevronRight size={16} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Expiring Coins Bottom Sheet */}
      <ExpiringCoinsSheet
        visible={activeSheet === 'expire'}
        onClose={() => setActiveSheet(null)}
        onRedeemVoucher={handleVoucherPress}
      />

      {/* Tier Multipliers Bottom Sheet */}
      <TierMultiplierSheet
        visible={activeSheet === 'tier'}
        onClose={() => setActiveSheet(null)}
      />

      {/* Activity History Full Bottom Sheet */}
      <ActivityHistorySheet
        visible={activeSheet === 'activity'}
        onClose={() => setActiveSheet(null)}
        activities={activities}
      />

      {/* Voucher Redemption Confirmation Modal */}
      <RedeemConfirmModal
        visible={selectedVoucher !== null}
        voucher={selectedVoucher}
        coinBalance={coinBalance}
        onCancel={() => setSelectedVoucher(null)}
        onConfirm={confirmRedeem}
      />

      {/* Insufficient Coins Warning Modal */}
      <InsufficientCoinsModal
        visible={insufficientVoucher !== null}
        voucher={insufficientVoucher}
        coinBalance={coinBalance}
        onClose={() => setInsufficientVoucher(null)}
      />

      {/* Confetti Overlay */}
      {confettiActive && <ConfettiOverlay />}
    </SafeAreaView>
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
    paddingBottom: 40,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  footerCard: {
    padding: 14,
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

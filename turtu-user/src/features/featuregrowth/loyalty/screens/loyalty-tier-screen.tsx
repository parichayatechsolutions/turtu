import { useState } from 'react';
import { StyleSheet, ScrollView, View, Pressable, ActivityIndicator, Share } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { Screen, Row, Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast';

// API queries & mutations
import {
  useGetLoyaltySummaryQuery,
  useStartPlusTrialMutation,
  usePlaceMockOrderMutation,
  useToggleAgentOnlineMutation,
  useResetLoyaltyStatsMutation,
} from '../services/loyalty-api';

// Sub-components
import { LoyaltyHeader } from '../components/loyalty-header';
import { LoyaltyProgressCard } from '../components/loyalty-progress-card';
import { LoyaltyPerksList } from '../components/loyalty-perks-list';
import { LoyaltyNextTierCard } from '../components/loyalty-next-tier-card';
import { LoyaltyPlusBanner } from '../components/loyalty-plus-banner';
import { LoyaltyJourneyCard } from '../components/loyalty-journey-card';
import { LoyaltyBottomLinks } from '../components/loyalty-bottom-links';

// Bottom sheets / Modals
import { LoyaltyRulesSheet } from '../components/loyalty-rules-sheet';
import { LoyaltyPlusSheet } from '../components/loyalty-plus-sheet';
import { LoyaltyNextTierSheet } from '../components/loyalty-next-tier-sheet';
import { LoyaltyLockedPerkModal } from '../components/loyalty-locked-perk-modal';
import { LoyaltyJourneySheet } from '../components/loyalty-journey-sheet';
import type { LoyaltyPerk } from '../types';

export function LoyaltyTierScreen() {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();

  // RTK Queries and Mutations
  const { data, isLoading } = useGetLoyaltySummaryQuery();
  const [startPlusTrial] = useStartPlusTrialMutation();
  const [placeMockOrder] = usePlaceMockOrderMutation();
  const [toggleAgentOnline] = useToggleAgentOnlineMutation();
  const [resetStats] = useResetLoyaltyStatsMutation();

  // Sheet/Modal Visibility states
  const [rulesVisible, setRulesVisible] = useState(false);
  const [plusVisible, setPlusVisible] = useState(false);
  const [nextTierVisible, setNextTierVisible] = useState(false);
  const [journeyVisible, setJourneyVisible] = useState(false);
  const [lockedModalVisible, setLockedModalVisible] = useState(false);
  const [selectedLockedPerk, setSelectedLockedPerk] = useState<LoyaltyPerk | null>(null);

  if (isLoading || !data) {
    return (
      <Screen padding="none" style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.warning} />
        <ThemedText variant="body" color="textSecondary" style={{ marginTop: 12 }}>
          Loading your journey…
        </ThemedText>
      </Screen>
    );
  }

  // Handle active or locked perks click
  const handlePerkPress = (perk: LoyaltyPerk) => {
    if (perk.isLocked) {
      setSelectedLockedPerk(perk);
      setLockedModalVisible(true);
    } else {
      toast.show(`✓ ${perk.name} active`, 'success');
    }
  };

  const handlePerksHeaderPress = () => {
    const tierCapitalized = data.currentTier.charAt(0).toUpperCase() + data.currentTier.slice(1);
    toast.show(`${data.activePerks.length} ${tierCapitalized} perks active · ${data.lockedPerks.length} Platinum perks locked`, 'info');
  };

  // Plus subscription trigger
  const handleConfirmPlus = async () => {
    setPlusVisible(false);
    await startPlusTrial().unwrap();
    toast.show('🎉 Plus trial started · 30 days free', 'success');
  };

  // Mock order simulator trigger
  const handleSimPlaceOrder = async () => {
    const prevOrders = data.totalOrders;
    const res = await placeMockOrder().unwrap();
    toast.show(`🎉 Mock order delivered! (Orders: ${res.totalOrders})`, 'success');
    
    // Check if we hit the Platinum milestone
    if (prevOrders < 75 && res.totalOrders >= 75) {
      setTimeout(() => {
        toast.show('🏆 Congratulations! Platinum Status Unlocked!', 'success');
      }, 1000);
    }
  };

  const handleSimToggleAgent = async () => {
    const res = await toggleAgentOnline().unwrap();
    toast.show(`Agent status: ${res.agentOnline ? 'Online (Priya)' : 'Offline (Support Team)'}`, 'info');
  };

  const handleSimReset = async () => {
    await resetStats().unwrap();
    toast.show('Reset loyalty stats to default Gold status', 'info');
  };

  // Home navigation redirect
  const handleClimbTiersHomeRedirect = () => {
    toast.show('→ Home · Order to climb tiers', 'success');
    // Navigate home, screen remains in backstack
    router.push('/(tabs)' as any);
  };

  const handleShare = async () => {
    try {
      const tierCapitalized = data.currentTier.charAt(0).toUpperCase() + data.currentTier.slice(1);
      await Share.share({
        message: `I just unlocked ${tierCapitalized} Tier on Turtu! Join me and get exclusive perks.`,
        title: 'My Turtu Loyalty Status',
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Screen padding="none" edges={['bottom']} style={{ backgroundColor: theme.colors.background }}>
      {/* Premium Header */}
      <LoyaltyHeader
        theme={theme}
        userName={data.userName}
        memberSince={data.memberSince}
        memberId={data.memberId}
        totalOrders={data.totalOrders}
        totalSavedInPaise={data.totalSavedInPaise}
        coinBoost={data.coinBoost}
        currentTier={data.currentTier}
        onBack={() => router.back()}
        onShare={handleShare}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Tier Roadmap Progress Grid */}
        <LoyaltyProgressCard
          theme={theme}
          totalOrders={data.totalOrders}
          currentTier={data.currentTier}
        />

        {/* Perks list */}
        <LoyaltyPerksList
          theme={theme}
          activePerks={data.activePerks}
          lockedPerks={data.lockedPerks}
          onPerkPress={handlePerkPress}
          tierName={data.currentTier.charAt(0).toUpperCase() + data.currentTier.slice(1)}
          onHeaderPress={handlePerksHeaderPress}
        />

        {/* Next tier target details card */}
        <LoyaltyNextTierCard
          theme={theme}
          totalOrders={data.totalOrders}
          currentTier={data.currentTier}
          nextTierProgressPercent={data.nextTierProgressPercent}
          ordersToNextTier={data.ordersToNextTier}
          onPress={() => setNextTierVisible(true)}
        />

        {/* LocalBites Plus subscription trial prompt */}
        <LoyaltyPlusBanner
          theme={theme}
          isPlusSubscriber={data.isPlusSubscriber}
          plusTrialUsed={data.plusTrialUsed}
          onPress={() => setPlusVisible(true)}
          onCtaPress={() => setPlusVisible(true)}
        />

        {/* Journey history */}
        <LoyaltyJourneyCard
          theme={theme}
          journeySteps={data.journeySteps}
          onPress={() => setJourneyVisible(true)}
        />

        {/* Rules/Guides and quick shopping buttons */}
        <LoyaltyBottomLinks
          theme={theme}
          onRulesPress={() => setRulesVisible(true)}
          onOrderPress={handleClimbTiersHomeRedirect}
        />

      </ScrollView>

      {/* Sheets / Overlays */}
      <LoyaltyRulesSheet
        theme={theme}
        visible={rulesVisible}
        onClose={() => setRulesVisible(false)}
      />

      <LoyaltyPlusSheet
        theme={theme}
        visible={plusVisible}
        plusTrialUsed={data.plusTrialUsed}
        onClose={() => setPlusVisible(false)}
        onConfirm={handleConfirmPlus}
      />

      <LoyaltyNextTierSheet
        theme={theme}
        visible={nextTierVisible}
        totalOrders={data.totalOrders}
        ordersToNextTier={data.ordersToNextTier}
        onClose={() => setNextTierVisible(false)}
        onOrderPress={() => {
          setNextTierVisible(false);
          handleClimbTiersHomeRedirect();
        }}
      />

      <LoyaltyJourneySheet
        theme={theme}
        visible={journeyVisible}
        journeySteps={data.journeySteps}
        onClose={() => setJourneyVisible(false)}
      />

      {/* Modal Dialog */}
      <LoyaltyLockedPerkModal
        theme={theme}
        visible={lockedModalVisible}
        perkName={selectedLockedPerk?.name || ''}
        totalOrders={data.totalOrders}
        ordersToNextTier={data.ordersToNextTier}
        onClose={() => setLockedModalVisible(false)}
        onPlusPress={() => {
          setLockedModalVisible(false);
          setTimeout(() => setPlusVisible(true), 300);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
});

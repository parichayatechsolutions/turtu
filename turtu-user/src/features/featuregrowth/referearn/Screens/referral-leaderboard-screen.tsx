import { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Pressable, Share } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { useToast } from '@/components/ui/toast';
import { Icon, Users, MapPin, Calendar, CalendarDays, Hourglass, Star, ChevronRight } from '@/icons';

import { useGetLeaderboardQuery, useGetTopReferrerProfileQuery } from '../services/leaderboard-api';
import type { LeaderboardFilterScope, LeaderboardFilterPeriod } from '../types/leaderboard';

import { LeaderboardHero } from '../Components/leaderboard-hero';
import { LeaderboardStatsCard } from '../Components/leaderboard-stats-card';
import { LeaderboardPodium } from '../Components/leaderboard-podium';
import { LeaderboardList } from '../Components/leaderboard-list';
import { TierExplainerSheet, ProfilePreviewSheet } from '../Components/leaderboard-sheets';
import { StickyShareCta } from '../Components/sticky-share-cta';
import { LeaderboardShimmer } from '../Components/leaderboard-shimmer';

export function ReferralLeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const toast = useToast();

  const [scope, setScope] = useState<LeaderboardFilterScope>('city');
  const [period, setPeriod] = useState<LeaderboardFilterPeriod>('week');

  const [tierSheetVisible, setTierSheetVisible] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);

  const { data: leaderboardResponse, isLoading, isFetching } = useGetLeaderboardQuery({ scope, period });
  const { data: profileResponse } = useGetTopReferrerProfileQuery(profileId ?? '', { skip: !profileId });

  const handleShare = useCallback(async () => {
    const rank = leaderboardResponse?.userStats.currentRank ?? 0;
    try {
      await Share.share({
        message: `I'm currently ranked #${rank} on the LocalBites referral leaderboard! Use my code to get ₹100 off your first order!`,
      });
    } catch (e) {
      // ignore
    }
  }, [leaderboardResponse]);

  const handlePeriodChange = (p: LeaderboardFilterPeriod) => {
    setPeriod(p);
    const label = p === 'week' ? 'This week' : p === 'month' ? 'This month' : 'All time';
    toast.show(`Filtering by ${label}`, 'success');
  };

  const handleScopeChange = (s: LeaderboardFilterScope) => {
    setScope(s);
    if (s === 'city') {
      toast.show('Bengaluru leaderboard · #847 of 23,400', 'success');
    } else if (s === 'india') {
      toast.show('🇮🇳 India leaderboard · #18,294 of 1.2M', 'success');
    }
  };

  return (
    <View style={styles.container}>
      <LeaderboardHero 
        stats={leaderboardResponse?.userStats} 
        onSharePress={handleShare}
      />

      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <LeaderboardStatsCard 
          stats={leaderboardResponse?.userStats} 
          onTierPress={() => setTierSheetVisible(true)}
        />

        {/* Toggles */}
        <View style={styles.togglesRow}>
          <View style={[styles.toggleSet, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
            {(['week', 'month', 'alltime'] as LeaderboardFilterPeriod[]).map((p) => {
              const isActive = period === p;
              const emoji = p === 'week' ? '📅' : p === 'month' ? '📆' : '⏳';
              const label = p === 'week' ? 'This week' : p === 'month' ? 'This month' : 'All time';
              return (
                <Pressable
                  key={p}
                  onPress={() => handlePeriodChange(p)}
                  style={[
                    styles.togglePill,
                    isActive && [
                      styles.togglePillSelected, 
                      { backgroundColor: theme.palette.gold }
                    ]
                  ]}
                >
                  <ThemedText style={[
                    styles.toggleText,
                    isActive && { color: theme.palette.midnight }
                  ]}>
                    {emoji} {label}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
          <View style={[styles.toggleSet, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
            {(['friends', 'city', 'india'] as LeaderboardFilterScope[]).map((s) => {
              const isActive = scope === s;
              const isIndia = s === 'india';
              const IconComponent = s === 'friends' ? Users : MapPin;
              const label = s === 'friends' ? 'Friends' : s === 'city' ? 'Bengaluru' : 'India';
              
              return (
                <Pressable
                  key={s}
                  onPress={() => handleScopeChange(s)}
                  style={[
                    styles.togglePill,
                    isActive && [styles.togglePillSelected, { backgroundColor: theme.palette.midnight }]
                  ]}
                >
                  {!isIndia && (
                    <Icon icon={IconComponent} size="xs" color={isActive ? "white" : "textSecondary"} style={{ marginRight: 4 }} />
                  )}
                  {isIndia && !isActive && (
                    <ThemedText style={[styles.toggleText, { fontSize: 9, color: theme.palette.slate }]}>IN </ThemedText>
                  )}
                  {isIndia && isActive && (
                    <ThemedText style={[styles.toggleText, { color: 'white', fontSize: 9 }]}>IN </ThemedText>
                  )}
                  <ThemedText style={[
                    styles.toggleText,
                    isActive && { color: 'white' }
                  ]}>
                    {label}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {isLoading || isFetching ? (
          <View style={styles.loader}>
            <LeaderboardShimmer />
          </View>
        ) : (
          <>
            <LeaderboardPodium 
              entries={leaderboardResponse?.items ?? []} 
              onPressProfile={setProfileId}
            />

            <LeaderboardList 
              entries={leaderboardResponse?.items ?? []} 
              onPressProfile={setProfileId}
            />

            <Pressable 
              style={[styles.tierExplainCard, { backgroundColor: theme.colors.surface }]}
              onPress={() => setTierSheetVisible(true)}
            >
              <View style={styles.tierExplainRow}>
                <View style={[styles.tierExplainIcon, { backgroundColor: theme.palette.midnight }]}>
                  <Icon icon={Star} color="warning" size="sm" />
                </View>
                <View style={styles.tierExplainInfo}>
                  <ThemedText style={styles.tierExplainTitle} color="text">How referrer tiers work</ThemedText>
                  <ThemedText style={styles.tierExplainSub} color="textSecondary">
                    Bronze 1-4 · Silver 5-9 · Gold 10-24 · <ThemedText variant="captionStrong" color="text">Platinum 25+</ThemedText> — bigger rewards as you climb
                  </ThemedText>
                </View>
                <Icon icon={ChevronRight} color="textSecondary" size="sm" />
              </View>
            </Pressable>
          </>
        )}
      </ScrollView>

      <StickyShareCta onPress={handleShare} />

      <TierExplainerSheet 
        visible={tierSheetVisible} 
        onClose={() => setTierSheetVisible(false)} 
      />

      <ProfilePreviewSheet 
        visible={!!profileId} 
        onClose={() => setProfileId(null)}
        profile={profileResponse ?? null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContainer: {
    flex: 1,
    zIndex: 2,
    elevation: 2,
  },
  togglesRow: {
    marginHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  toggleSet: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 100,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    gap: 6,
  },
  togglePill: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  togglePillSelected: {
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  toggleText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#5C8198',
  },
  loader: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierExplainCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    padding: 14,
    elevation: 2,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  tierExplainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tierExplainIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierExplainInfo: {
    flex: 1,
  },
  tierExplainTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  tierExplainSub: {
    fontSize: 11,
    color: '#5C8198',
    marginTop: 2,
    lineHeight: 14,
  },
});

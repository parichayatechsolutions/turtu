import { View, StyleSheet, Pressable, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, fontFamilies } from '@/theme';
import { Icon, X, ChevronRight, Zap } from '@/icons';
import type { TopReferrerProfile } from '../types/leaderboard';

interface SheetProps {
  visible: boolean;
  onClose: () => void;
}

interface TierExplainerSheetProps extends SheetProps {}

export function TierExplainerSheet({ visible, onClose }: TierExplainerSheetProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={[StyleSheet.absoluteFillObject, { backgroundColor: theme.colors.backdrop }]} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
          <View style={[styles.handle, { backgroundColor: theme.palette.mist }]} />
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.titleWrap}>
                <ThemedText variant="h2" style={styles.title}>Referrer tiers</ThemedText>
                <ThemedText variant="small" color="textSecondary">Climb to unlock bigger rewards</ThemedText>
              </View>
              <Pressable style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </View>

            <View style={styles.tierCards}>
              {[
                { tier: 'Bronze', icon: '🥉', range: '1-4 referrals', bonus: '₹100 each', colors: ['#C9A87C', '#8B7355'] as const, isCurrent: false },
                { tier: 'Silver', icon: '🥈', range: '5-9 referrals', bonus: '₹100 + 50 coins each', colors: ['#B8C0CC', '#7B8694'] as const, isCurrent: true },
                { tier: 'Gold', icon: '🥇', range: '10-24 referrals', bonus: '₹120 + 75 coins each', colors: [theme.palette.amber, theme.palette.gold] as const, isCurrent: false },
                { tier: 'Platinum', icon: '💎', range: '25+ referrals', bonus: '₹150 + 100 coins + monthly bonus', colors: ['#E0E0E0', '#7B8694'] as const, isCurrent: false },
              ].map((t) => (
                <View 
                  key={t.tier} 
                  style={[
                    styles.tierCardRow, 
                    { backgroundColor: theme.palette.paper, borderColor: theme.palette.mist },
                    t.isCurrent && { backgroundColor: theme.palette.frost, borderColor: theme.palette.forest }
                  ]}
                >
                  <LinearGradient colors={t.colors} style={styles.tierIcon}>
                    <ThemedText style={{ fontSize: 22 }}>{t.icon}</ThemedText>
                  </LinearGradient>
                  <View style={styles.tierInfo}>
                    <View style={styles.tierNameRow}>
                      <ThemedText style={styles.tierName}>{t.tier}</ThemedText>
                      {t.isCurrent && (
                        <View style={[styles.currentPill, { backgroundColor: theme.palette.forest }]}>
                          <ThemedText style={styles.currentPillText} color="textOnDark">YOU'RE HERE</ThemedText>
                        </View>
                      )}
                    </View>
                    <ThemedText style={styles.tierRange} color="textSecondary">
                      <ThemedText style={{ fontWeight: '700' }} color="textSecondary">{t.range}</ThemedText> · {t.bonus}
                    </ThemedText>
                  </View>
                </View>
              ))}
            </View>

            <View style={[styles.progressTip, { backgroundColor: theme.palette.paper }]}>
              <ThemedText style={styles.progressTipText} color="textSecondary">
                <ThemedText variant="captionStrong" color="text">5 referrals to Gold</ThemedText> — invite 5 more friends to upgrade your rate from ₹100 to ₹120 per friend.
              </ThemedText>
            </View>

            <Pressable style={[styles.gotItBtn, { backgroundColor: theme.palette.midnight, shadowColor: theme.palette.midnight }]} onPress={onClose}>
              <ThemedText style={styles.gotItBtnText} color="textOnDark">GOT IT</ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

interface ProfilePreviewSheetProps extends SheetProps {
  profile: TopReferrerProfile | null;
}

export function ProfilePreviewSheet({ visible, onClose, profile }: ProfilePreviewSheetProps) {
  const theme = useTheme();

  if (!profile) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={[StyleSheet.absoluteFillObject, { backgroundColor: theme.colors.backdrop }]} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
          <View style={[styles.handle, { backgroundColor: theme.palette.mist }]} />
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.titleWrap}>
                <ThemedText variant="h2" style={styles.title}>Top referrer</ThemedText>
                <ThemedText variant="small" color="textSecondary">Champion of the board</ThemedText>
              </View>
              <Pressable style={[styles.closeBtn, { backgroundColor: theme.colors.surfaceMuted }]} onPress={onClose}>
                <Icon icon={X} size="sm" color="textSecondary" />
              </Pressable>
            </View>

            <LinearGradient
              colors={[theme.palette.amber, theme.palette.gold]}
              style={styles.profileHero}
            >
              <View style={[styles.profileAvatar, { borderColor: 'white' }]}>
                <ThemedText style={styles.profileAvatarText} color="textOnDark">{profile.user.avatarInitials}</ThemedText>
              </View>
              <ThemedText style={styles.profileName} color="text">{profile.user.name}</ThemedText>
              <ThemedText style={styles.profileSince}>{profile.sinceMessage}</ThemedText>
            </LinearGradient>

            <View style={styles.profileStats}>
              <View style={[styles.profileStatCell, { backgroundColor: theme.palette.paper }]}>
                <ThemedText style={styles.profileStatNum} color="warning">{profile.stats.totalReferrals}</ThemedText>
                <ThemedText variant="captionStrong" style={styles.profileStatLabel} color="warning">REFERRALS</ThemedText>
              </View>
              <View style={[styles.profileStatCell, { backgroundColor: theme.palette.paper }]}>
                <ThemedText style={styles.profileStatNum} color="primary">₹{profile.stats.earnedInPaise / 100}</ThemedText>
                <ThemedText variant="captionStrong" style={styles.profileStatLabel} color="primary">EARNED</ThemedText>
              </View>
              <View style={[styles.profileStatCell, { backgroundColor: theme.palette.paper }]}>
                <ThemedText style={styles.profileStatNum} color="warning">🔥 {profile.stats.weekStreak ?? 0}</ThemedText>
                <ThemedText variant="captionStrong" style={styles.profileStatLabel} color="warning">WEEK STREAK </ThemedText>
              </View>
            </View>

            <ThemedText style={styles.profileNarrative} color="textSecondary">
              {profile.narrativeHtml.replace(/<[^>]*>?/gm, '')}
            </ThemedText>

            <Pressable style={[styles.challengeBtn, { backgroundColor: theme.palette.midnight }]}>
              <Icon icon={Zap} color="white" size="sm" />
              <ThemedText style={styles.challengeBtnText} color="textOnDark">Challenge to a referral race</ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '88%',
    elevation: 20,
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    letterSpacing: -0.2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierCards: {
    gap: 8,
  },
  tierCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 12,
  },
  tierIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierInfo: {
    flex: 1,
  },
  tierNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  tierName: {
    fontFamily: 'Fraunces_500Medium',
    fontSize: 15,
    fontWeight: '500',
  },
  currentPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  currentPillText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  tierRange: {
    fontFamily: 'JetBrains Mono',
    fontSize: 11,
  },
  progressTip: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  progressTipText: {
    fontSize: 11.5,
    lineHeight: 18,
  },
  gotItBtn: {
    marginTop: 14,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  gotItBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  profileHero: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 14,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  profileAvatarText: {
    fontFamily: fontFamilies.display,
    fontSize: 32,
    fontWeight: '600',
  },
  profileName: {
    fontFamily: fontFamilies.display,
    fontSize: 20,
    fontWeight: '600',
    color: '#0A1D2F',
    letterSpacing: -0.4,
  },
  profileSince: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(10,29,47,0.75)',
    marginTop: 3,
  },
  profileStats: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 14,
  },
  profileStatCell: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  profileStatNum: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 20,
    fontWeight: '600',
  },
  profileStatLabel: {
    fontSize: 9,
    marginTop: 4,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  profileNarrative: {
    fontSize: 11.5,
    lineHeight: 18,
    marginBottom: 14,
  },
  challengeBtn: {
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom:-20
  },
  challengeBtnText: {
    textTransform: 'uppercase',
    fontWeight: '700',
    fontSize: 12.5,
    letterSpacing: 0.6,
  },
});

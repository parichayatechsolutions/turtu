import { useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectFriends, selectInvitedCount } from '@/features/featuregrowth/Store/Selectors';
import { claimPayout } from '@/features/featuregrowth/Store/ReferEarnSlice';
import { type Friend } from '@/features/featuregrowth/Types';
import { useNewJoinAnimation, usePulseRingAnimation } from '@/theme/animations';

interface FriendsListProps {
  onClaimSuccess: () => void;
  onFriendDetailsPress: (name: string) => void;
}

export function FriendsList({
  onClaimSuccess,
  onFriendDetailsPress,
}: FriendsListProps) {
  const theme = useTheme();
  const friends = useAppSelector(selectFriends);
  const invitedCount = useAppSelector(selectInvitedCount);

  return (
    <View style={styles.container}>
      <ThemedText
        variant="labelStrong"
        color="textSecondary"
        style={styles.sectionTitle}
      >
        FRIENDS INVITED · {invitedCount} PEOPLE
      </ThemedText>

      <View style={styles.listContainer}>
        {friends.map((friend) => (
          <FriendCard
            key={friend.id}
            friend={friend}
            onClaimSuccess={onClaimSuccess}
            onPress={() => onFriendDetailsPress(friend.name)}
          />
        ))}
      </View>
    </View>
  );
}

interface FriendCardProps {
  friend: Friend;
  onClaimSuccess: () => void;
  onPress: () => void;
}

function FriendCard({ friend, onClaimSuccess, onPress }: FriendCardProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  // Animation for Neha B. when she first joins
  const isNew = friend.id === 'new_neha';
  const joinAnim = useNewJoinAnimation();
  const pulse = usePulseRingAnimation();

  useEffect(() => {
    if (isNew) {
      joinAnim.start();
    }
    if (friend.status === 'ready') {
      pulse.start();
    }
  }, [friend.status, isNew]);

  // Determine avatar colors based on name / class
  let avatarGrad: [string, string] = [theme.palette.codBg, theme.palette.codText]; // Priya
  let textOnAvatar: string = theme.palette.white;

  if (friend.avatarClass === 'rohan') {
    avatarGrad = [theme.palette.steel, theme.palette.midnight];
  } else if (friend.avatarClass === 'aditi') {
    avatarGrad = [theme.palette.amber, theme.palette.gold];
    textOnAvatar = theme.palette.midnight;
  } else if (friend.avatarClass === 'vikram') {
    avatarGrad = [theme.palette.upiBg, theme.palette.upiText];
  } else if (friend.avatarClass === 'meera') {
    avatarGrad = [theme.palette.sage, theme.palette.forest];
  } else if (friend.avatarClass === 'new') {
    avatarGrad = [theme.palette.bgCookies, theme.palette.gold];
    textOnAvatar = theme.palette.midnight;
  }

  // Claim Button Handler
  const handleClaim = () => {
    dispatch(claimPayout(friend.id));
    onClaimSuccess();
  };

  const CardWrapper = isNew ? Animated.View : View;
  const wrapperStyle = isNew ? joinAnim.animatedStyle : undefined;

  return (
    <CardWrapper style={wrapperStyle}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={friend.status !== 'ready' ? onPress : undefined}
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            ...theme.shadows.card,
          },
        ]}
      >
        {/* Avatar */}
        <LinearGradient
          colors={avatarGrad}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatar}
        >
          <ThemedText
            variant="h3"
            style={{
              fontFamily: 'Fraunces_600SemiBold',
              color: textOnAvatar,
              fontSize: 16,
            }}
          >
            {friend.avatar}
          </ThemedText>
        </LinearGradient>

        {/* Info */}
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <ThemedText variant="bodySmallStrong" color="text">
              {friend.name}
            </ThemedText>

            {/* Status Pill */}
            <View
              style={[
                styles.statusPill,
                friend.status === 'paid' && {
                  backgroundColor: theme.colors.successSurface,
                },
                friend.status === 'pending' && {
                  backgroundColor: theme.colors.warningSurface,
                },
                friend.status === 'invited' && {
                  backgroundColor: theme.colors.surfaceMuted,
                },
                friend.status === 'ready' && {
                  backgroundColor: theme.colors.primary,
                },
              ]}
            >
              {friend.status === 'ready' && (
                <Animated.View
                  style={[
                    styles.readyPulseRing,
                    pulse.animatedStyle,
                    { borderColor: theme.colors.primary },
                  ]}
                />
              )}
              <ThemedText
                variant="microStrong"
                style={[
                  friend.status === 'paid' && { color: theme.palette.pine },
                  friend.status === 'pending' && { color: theme.palette.gold },
                  friend.status === 'invited' && { color: theme.colors.textMuted },
                  friend.status === 'ready' && { color: theme.palette.white },
                  { fontSize: 8.5 },
                ]}
              >
                {friend.status === 'paid' && 'PAID OUT'}
                {friend.status === 'pending' && 'FIRST ORDER'}
                {friend.status === 'invited' && 'INVITE SENT'}
                {friend.status === 'ready' && 'READY · CLAIM'}
              </ThemedText>
            </View>
          </View>

          <ThemedText
            variant="micro"
            color="textSecondary"
            style={{
              fontFamily: 'JetBrainsMono_500Medium',
              letterSpacing: 0.2,
              marginTop: 2,
            }}
          >
            {friend.meta}
          </ThemedText>
        </View>

        {/* Action Amount */}
        {friend.status === 'ready' ? (
          <TouchableOpacity
            onPress={handleClaim}
            activeOpacity={0.8}
            style={[
              styles.claimBtn,
              {
                backgroundColor: theme.colors.primary,
                ...theme.shadows.green,
              },
            ]}
          >
            <ThemedText
              variant="microStrong"
              style={{ color: theme.palette.white, fontSize: 10 }}
            >
              CLAIM ₹100
            </ThemedText>
          </TouchableOpacity>
        ) : (
          <ThemedText
            variant="bodySmallStrong"
            style={[
              styles.amountText,
              friend.amountClass === 'paid' && { color: theme.colors.success },
              friend.amountClass === 'pending' && { color: theme.colors.warning },
              friend.amountClass === 'invited' && { color: theme.colors.textMuted },
            ]}
          >
            {friend.amountText}
          </ThemedText>
        )}
      </TouchableOpacity>
    </CardWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 10.5,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  listContainer: {
    marginHorizontal: 16,
    gap: 8,
  },
  card: {
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
    marginRight: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    position: 'relative',
  },
  readyPulseRing: {
    position: 'absolute',
    left: -4,
    top: -4,
    right: -4,
    bottom: -4,
    borderRadius: 8,
    borderWidth: 2,
  },
  claimBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
  },
  amountText: {
    fontFamily: 'Fraunces_600SemiBold',
    fontSize: 15,
  },
});

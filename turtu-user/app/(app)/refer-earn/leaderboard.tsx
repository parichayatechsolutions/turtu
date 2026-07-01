import { Stack } from 'expo-router';
import { ReferralLeaderboardScreen } from '@/features/featuregrowth/referearn/Screens/referral-leaderboard-screen';

export default function LeaderboardRoute() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ReferralLeaderboardScreen />
    </>
  );
}

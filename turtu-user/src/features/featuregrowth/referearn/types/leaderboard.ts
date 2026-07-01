export type LeaderboardTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export type LeaderboardUser = {
  id: string;
  name: string;
  avatarInitials: string;
  avatarColorClass: string;
};

export type LeaderboardEntry = {
  id: string;
  rank: number;
  user: LeaderboardUser;
  referrals: number;
  earnedInPaise: number;
  tier: LeaderboardTier;
  isCurrentUser: boolean;
  joinDate?: string;
};

export type LeaderboardStats = {
  currentRank: number;
  totalReferrals: number;
  earnedInPaise: number;
  tier: LeaderboardTier;
  contextMessage: string;
  weekStreak?: number;
};

export type LeaderboardFilterScope = 'friends' | 'city' | 'india';
export type LeaderboardFilterPeriod = 'week' | 'month' | 'alltime';

export type GetLeaderboardArgs = {
  scope: LeaderboardFilterScope;
  period: LeaderboardFilterPeriod;
};

export type GetLeaderboardResponse = {
  items: LeaderboardEntry[];
  userStats: LeaderboardStats;
  scope: LeaderboardFilterScope;
  period: LeaderboardFilterPeriod;
};

export type TopReferrerProfile = {
  user: LeaderboardUser;
  stats: LeaderboardStats;
  narrativeHtml: string;
  sinceMessage: string;
};

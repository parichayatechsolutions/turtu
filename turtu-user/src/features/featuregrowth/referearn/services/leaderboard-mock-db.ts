import type { LeaderboardEntry, LeaderboardStats, TopReferrerProfile, LeaderboardFilterScope, LeaderboardFilterPeriod } from '../types/leaderboard';

const mockUsers = [
  { id: 'u1', name: 'Karthik R.', avatarInitials: 'K', avatarColorClass: 'av-karthik' },
  { id: 'u2', name: 'Neha B.', avatarInitials: 'N', avatarColorClass: 'av-neha' },
  { id: 'u3', name: 'Sanjay V.', avatarInitials: 'S', avatarColorClass: 'av-sanjay' },
  { id: 'u4', name: 'Arjun S.', avatarInitials: 'A', avatarColorClass: 'av-arjun' },
  { id: 'u5', name: 'Riya G.', avatarInitials: 'R', avatarColorClass: 'av-riya' },
  { id: 'u6', name: 'Tanvi K.', avatarInitials: 'T', avatarColorClass: 'av-tanvi' },
  { id: 'u7', name: 'Akash D.', avatarInitials: 'A', avatarColorClass: 'av-akash' },
  { id: 'u8', name: 'Pooja N.', avatarInitials: 'P', avatarColorClass: 'av-pooja' },
];

export const generateLeaderboard = (scope: LeaderboardFilterScope, period: LeaderboardFilterPeriod) => {
  const scopeOffset = scope === 'friends' ? 0 : scope === 'city' ? 2 : 4;
  const periodOffset = period === 'alltime' ? 0 : period === 'month' ? 1 : 3;
  const offset = (scopeOffset + periodOffset) % mockUsers.length;

  // Create a shifted copy of the users array
  let shiftedUsers = [...mockUsers.slice(offset), ...mockUsers.slice(0, offset)];
  
  // Ensure 'u4' (Arjun) is always at index 3, and remove any other occurrence of 'u4'
  shiftedUsers = shiftedUsers.filter(u => u.id !== 'u4');
  shiftedUsers.splice(3, 0, mockUsers.find(u => u.id === 'u4')!);

  const entries = shiftedUsers.map((user, index) => {
    const baseRefs = period === 'alltime' ? 25 : period === 'month' ? 10 : 4;
    const referrals = Math.max(1, baseRefs - Math.floor(index * 1.5));
    const tier: 'bronze' | 'silver' | 'gold' = referrals >= 10 ? 'gold' : referrals >= 5 ? 'silver' : 'bronze';
    
    return {
      id: user.id,
      user,
      rank: index + 1,
      referrals,
      earnedInPaise: referrals * 10000,
      tier,
      isCurrentUser: index === 3,
      joinDate: 'Jan 2024'
    };
  });

  const currentUserEntry = entries.find(e => e.isCurrentUser) || entries[3];

  let realisticRank = currentUserEntry.rank;
  let contextMessage = '';

  if (scope === 'friends') {
    contextMessage = `of <strong>8 friends</strong> · Top ${Math.round((realisticRank / 8) * 100)}%`;
  } else if (scope === 'city') {
    realisticRank = currentUserEntry.rank === 4 ? 847 : currentUserEntry.rank * 211;
    contextMessage = `of <strong>23,400 in Bengaluru</strong> · Top ${Math.max(1, Math.round((realisticRank / 23400) * 100))}%`;
  } else if (scope === 'india') {
    realisticRank = currentUserEntry.rank === 4 ? 18294 : currentUserEntry.rank * 4573;
    contextMessage = `of <strong>1.2M across India</strong> · Top ${Math.max(1, Math.round((realisticRank / 1200000) * 100))}%`;
  }
  
  // Update the ranks of everyone not on the podium
  const rankOffset = realisticRank - currentUserEntry.rank;
  entries.forEach((entry, index) => {
    if (index >= 3) {
      entry.rank = entry.rank + rankOffset;
    }
  });

  return {
    period,
    scope,
    items: entries,
    userStats: {
      totalReferrals: currentUserEntry.referrals,
      earnedInPaise: currentUserEntry.earnedInPaise,
      tier: currentUserEntry.tier,
      currentRank: realisticRank,
      contextMessage,
    }
  };
};

export const leaderboardMockDb = {
  getLeaderboard: (scope: LeaderboardFilterScope, period: LeaderboardFilterPeriod) => {
    return generateLeaderboard(scope, period);
  },

  getTopReferrerProfile: (userId: string): TopReferrerProfile => {
    const user = mockUsers.find(u => u.id === userId) || mockUsers[0];
    
    // Generate some deterministic mock stats based on user ID
    const numId = parseInt(user.id.replace('u', '')) || 1;
    const referrals = Math.max(2, 15 - numId);
    const tier = referrals >= 10 ? 'gold' : referrals >= 5 ? 'silver' : 'bronze';

    return {
      user,
      stats: {
        currentRank: numId,
        totalReferrals: referrals,
        earnedInPaise: referrals * 10000,
        tier,
        contextMessage: `Top ${numId}%`,
        weekStreak: Math.max(1, 10 - numId),
      },
      sinceMessage: `🥇 #${numId} in your friends · joined Nov 2023`,
      narrativeHtml: `<strong>${user.name.split(' ')[0]}</strong> has been crushing it · 3 successful referrals just this month. Their friends order most often from <strong class="forest">Meghana Foods</strong> and <strong class="forest">Magnolia Bakery</strong>.`,
    };
  },
};

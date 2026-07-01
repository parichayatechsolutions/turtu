export type LoyaltyPerk = {
  id: string;
  name: string;
  desc: string;
  icon: string;
  isActive: boolean;
  isLocked: boolean;
  tag?: string;
  extraInfo?: string;
};

export type LoyaltyJourneyStep = {
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  title: string;
  dateStr: string;
  orderNumber: number;
  description: string;
};

export type LoyaltySummary = {
  userName: string;
  memberSince: string;
  memberId: string;
  totalOrders: number;
  totalSavedInPaise: number;
  coinBoost: number;
  currentTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  nextTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  ordersToNextTier: number;
  nextTierProgressPercent: number;
  activePerks: LoyaltyPerk[];
  lockedPerks: LoyaltyPerk[];
  journeySteps: LoyaltyJourneyStep[];
  isPlusSubscriber: boolean;
  plusTrialUsed: boolean;
  agentOnline: boolean;
};

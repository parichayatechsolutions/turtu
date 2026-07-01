import type { LoyaltySummary, LoyaltyPerk, LoyaltyJourneyStep } from '../types';

// In-memory loyalty state
class LoyaltyMockDb {
  private totalOrders = 47;
  private totalSavedInPaise = 34200; // ₹342.00
  private isPlusSubscriber = false;
  private plusTrialUsed = false;
  private agentOnline = true;

  // Initial constant values
  private userName = 'Arjun S.';
  private memberSince = 'Jan 2024';
  private memberId = 'LB-839224';

  public getSummary(): LoyaltySummary {
    const currentTier = this.calculateTier(this.totalOrders);
    const isPlatinumUnlocked = currentTier === 'platinum' || this.isPlusSubscriber;

    // Active perks
    const activePerks: LoyaltyPerk[] = [
      {
        id: 'boost',
        name: '1.5× LocalCoins boost',
        desc: isPlatinumUnlocked
          ? 'Upgrade to Platinum 2× active'
          : 'Earn 7.5 coins per ₹100 spent · upgraded from Silver\'s 6.25',
        icon: '⚡',
        isActive: !this.isPlusSubscriber,
        isLocked: false,
        tag: 'ACTIVE',
      },
      {
        id: 'delivery',
        name: 'Free delivery on ₹299+',
        desc: `Down from ₹399 at Silver · saved ₹290 this month`,
        icon: '🚚',
        isActive: !this.isPlusSubscriber,
        isLocked: false,
        tag: 'ACTIVE',
      },
      {
        id: 'early',
        name: 'Early access to offers',
        desc: '24-hour head start on flash sales and new restaurants',
        icon: '⏰',
        isActive: true,
        isLocked: false,
        tag: 'ACTIVE',
      },
      {
        id: 'agent',
        name: 'Dedicated chat agent',
        desc: this.agentOnline
          ? 'Skip the queue · Priya handles your tickets in <2 min'
          : 'Support team is here to help.',
        icon: '💬',
        isActive: true,
        isLocked: false,
        tag: 'ACTIVE',
      },
      {
        id: 'birthday',
        name: 'Birthday treat',
        desc: '₹150 off in your birthday month · auto-applied',
        icon: '🎂',
        isActive: true,
        isLocked: false,
        tag: 'ACTIVE',
      },
    ];

    // Locked perks or Plus sub active perks
    const lockedPerks: LoyaltyPerk[] = [
      {
        id: 'locked-unlimited',
        name: 'Unlimited free delivery',
        desc: 'No minimum order · all verticals · unlock at 75 orders',
        icon: '🚀',
        isActive: isPlatinumUnlocked,
        isLocked: !isPlatinumUnlocked,
        tag: 'PLATINUM',
      },
      {
        id: 'locked-whiteglove',
        name: 'White-glove support',
        desc: '24/7 priority phone line · personalised concierge',
        icon: '👑',
        isActive: isPlatinumUnlocked,
        isLocked: !isPlatinumUnlocked,
        tag: 'PLATINUM',
      },
    ];

    // Journey steps
    const journeySteps: LoyaltyJourneyStep[] = [
      {
        tier: 'bronze',
        title: 'Bronze · joined',
        dateStr: '14 JAN 2024 · ORDER #1',
        orderNumber: 1,
        description: 'First order · welcome bonus 100 coins',
      },
      {
        tier: 'silver',
        title: 'Silver · 5 months later',
        dateStr: '22 JUN 2024 · ORDER #10',
        orderNumber: 10,
        description: 'Free delivery on ₹399+ unlocked · 1.25× coins boost · saved ₹148 across Silver months',
      },
      {
        tier: 'gold',
        title: 'Gold · current',
        dateStr: '04 DEC 2024 · ORDER #25',
        orderNumber: 25,
        description: 'Free delivery on ₹299+ · 1.5× coins · early access · dedicated chat agent · saved ₹342 lifetime',
      },
    ];

    if (currentTier === 'platinum') {
      journeySteps.push({
        tier: 'platinum',
        title: 'Platinum · current',
        dateStr: 'TODAY · ORDER #75',
        orderNumber: 75,
        description: 'Unlimited free delivery unlocked · 2× coins boost · white-glove support active!',
      });
    }

    const coinBoost = isPlatinumUnlocked ? 2.0 : 1.5;
    const ordersToNextTier = Math.max(0, 75 - this.totalOrders);
    
    // Progress calculation for the Gold -> Platinum segment (which spans 50 orders: 25 to 75)
    // Completed orders in Gold segment = totalOrders - 25
    const goldProgress = Math.max(0, this.totalOrders - 25);
    const nextTierProgressPercent = currentTier === 'platinum' ? 100 : Math.min(100, Math.round((goldProgress / 50) * 100));

    return {
      userName: this.userName,
      memberSince: this.memberSince,
      memberId: this.memberId,
      totalOrders: this.totalOrders,
      totalSavedInPaise: this.totalSavedInPaise,
      coinBoost,
      currentTier,
      nextTier: 'platinum',
      ordersToNextTier,
      nextTierProgressPercent,
      activePerks: activePerks.filter(p => !p.isLocked),
      lockedPerks: lockedPerks.filter(p => p.isLocked),
      journeySteps,
      isPlusSubscriber: this.isPlusSubscriber,
      plusTrialUsed: this.plusTrialUsed,
      agentOnline: this.agentOnline,
    };
  }

  public placeMockOrder(): void {
    this.totalOrders += 1;
    // Add ₹45 savings for each mock order
    this.totalSavedInPaise += 4500;
  }

  public startPlusTrial(): void {
    this.isPlusSubscriber = true;
    this.plusTrialUsed = true;
  }

  public toggleAgentOnline(): void {
    this.agentOnline = !this.agentOnline;
  }

  public resetStats(): void {
    this.totalOrders = 47;
    this.totalSavedInPaise = 34200;
    this.isPlusSubscriber = false;
    this.agentOnline = true;
  }

  private calculateTier(orders: number): 'bronze' | 'silver' | 'gold' | 'platinum' {
    if (orders >= 75) return 'platinum';
    if (orders >= 25) return 'gold';
    if (orders >= 10) return 'silver';
    return 'bronze';
  }
}

export const loyaltyMockDb = new LoyaltyMockDb();

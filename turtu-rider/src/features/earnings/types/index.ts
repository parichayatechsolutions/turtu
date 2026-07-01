export type EarningsPeriod = 'today' | 'week' | 'lifetime';

export type ChartDataPoint = {
  label: string;
  value: number;
};

export type EarningsSummary = {
  amountInPaise: number;
  amountLabel: string; // e.g. "2.4L" or "1,308"
  deltaLabel: string;
  subLabel: string;
  chartData: ChartDataPoint[];
  peakIndex: number;
  todayIndex: number; // useful for styling today's bar
};

export type PerformanceMetrics = {
  completedOrders: string;
  acceptanceRate: string; // e.g. "94%"
  onTimeRate: string; // e.g. "97%"
  distanceRidden: string; // e.g. "48 km"
};

export type CustomerRatingTag = {
  tag: string;
  count: number;
};

export type RatingsSummary = {
  fromCustomers: number;
  fromCustomersCount: number;
  givenToCustomers: number;
  givenToCustomersCount: number;
  starDistribution: { stars: string; percentage: number }[];
  topTags: CustomerRatingTag[];
};

export type StatementStatus = 'paid' | 'current';

export type WeeklyStatement = {
  id: string;
  weekLabel: string; // e.g. "19 May - 25 May"
  metaLabel: string; // e.g. "This week · 23 trips so far"
  amountInPaise: number;
  amountLabel: string; // e.g. "₹1,308"
  status: StatementStatus;
};

export type EarningsResponse = {
  hasCompletedFirstTrip: boolean;
  availableBalanceInPaise: number;
  availableBalanceLabel: string;
  summary: Record<EarningsPeriod, EarningsSummary>;
  metrics: Record<EarningsPeriod, PerformanceMetrics>;
};

export type WithdrawalStatus = 'ready' | 'cooldown' | 'pending';

export type WithdrawalState = {
  balanceInPaise: number;
  minAmountInPaise: number;
  maxAmountInPaise: number;
  destinationName: string;
  destinationAccount: string;
  status: WithdrawalStatus;
  nextEligibleDateLabel?: string;
  pendingAmountLabel?: string;
};

export type WithdrawalRequest = {
  amountInPaise: number;
};

export type WithdrawalResponse = {
  success: boolean;
  requestId: string;
  amountLabel: string;
};

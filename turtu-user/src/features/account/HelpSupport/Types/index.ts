/**
 * Help & Support feature types.
 * Covers tickets, orders for help context, FAQ articles,
 * contact channels, topics, and chat messages.
 */

// ── Contact channels ──

export type ContactChannel = 'chat' | 'call' | 'email';

export type ContactChannelInfo = {
  channel: ContactChannel;
  label: string;
  subLabel: string;
  /** Whether this channel is currently available. */
  available: boolean;
  /** Wait time in minutes (chat only). */
  waitMinutes?: number;
};

// ── Tickets ──

export type TicketStatus =
  | 'AGENT REPLYING'
  | 'AWAITING AGENT'
  | 'RESOLVED'
  | 'DELAYED';

export type TimelineStepStatus = 'done' | 'active' | 'pending' | 'failed';

export type TimelineStep = {
  id: string;
  label: string;
  timestamp: string;
  status: TimelineStepStatus;
  /** ETA text for in-progress steps, e.g. "ETA 4h". */
  eta?: string;
};

export type Ticket = {
  id: string;
  status: TicketStatus;
  subject: string;
  messagePreview: string;
  agentName: string;
  minutesAgo: number;
  relatedOrderId: string;
  responseTime: string;
  createdDate: string;
  timeline: TimelineStep[];
};

// ── Recent orders ──

export type OrderType = 'food' | 'grocery' | 'multi-store';

export type OrderStatus = 'LIVE' | 'DELIVERED' | 'CANCELLED';

export type RecentOrder = {
  id: string;
  type: OrderType;
  merchantNames: string[];
  status: OrderStatus;
  /** Number of live tracking points (multi-store). */
  liveCount?: number;
  amountDisplay: string;
  timeDisplay: string;
};

// ── Help topics ──

export type TopicKey =
  | 'orders'
  | 'payments'
  | 'refunds'
  | 'account'
  | 'delivery'
  | 'safety';

export type TopicArticle = {
  title: string;
  summary: string;
  iconVariant: 'steel' | 'forest' | 'gold' | 'danger';
};

export type Topic = {
  key: TopicKey;
  name: string;
  articleCount: number;
  articles: TopicArticle[];
};

// ── FAQ ──

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  searchTerms: string;
  isPopular: boolean;
};

// ── Chat ──

export type ChatMessageRole = 'agent' | 'user' | 'system';

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  text: string;
  timestamp: string;
};

// ── Order help actions ──

export type OrderHelpAction =
  | 'track'
  | 'late'
  | 'missing'
  | 'quality'
  | 'agent'
  | 'cancel';

export type OrderHelpOption = {
  action: OrderHelpAction;
  title: string;
  subtitle: string;
  iconVariant: 'steel' | 'forest' | 'gold' | 'danger';
  /** If true, this option is disabled (e.g. cancel after merchant accepts). */
  disabled?: boolean;
};

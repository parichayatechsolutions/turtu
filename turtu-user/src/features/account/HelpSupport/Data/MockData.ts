/**
 * Static mock data for the Help & Support screen.
 * Replace with RTK Query endpoints when the backend is ready.
 */
import type {
  ContactChannelInfo,
  FaqItem,
  OrderHelpOption,
  RecentOrder,
  Ticket,
  Topic,
  TopicKey,
} from '@/features/account/HelpSupport/Types';

// ── Contact channels ──

export const CONTACT_CHANNELS: ContactChannelInfo[] = [
  {
    channel: 'chat',
    label: 'Live chat',
    subLabel: '2 min wait',
    available: true,
    waitMinutes: 2,
  },
  {
    channel: 'call',
    label: 'Call us',
    subLabel: '24/7 toll-free',
    available: true,
  },
  {
    channel: 'email',
    label: 'Email',
    subLabel: 'Reply in 12h',
    available: true,
  },
];

// ── Active ticket ──

export const ACTIVE_TICKET: Ticket = {
  id: '#TKT-29481',
  status: 'AGENT REPLYING',
  subject: 'Cold parcel delivery — refund inquiry',
  messagePreview:
    '"Hi Arjun! Sorry to hear about the cold delivery. I\'ve initiated a partial refund of ₹120 to your wallet…"',
  agentName: 'PRIYA',
  minutesAgo: 8,
  relatedOrderId: '#LB28A4F71',
  responseTime: '8 min',
  createdDate: '28 APR · 9:33',
  timeline: [
    {
      id: 't1',
      label: 'Ticket opened',
      timestamp: '28 APR · 9:33 AM',
      status: 'done',
    },
    {
      id: 't2',
      label: 'Assigned to Priya',
      timestamp: '28 APR · 9:34 AM',
      status: 'done',
    },
    {
      id: 't3',
      label: 'Partial refund of ₹120 processed',
      timestamp: '28 APR · 9:38 AM',
      status: 'done',
    },
    {
      id: 't4',
      label: 'Awaiting senior review',
      timestamp: 'In progress · ETA 4h',
      status: 'active',
      eta: '4h',
    },
    {
      id: 't5',
      label: 'Resolution & closure',
      timestamp: 'Pending',
      status: 'pending',
    },
  ],
};

// ── Recent orders ──

export const RECENT_ORDERS: RecentOrder[] = [
  {
    id: 'LBM4XK29P',
    type: 'multi-store',
    merchantNames: ['Magnolia', "Glen's", 'Sapna'],
    status: 'LIVE',
    liveCount: 3,
    amountDisplay: '₹2,160',
    timeDisplay: '9:41',
  },
  {
    id: 'LB28A4F71',
    type: 'food',
    merchantNames: ['Meghana Foods'],
    status: 'DELIVERED',
    amountDisplay: '₹782',
    timeDisplay: 'Yesterday 13:45',
  },
];

// ── Topics ──

export const TOPICS: Record<TopicKey, Topic> = {
  orders: {
    key: 'orders',
    name: 'Orders',
    articleCount: 18,
    articles: [
      {
        title: 'How to place an order',
        summary: 'Step-by-step guide',
        iconVariant: 'steel',
      },
      {
        title: 'Multi-store cart explained',
        summary: 'Mix items across local stores',
        iconVariant: 'forest',
      },
      {
        title: 'Editing or cancelling an order',
        summary: 'Available in first 5 min',
        iconVariant: 'gold',
      },
      {
        title: 'Group orders',
        summary: 'Order with friends, split bill',
        iconVariant: 'steel',
      },
    ],
  },
  payments: {
    key: 'payments',
    name: 'Payments',
    articleCount: 14,
    articles: [
      {
        title: 'Payment methods supported',
        summary: 'UPI · Card · Wallet · Net Banking',
        iconVariant: 'forest',
      },
      {
        title: 'Setting a default method',
        summary: 'Used at checkout automatically',
        iconVariant: 'steel',
      },
      {
        title: 'Payment security & PCI-DSS',
        summary: 'How we protect your data',
        iconVariant: 'forest',
      },
      {
        title: 'Wallet — adding & withdrawing money',
        summary: 'Top up, transfer to bank',
        iconVariant: 'gold',
      },
    ],
  },
  refunds: {
    key: 'refunds',
    name: 'Refunds',
    articleCount: 12,
    articles: [
      {
        title: 'When will I get my refund?',
        summary: 'Wallet instant · UPI/Card 3-5 days',
        iconVariant: 'gold',
      },
      {
        title: 'Refund policy',
        summary: "What qualifies and what doesn't",
        iconVariant: 'steel',
      },
      {
        title: 'Auto-refunds explained',
        summary: 'Missing item, store rejects, etc.',
        iconVariant: 'forest',
      },
      {
        title: 'Track an existing refund',
        summary: 'See current status',
        iconVariant: 'steel',
      },
    ],
  },
  account: {
    key: 'account',
    name: 'Account',
    articleCount: 9,
    articles: [
      {
        title: 'Verify email & phone',
        summary: 'Add a layer of security',
        iconVariant: 'forest',
      },
      {
        title: 'Change phone number',
        summary: 'OTP re-verification required',
        iconVariant: 'steel',
      },
      {
        title: 'Delete my account',
        summary: '30-day grace period',
        iconVariant: 'danger',
      },
      {
        title: 'Managing addresses',
        summary: 'Home, work, other',
        iconVariant: 'gold',
      },
    ],
  },
  delivery: {
    key: 'delivery',
    name: 'Delivery',
    articleCount: 15,
    articles: [
      {
        title: 'Delivery partner safety',
        summary: 'Masked numbers · privacy',
        iconVariant: 'forest',
      },
      {
        title: 'Tracking your order',
        summary: 'Live map and ETA',
        iconVariant: 'steel',
      },
      {
        title: 'Delivery zones in Bengaluru',
        summary: 'Coverage map',
        iconVariant: 'gold',
      },
      {
        title: 'Late delivery compensation',
        summary: '15+ min past ETA',
        iconVariant: 'gold',
      },
    ],
  },
  safety: {
    key: 'safety',
    name: 'Safety',
    articleCount: 7,
    articles: [
      {
        title: 'Reporting unsafe behaviour',
        summary: 'Anonymous reports',
        iconVariant: 'danger',
      },
      {
        title: 'Privacy of your data',
        summary: 'How we use & protect it',
        iconVariant: 'forest',
      },
      {
        title: 'Two-factor authentication',
        summary: 'Extra login security',
        iconVariant: 'steel',
      },
      {
        title: 'Blocking a partner or store',
        summary: 'No future interactions',
        iconVariant: 'danger',
      },
    ],
  },
};

// ── FAQ ──

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cancel',
    question: 'How do I cancel an order?',
    answer:
      'You can cancel any order **before the restaurant or store accepts it** — usually within the first 5 minutes. Once accepted, cancellation requires support assistance and may include a partial charge depending on prep stage.\n\n##Steps:## Order History → tap the order → "Cancel order" button at the top.',
    searchTerms: 'cancel order food restaurant timing',
    isPopular: true,
  },
  {
    id: 'refund-time',
    question: 'When will I get my refund?',
    answer:
      'Refunds to your LocalBites Wallet are ##instant##. Refunds back to your original payment method (UPI / card / net banking) typically take ##3-5 business days##.\n\nFor multi-store orders, each store\'s refund is processed independently as soon as that store\'s status updates to **"Rejected"** or **"Cancelled"**.',
    searchTerms: 'refund money back when wallet bank',
    isPopular: true,
  },
  {
    id: 'missing-item',
    question: 'My order is missing an item — what now?',
    answer:
      'Open **Order History → tap the order → "Report missing item"**. Snap a photo of what arrived (optional but helps). We process most missing-item refunds ##within 30 minutes## via wallet credit, no agent needed.',
    searchTerms: 'missing item delivered partial wrong order food grocery',
    isPopular: false,
  },
  {
    id: 'delivery-late',
    question: 'My delivery is late — what should I do?',
    answer:
      'Open the live tracking screen and use the **masked call** button to reach your partner directly. If the order is more than 15 minutes past the original ETA, you\'ll see an automatic "##Compensation eligible##" banner on the tracking screen.',
    searchTerms: 'delivery late delay tracking partner slow eta',
    isPopular: false,
  },
  {
    id: 'payment-failed',
    question: 'My payment failed but money was deducted',
    answer:
      "**Don't worry — this is automatic.** Banks usually reverse failed transactions within ##2-7 business days##. If the order didn't go through but the amount didn't return after 7 days, share the transaction reference here and we'll trace it with the bank.",
    searchTerms: 'payment failed wallet upi card declined transaction',
    isPopular: false,
  },
];

// ── Order help options ──

export const ORDER_HELP_OPTIONS: OrderHelpOption[] = [
  {
    action: 'track',
    title: 'Track my order',
    subtitle: 'Live partner location and ETA',
    iconVariant: 'steel',
  },
  {
    action: 'late',
    title: 'Order is late',
    subtitle: 'Compensation eligible after 15 min',
    iconVariant: 'gold',
  },
  {
    action: 'missing',
    title: 'Missing or wrong item',
    subtitle: 'Auto-refund within 30 min',
    iconVariant: 'gold',
  },
  {
    action: 'quality',
    title: 'Quality issue',
    subtitle: 'Cold, stale, or damaged item',
    iconVariant: 'steel',
  },
  {
    action: 'agent',
    title: 'Chat with an agent',
    subtitle: 'Order context auto-shared',
    iconVariant: 'forest',
  },
  {
    action: 'cancel',
    title: 'Cancel order',
    subtitle: 'Available before store accepts',
    iconVariant: 'danger',
  },
];

// ── Footer links ──

export const FOOTER_LINKS = [
  { id: 'bug', label: 'Report a bug' },
  { id: 'community', label: 'Community forum' },
  { id: 'about', label: 'About LocalBites' },
] as const;

export const APP_VERSION = '2.6.4';
export const APP_ORIGIN = 'Bengaluru';
export const APP_COPYRIGHT = '© 2026 Parichaya Tech Solutions';

// ── Call modal numbers ──

export const CALL_NUMBERS = {
  tollFree: '1800-200-2200',
  local: { label: 'BENGALURU', number: '+91 80 4467 9200' },
};

// ── Chat agent ──

export const CHAT_AGENT = {
  name: 'Priya',
  role: 'LocalBites Support',
  avatarInitial: 'P',
  avgReplyMinutes: 2,
};

export const QUICK_REPLIES = [
  'Track my live order',
  'Refund question',
  'Something else',
];

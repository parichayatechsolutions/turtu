import { Notification, NotificationPreferences } from '../types';

let mockNotifications: Notification[] = [
  {
    id: 'n1',
    category: 'orders',
    isRead: false,
    title: 'Order delivered ✓',
    body: "Your <strong>Magnolia + Glen's + Sapna</strong> order has arrived. <em class=\"forest\">All 3 stores</em> delivered successfully.",
    time: '2m',
    dateSection: 'today',
    icon: '📦',
    ctas: [
      { label: 'View order', action: 'track', target: 'LBM4XK29P' },
      { label: 'Rate now', action: 'rate', target: 'LBM4XK29P' },
    ],
  },
  {
    id: 'n2',
    category: 'wallet',
    isRead: false,
    title: '₹100 wallet credit',
    body: 'Referral bonus from <strong>Rohan K.</strong> · They placed their first order. New balance: <em class=\"forest\">₹550</em>.',
    time: '18m',
    dateSection: 'today',
    icon: '💰',
    ctas: [{ label: 'View wallet', action: 'wallet' }],
  },
  {
    id: 'n3',
    category: 'offers',
    isRead: false,
    title: 'Flat 30% off Meghana Foods',
    body: 'Today only · valid <em>until 11 PM</em>. Use code <strong>MEGHANA30</strong> at checkout. Min order ₹299.',
    time: '1h',
    dateSection: 'today',
    icon: '🔥',
    ctas: [{ label: 'Order now', action: 'restaurant', target: '1' }], // ID '1' matches Meghana Foods
  },
  {
    id: 'n4',
    category: 'orders',
    isRead: false, // Matches initial static badge (5 total unread)
    title: 'Parcel out for delivery',
    body: '<strong>Suresh M.</strong> is bringing your parcel to Whitefield · ETA <em>20 min</em>.',
    time: '1h',
    dateSection: 'today',
    icon: '🚚',
  },
  {
    id: 'n5',
    category: 'wallet',
    isRead: true,
    title: 'Friend joined with your code',
    body: '<strong>Aditi S.</strong> signed up using <strong>ARJUN100</strong> · ₹100 will credit on her first order.',
    time: '3h',
    dateSection: 'today',
    icon: '🎉',
  },
  {
    id: 'n6',
    category: 'orders',
    isRead: true,
    title: 'How was Meghana Foods?',
    body: 'Your <strong>Chicken Biryani × 2</strong> was delivered. Rate it to help others discover great food.',
    time: '14:00',
    dateSection: 'yesterday',
    icon: '⭐',
    ctas: [{ label: 'Rate order', action: 'rate', target: 'LB28A4F71' }],
  },
  {
    id: 'n7',
    category: 'offers',
    isRead: false,
    title: '2 friends to ₹500 mega-bonus',
    body: "You're at <strong>4 of 6</strong> friends this month. Refer 2 more by <em>April 30</em> to unlock ₹500 extra.",
    time: '11:30',
    dateSection: 'yesterday',
    icon: '🎁',
    ctas: [{ label: 'Share now', action: 'refer' }],
  },
  {
    id: 'n8',
    category: 'system',
    isRead: true,
    title: 'Work address verified',
    body: 'Your <strong>Embassy Tech Village, Bellandur</strong> address has been geocoded · ready for delivery.',
    time: '10:15',
    dateSection: 'yesterday',
    icon: '📍',
  },
  {
    id: 'n9',
    category: 'system',
    isRead: true,
    title: 'ICICI card renewal coming up',
    body: 'Your <strong>•••• 8814</strong> card expires <em>04/26</em>. Update card details to avoid checkout interruptions.',
    time: '3d',
    dateSection: 'thisweek',
    icon: '💳',
    ctas: [{ label: 'Update card', action: 'payment' }],
  },
  {
    id: 'n10',
    category: 'offers',
    isRead: true,
    title: 'Truffles Express opened nearby',
    body: 'Just <strong>0.5 km</strong> from Koramangala 1st Block · 22 min delivery. Get <em>20% off</em> your first order.',
    time: '4d',
    dateSection: 'thisweek',
    icon: '🍕',
  },
  {
    id: 'n11',
    category: 'orders',
    isRead: true,
    title: 'Rate your BigBasket order',
    body: 'Your <strong>24-item grocery delivery</strong> · How was the freshness and packaging?',
    time: '5d',
    dateSection: 'thisweek',
    icon: '⭐',
  },
  // Earlier section (Page 2)
  {
    id: 'n12',
    category: 'offers',
    isRead: true,
    title: 'Birthday treat awaits',
    body: '<strong>₹150 off</strong> on us · Your special day discount expires this month. Use any time.',
    time: '2w',
    dateSection: 'earlier',
    icon: '🎂',
    ctas: [{ label: 'Claim now', action: 'restaurant', target: '1', isExpired: true }], // Expired example
  },
  {
    id: 'n13',
    category: 'system',
    isRead: true,
    title: 'Security tip · 2FA',
    body: 'Enable <strong>two-factor authentication</strong> for an extra layer of security on your account.',
    time: '2w',
    dateSection: 'earlier',
    icon: '🛡',
    nonDismissible: true, // Marked non-dismissible for security compliance
  },
  {
    id: 'n14',
    category: 'system',
    isRead: true,
    title: 'Multi-store cart now live',
    body: 'Order from <em>up to 5 stores</em> in one go · Each store delivers separately · 1 master order.',
    time: '3w',
    dateSection: 'earlier',
    icon: '🆕',
  },
  {
    id: 'n15',
    category: 'wallet',
    isRead: true,
    title: 'Silver tier reached!',
    body: 'You crossed <strong>10 orders</strong> · Welcome to <em class=\"info\">Silver tier</em>. Free delivery on all orders ₹399+.',
    time: '1mo',
    dateSection: 'earlier',
    icon: '💎',
  },
];

let mockPreferences: NotificationPreferences = {
  channels: {
    push: true,
    email: false,
    sms: true,
    whatsapp: true,
  },
  categories: {
    orders: true,
    promotions: true,
    security: true,
  },
};

// Snapshot for undo bulk marking as read
let unreadSnapshot: Map<string, boolean> | null = null;

export const notificationsDb = {
  getNotifications(category?: string, page = 1): { items: Notification[]; hasMore: boolean } {
    let list = mockNotifications.filter((n) => !n.isDismissed);

    if (category && category !== 'all') {
      list = list.filter((n) => n.category === category);
    }

    let items: Notification[] = [];
    let hasMore = false;

    if (page === 1) {
      items = list.filter((n) => n.dateSection !== 'earlier');
      hasMore = list.some((n) => n.dateSection === 'earlier');
    } else {
      items = list;
      hasMore = false;
    }

    return { items, hasMore };
  },

  getUnreadCount(): number {
    return mockNotifications.filter((n) => !n.isDismissed && !n.isRead).length;
  },

  getCategoryUnreadCounts(): Record<string, number> {
    const counts = { all: 0, orders: 0, offers: 0, wallet: 0, system: 0 };
    mockNotifications.forEach((n) => {
      if (n.isDismissed) return;
      if (!n.isRead) {
        counts.all++;
        counts[n.category]++;
      }
    });
    return counts;
  },

  markAllRead(category?: string): void {
    // Backup current unread states
    unreadSnapshot = new Map();
    mockNotifications.forEach((n) => {
      if (!n.isDismissed) {
        unreadSnapshot?.set(n.id, n.isRead);
      }
    });

    mockNotifications = mockNotifications.map((n) => {
      if (!category || category === 'all' || n.category === category) {
        return { ...n, isRead: true };
      }
      return n;
    });
  },

  undoMarkAllRead(): void {
    if (!unreadSnapshot) return;
    mockNotifications = mockNotifications.map((n) => {
      if (unreadSnapshot?.has(n.id)) {
        return { ...n, isRead: unreadSnapshot.get(n.id) ?? n.isRead };
      }
      return n;
    });
    unreadSnapshot = null;
  },

  markAsRead(id: string): void {
    mockNotifications = mockNotifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );
  },

  rateNotification(id: string, rating: number): void {
    mockNotifications = mockNotifications.map((n) => {
      if (n.id === id) {
        return {
          ...n,
          isRead: true,
          ctas: n.ctas?.map((cta) =>
            cta.action === 'rate'
              ? { ...cta, label: '★'.repeat(rating) + '☆'.repeat(5 - rating), isRated: true, rating }
              : cta
          ),
        };
      }
      return n;
    });
  },

  redeemNotification(id: string): void {
    mockNotifications = mockNotifications.map((n) => {
      if (n.id === id) {
        return {
          ...n,
          isRead: true,
          isRedeemed: true,
          ctas: n.ctas?.map((cta) =>
            cta.action === 'restaurant'
              ? { ...cta, label: 'Redeemed ✓', isRedeemed: true }
              : cta
          ),
        };
      }
      return n;
    });
  },

  dismissNotification(id: string): void {
    mockNotifications = mockNotifications.map((n) =>
      n.id === id && !n.nonDismissible ? { ...n, isDismissed: true } : n
    );
  },

  restoreNotification(id: string): void {
    mockNotifications = mockNotifications.map((n) =>
      n.id === id ? { ...n, isDismissed: false } : n
    );
  },

  getPreferences(): NotificationPreferences {
    return mockPreferences;
  },

  updatePreferences(prefs: NotificationPreferences): void {
    mockPreferences = prefs;
  },
};

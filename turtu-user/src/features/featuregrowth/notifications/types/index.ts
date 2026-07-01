export type NotificationCategory = 'orders' | 'offers' | 'wallet' | 'system';

export type NotificationCTAAction =
  | 'track'
  | 'rate'
  | 'wallet'
  | 'restaurant'
  | 'refer'
  | 'payment';

export interface NotificationCTA {
  label: string;
  action: NotificationCTAAction;
  target?: string;
  isExpired?: boolean;
  isRated?: boolean;
  isRedeemed?: boolean;
  rating?: number;
}

export interface Notification {
  id: string;
  category: NotificationCategory;
  isRead: boolean;
  title: string;
  body: string;
  time: string;
  dateSection: 'today' | 'yesterday' | 'thisweek' | 'earlier';
  icon: string;
  ctas?: NotificationCTA[];
  isDismissed?: boolean;
  nonDismissible?: boolean;
  isRedeemed?: boolean;
}

export interface NotificationPreferences {
  channels: {
    push: boolean;
    email: boolean;
    sms: boolean;
    whatsapp: boolean;
  };
  categories: {
    orders: boolean;
    promotions: boolean;
    security: boolean;
  };
}

export interface ListNotificationsArgs {
  category?: string;
  page?: number;
}

export interface ListNotificationsResponse {
  items: Notification[];
  hasMore: boolean;
}

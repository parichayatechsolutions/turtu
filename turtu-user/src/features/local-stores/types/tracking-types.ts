export type TrackingStatus = 'preparing' | 'on_way' | 'arriving' | 'delivered' | 'rejected';

export type TrackingPartner = {
  name: string;
  avatar: string; // just initials or an image
  rating: number;
  vehicle: string;
};

export type TrackingTimelineStep = {
  title: string;
  time: string; // e.g. '09:41 AM'
  subtext?: string;
  status: 'done' | 'active' | 'pending';
};

export type StoreTracking = {
  storeId: string;
  name: string;
  logoTheme: 'magnolia' | 'glens' | 'sapna' | 'default'; // just for mock styling
  logoImage?: any;
  status: TrackingStatus;
  statusLabel: string;
  eta: string;
  etaLabel: string;
  timeline: TrackingTimelineStep[];
  partner?: TrackingPartner;
  otp?: string;
  isDelivered?: boolean;
  isRejected?: boolean;
  rejectReason?: string;
  rating?: number;
  ratingComment?: string;
  ratingSubmitted?: boolean;
};

export type MasterTracking = {
  masterOrderId: string;
  liveCount: number;
  liveCountTitle: string;
  liveCountSub: string;
  stores: StoreTracking[];
};

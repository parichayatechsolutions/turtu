// Pickup Drop Entry
export type ContactAddress = {
  name: string;
  phone: string;
  placeRaw: string;
  label?: string;
  placeHtml?: string;
  otp?: string;
};

export type PickAndDropEntryState = {
  pickup: ContactAddress | null;
  drops: ContactAddress[];
  sameAddrErrorIndex: number; // -1 if no error, otherwise index of the drop with the same address
};

// Item Type Value
export type ItemCategoryId = 'documents' | 'electronics' | 'clothes' | 'food' | 'gift' | 'medicine' | 'glass' | 'books' | 'other';

export type ItemCategory = {
  id: ItemCategoryId;
  image: any;
  name: string;
};

export type DeclaredTier = 'free' | '2k' | '5k' | '10k' | 'high' | null;

export interface ValueTier {
  id: DeclaredTier;
  range: string;
  cap: string;
  fee: number;
  tag?: string;
  desc: string;
  feeLabel: string;
}

// Parcel Details
export type ParcelSize = 'small' | 'medium' | 'large' | 'xl';

export type ParcelDetailsState = {
  size: ParcelSize;
  isFragile: boolean;
  description: string;
  parcelsCount: number;
};

// Price Quote
export type PickMode = 'instant' | 'schedule';
export type PayerMode = 'sender' | 'receiver';

export type PriceQuoteState = {
  pickMode: PickMode;
  payerMode: PayerMode;
  selectedDay: number;
  selectedSlot: string | null;
  promoApplied: boolean;
  surgeApplied: boolean;
  distanceKm: number;
  distanceBand: number;
};

// Booking Confirmed
export type BookingScenario = 'instant' | 'scheduled' | 'otp-focus' | 'share-sheet' | 'receiver-pays' | 'hunting' | 'multi-stop' | 'cancel-window';

export type BookingConfirmedState = {
  scenario: BookingScenario;
  cancelWindowExpiresAt: number | null;
  receiverPaymentExpiresAt: number | null;
};

// Parcel Tracking
export type TrackingStatus =
  | 'assigned'
  | 'picked_up'
  | 'in_transit'
  | 'otp_entry'
  | 'waiting'
  | 'failed_pickup'
  | 'delivered'
  | 'multi_stop';

export interface ParcelTrackingState {
  status: TrackingStatus;
  waitTimerExpiresAt: number | null;
  currentDropIndex: number;
}

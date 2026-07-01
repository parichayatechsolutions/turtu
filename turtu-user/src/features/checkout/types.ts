export type Address = {
  id: string;
  type: 'home' | 'work' | 'other';
  label: string;
  details: string;
  distanceKm: number;
  isRestrictedGate: boolean;
  isOutOfState: boolean;
  coordinates: { lat: number; lng: number };
};

export type TimingMode = 'now' | 'schedule';
export type CheckoutStep = 1 | 2;
export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';

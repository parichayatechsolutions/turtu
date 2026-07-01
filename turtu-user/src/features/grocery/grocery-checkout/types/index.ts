/**
 * Grocery checkout types.
 *
 * Separate from the food checkout types — grocery has substitution preferences,
 * 2-hour delivery windows, weight-based charges, and dark-store distance model.
 */

export type GroceryCheckoutStep = 1 | 2;

export type GroceryTimingMode = 'instant' | 'schedule';

export type GroceryPaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';

export type SubstitutionPreference = 'ask' | 'auto' | 'none';

export type GroceryDeliverySlot = {
  id: string;
  hour: number;
  label: string;
  status: 'available' | 'fast_filling' | 'full' | 'past';
  isOffPeak: boolean;
};

export type GroceryDeliveryDate = {
  id: string;
  dayOffset: number;
  label: string;
  dateNum: string;
  fullDate: string;       // e.g. "Mon 28"
  isDisabled: boolean;
};

export type GroceryCheckoutAddress = {
  id: string;
  type: 'home' | 'work' | 'other';
  label: string;
  details: string;
  distanceKm: number;
  contactName: string;
  contactPhone: string;
  coordinates: { lat: number; lng: number };
};

export type GatewayStatus = {
  method: GroceryPaymentMethod;
  highFailureRate: boolean;
  message?: string;
};

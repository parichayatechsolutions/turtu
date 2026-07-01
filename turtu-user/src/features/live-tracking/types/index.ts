/**
 * Types for the Live Order Tracking feature.
 * Mirrors the 5 delivery phases shown in the status stepper,
 * plus the special "delayed" and "cancelled" states.
 */

export type TrackingPhase =
  | 'confirmed'    // step 1 — order placed, restaurant not yet cooking
  | 'preparing'    // step 2 — kitchen is working
  | 'picked-up'    // step 3 — partner has the order
  | 'on-way'       // step 4 — partner riding to user
  | 'delivered'    // step 5 — order at door
  | 'not-received' // post-delivery, user hasn't confirmed receipt (10+ min)
  | 'delayed'      // step 4 variant — GPS paused / poor signal
  | 'cancelled';   // restaurant cancelled

export type CourierInfo = {
  name: string;
  initial: string;
  rating: number;
  vehicle: string;
  plate: string;
  /** Languages spoken, displayed in partner card extra row. */
  languages: string;
};

export type LiveOrderItem = {
  id: string;
  name: string;
  qty: number;
};

export type LiveOrder = {
  id: string;
  restaurantName: string;
  restaurantEmoji: string;
  phase: TrackingPhase;
  etaMinutes: number;
  etaTime: string;
  totalAmount: number;
  itemCount: number;
  courier: CourierInfo;
};

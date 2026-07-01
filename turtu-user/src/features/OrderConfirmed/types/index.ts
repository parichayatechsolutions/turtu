// Order feature types — defined first so all components and the screen reference one source of truth.

export type OrderStatus =
  | 'confirmed'   // Default: checkmark, green hero
  | 'waiting'     // Waiting for restaurant: spinner, amber hero
  | 'scheduled'   // Scheduled delivery
  | 'rejected'    // Restaurant rejected: X icon, red hero
  | 'cod'         // Cash on delivery
  | 'cashback'    // First-order bonus
  | 'slow'        // Restaurant taking too long
  | 'contactless'; // Contactless delivery

export type PaymentMethod = 'upi' | 'cod' | 'card';

export type OrderConfirmedItem = {
  id: string;
  name: string;
  qty: number;
  price: number;
  /** e.g. "Full · raita · egg" */
  customisationLabel?: string;
};

export type OrderDeliveryAddress = {
  label: 'HOME' | 'WORK' | 'OTHER';
  line1: string;
  line2: string;
  contactName: string;
  contactPhone: string;
};

export type OrderPayment = {
  method: PaymentMethod;
  /** e.g. "9876543210@paytm" or "HDFC Visa ···4242" */
  identifier: string;
  totalAmount: number;
};

export type OrderConfirmed = {
  id: string;
  status: OrderStatus;
  restaurantName: string;
  restaurantCuisine: string;
  restaurantLocation: string;
  /** Estimated arrival in minutes */
  etaMinutes: number | null;
  /** Formatted arrival time e.g. "10:09 AM" */
  etaTime: string | null;
  /** For scheduled orders */
  scheduledSlot?: string;
  items: OrderConfirmedItem[];
  address: OrderDeliveryAddress;
  payment: OrderPayment;
  /** Cashback amount in rupees (only when status === 'cashback') */
  cashbackAmount?: number;
  /** Contactless delivery note */
  contactlessNote?: string;
};

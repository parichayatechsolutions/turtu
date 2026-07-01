/**
 * Grocery Checkout API — RTK Query endpoints.
 *
 * BACKEND CONNECTION:
 *   Replace `queryFn` stubs with real `query:` properties when the backend
 *   is ready. Hook signatures stay identical — no screen changes needed.
 */
import { baseApi } from '@/services/api';
import { OrderRepo } from '@/services/OrderRepo';
import type { GroceryPaymentMethod, SubstitutionPreference } from '@/features/grocery/grocery-checkout/types';

// ── Request / Response types ────────────────────────────────────────────────

export type PlaceGroceryOrderRequest = {
  timingMode: 'instant' | 'schedule';
  selectedSlotLabel: string | null;
  selectedPayment: GroceryPaymentMethod;
  substitutionPref: SubstitutionPreference;
  address: {
    type: 'home' | 'work' | 'other';
    label: string;
    details: string;
    contactName: string;
    contactPhone: string;
  };
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    priceInPaise: number;
    weightGrams: number;
    imageUrl?: any;
  }>;
  totalToPayInPaise: number;
};

export type GroceryOrderConfirmed = {
  id: string;
  status: 'confirmed' | 'scheduled';
  etaMinutes: number | null;
  scheduledSlot: string | null;
};

// ── Endpoint registration ─────────────────────────────────────────────────

export const groceryCheckoutApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    placeGroceryOrder: build.mutation<GroceryOrderConfirmed, PlaceGroceryOrderRequest>({
      queryFn: async (req) => {
        // Simulate network delay
        await new Promise((r) => setTimeout(r, 1500));

        // Simulate occasional payment failure for testing
        if (req.selectedPayment === 'netbanking') {
          return {
            error: {
              status: 502,
              data: { message: 'Payment gateway timeout. Please try again.' } } };
        }

        const order: GroceryOrderConfirmed = {
          id: `#TG${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
          status: req.timingMode === 'schedule' ? 'scheduled' : 'confirmed',
          etaMinutes: req.timingMode === 'instant' ? 22 : null,
          scheduledSlot: req.selectedSlotLabel };

        OrderRepo.add({
          id: order.id.replace('#', ''),
          orderId: order.id,
          vertical: 'grocery',
          status: 'live',
          merchantName: 'Grocery',
          items: req.items.map((i) => ({ name: i.name, quantity: i.quantity, emoji: '🛒', imageUrl: i.imageUrl })),
          totalAmount: Math.round(req.totalToPayInPaise / 100),
          currency: 'INR',
          orderDate: new Date().toISOString(),
          rated: false,
          searchableText: `grocery ${req.items.map((i) => i.name).join(' ')} ${order.id}`
            .toLowerCase(),
        });

        return { data: order };
      },
      invalidatesTags: ['Orders'] }) }),
  overrideExisting: true });

export const { usePlaceGroceryOrderMutation } = groceryCheckoutApi;

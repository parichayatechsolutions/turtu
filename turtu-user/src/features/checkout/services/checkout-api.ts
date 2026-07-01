/**
 * Checkout API — RTK Query endpoints.
 *
 * BACKEND CONNECTION:
 *   When the backend is ready, remove the `queryFn` stubs below and replace
 *   each with a standard `query:` property pointing at the real endpoint:
 *
 *     placeOrder: build.mutation<OrderConfirmed, PlaceOrderRequest>({
 *       query: (body) => ({ url: '/orders', method: 'POST', body }),
 *       invalidatesTags: ['Orders'],
 *     }),
 *
 *   No screen changes are needed — the hook signature stays identical.
 */
import { baseApi } from '@/services/api';
import { OrderRepo, type RepoOrder } from '@/services/OrderRepo';
import { mockOrdersDb } from '@/services/mock-db';
import type { OrderConfirmed, OrderStatus } from '@/features/OrderConfirmed/types';
import { MOCK_TIME_SLOTS } from '@/features/checkout/constants';

// ── Request type ─────────────────────────────────────────────────────────────

export type PlaceOrderRequest = {
  restaurantName: string;
  restaurantLocation: string;
  etaMinutes: number;
  timingMode: 'now' | 'schedule';
  selectedTimeSlotId: string | null;
  isContactless: boolean;
  gateInstructions: string;
  selectedPayment: string;
  address: {
    type: 'home' | 'work' | 'other';
    details: string;
  };
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    priceInPaise: number;
    customisation?: string;
    imageUrl?: any;
  }>;
  totalToPayInPaise: number;
};

// ── Payment identifier map (mirrors payment-methods-card.tsx options) ─────────

const PAYMENT_OPTIONS: Record<string, { method: 'upi' | 'cod' | 'card'; identifier: string }> = {
  upi:        { method: 'upi',  identifier: '9876543210@paytm' },
  card:       { method: 'card', identifier: 'HDFC Visa ···4521' },
  netbanking: { method: 'card', identifier: 'Net Banking' },
  wallet:     { method: 'upi',  identifier: 'Paytm Wallet' },
  cod:        { method: 'cod',  identifier: 'Cash on Delivery' },
};

const ADDR_LABEL: Record<string, 'HOME' | 'WORK' | 'OTHER'> = {
  home: 'HOME', work: 'WORK', other: 'OTHER',
};

// ── Stub: build an OrderConfirmed locally until the backend exists ────────────

function buildOrderFromRequest(req: PlaceOrderRequest): OrderConfirmed {
  let status: OrderStatus = 'confirmed';
  let cashbackAmount: number | undefined = undefined;

  // 1. Delay screen -> 8.5km address (Manyata Tech Park)
  if (req.address.details.includes('Manyata Tech Park')) {
    status = 'slow';
  }
  // 2. Map Payment Methods to statuses
  else if (req.selectedPayment === 'wallet') {
    status = 'cashback';
    cashbackAmount = 45; // Fixed mockup cashback amount
  } else if (req.selectedPayment === 'netbanking') {
    status = 'rejected';
  } else if (req.selectedPayment === 'cod') {
    status = 'cod';
  }
  // 3. Other toggles
  else if (req.timingMode === 'schedule') {
    status = 'scheduled';
  } else if (req.isContactless) {
    status = 'contactless';
  }

  const now = new Date();
  now.setMinutes(now.getMinutes() + req.etaMinutes);
  const etaTime = now
    .toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    .toUpperCase();

  const payInfo = PAYMENT_OPTIONS[req.selectedPayment] ?? PAYMENT_OPTIONS.upi;
  const parts = req.address.details.split(',');

  const order: OrderConfirmed = {
    id: `#TB${Math.random().toString(36).slice(2, 9).toUpperCase()}`,
    status,
    cashbackAmount,
    restaurantName: req.restaurantName,
    restaurantCuisine: '',
    restaurantLocation: req.restaurantLocation,
    etaMinutes: req.timingMode === 'schedule' ? null : req.etaMinutes,
    etaTime: req.timingMode === 'schedule' ? null : etaTime,
    scheduledSlot:
      req.timingMode === 'schedule' && req.selectedTimeSlotId
        ? MOCK_TIME_SLOTS.find((s) => s.id === req.selectedTimeSlotId)?.label
        : undefined,
    items: req.items.map((i) => ({
      id: i.id,
      name: i.name,
      qty: i.quantity,
      price: Math.round(i.priceInPaise / 100),
      customisationLabel: i.customisation,
    })),
    address: {
      label: ADDR_LABEL[req.address.type] ?? 'OTHER',
      line1: parts.slice(0, 2).join(',').trim(),
      line2: parts.slice(2).join(',').trim(),
      contactName: 'Arjun',
      contactPhone: '+91 9876543210',
    },
    payment: {
      method: payInfo.method,
      identifier: payInfo.identifier,
      totalAmount: Math.round(req.totalToPayInPaise / 100),
    },
    contactlessNote:
      req.isContactless && req.gateInstructions ? req.gateInstructions : undefined,
  };

  OrderRepo.add({
    id: order.id.replace('#', ''),
    orderId: order.id,
    vertical: 'food',
    status: (() => {
      if (status === 'rejected') return 'cancelled';
      return 'live';
    })(),
    merchantName: req.restaurantName,
    items: req.items.map((i) => ({ name: i.name, quantity: i.quantity, emoji: '🍽️', imageUrl: i.imageUrl })),
    totalAmount: Math.round(req.totalToPayInPaise / 100),
    currency: 'INR',
    orderDate: new Date().toISOString(),
    rated: false,
    searchableText: `${req.restaurantName} ${req.items.map((i) => i.name).join(' ')} ${order.id}`
      .toLowerCase(),
  });

  mockOrdersDb[order.id] = order;
  return order;
}

// ── Endpoint registration ─────────────────────────────────────────────────────

export const checkoutApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    placeOrder: build.mutation<OrderConfirmed, PlaceOrderRequest>({
      queryFn: async (req) => {
        const order = buildOrderFromRequest(req);
        mockOrdersDb[order.id] = order;
        return { data: order };
      },
      invalidatesTags: ['Orders'],
    }),
  }),
  overrideExisting: true,
});

export const { usePlaceOrderMutation } = checkoutApi;

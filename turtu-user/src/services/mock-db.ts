import type { OrderConfirmed } from '@/features/OrderConfirmed/types';

/**
 * Temporary in-memory database to hold placed orders.
 * This simulates a real backend database so that the Order Confirmed
 * screen can fetch the exact order placed during checkout.
 * 
 * Remove this once the real backend endpoints are integrated.
 */
export const mockOrdersDb: Record<string, OrderConfirmed> = {};

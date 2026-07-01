/**
 * Grocery checkout constants — mock data and business thresholds.
 *
 * BACKEND CONNECTION: Replace MOCK_ arrays with RTK Query fetches when ready.
 */
import type {
  GroceryCheckoutAddress,
  GroceryDeliverySlot,
  GroceryDeliveryDate,
  GatewayStatus } from '@/features/grocery/grocery-checkout/types';

// ── Business thresholds ─────────────────────────────────────────────────────
export const MAX_GROCERY_RADIUS_KM = 12.0;
export const COD_MAX_AMOUNT_PAISE = 200000;          // ₹2,000
export const LATE_NIGHT_HOUR = 21;                    // 9 PM → disable "Today" chip
export const HEAVY_ORDER_WEIGHT_GRAMS = 10000;        // 10 kg
export const HEAVY_ORDER_CHARGE_PAISE = 3000;         // ₹30
export const HANDLING_FEE_PAISE = 700;                // ₹7
export const HANDLING_FEE_OFF_PEAK_PAISE = 300;       // ₹3 (off-peak discount)
export const FREE_DELIVERY_THRESHOLD_PAISE = 49900;   // ₹499

// ── Mock addresses ──────────────────────────────────────────────────────────
export const MOCK_GROCERY_ADDRESSES: GroceryCheckoutAddress[] = [
  {
    id: 'home',
    type: 'home',
    label: 'Home',
    details: 'Koramangala 1st Block, 5th Cross, Bengaluru, Karnataka 560034',
    distanceKm: 1.2,
    contactName: 'Arjun Sharma',
    contactPhone: '+91 9876543210',
    coordinates: { lat: 12.9716, lng: 77.5946 } },
  {
    id: 'work',
    type: 'work',
    label: 'Work',
    details: 'Manyata Tech Park, Block H, Hebbal, Bengaluru 560045',
    distanceKm: 8.5,
    contactName: 'Arjun Sharma',
    contactPhone: '+91 9876543210',
    coordinates: { lat: 12.9352, lng: 77.6245 } },
  {
    id: 'other',
    type: 'other',
    label: "Mom's",
    details: 'Indiranagar 12th Main, 4th Cross, Bengaluru 560038',
    distanceKm: 3.4,
    contactName: 'Arjun Sharma',
    contactPhone: '+91 9876543210',
    coordinates: { lat: 12.9781, lng: 77.6408 } },
  {
    id: 'far',
    type: 'other',
    label: "Friend's",
    details: 'Whitefield Phase 3, ITPL Main Road, Bengaluru 560066',
    distanceKm: 15.0,
    contactName: 'Arjun Sharma',
    contactPhone: '+91 9876543210',
    coordinates: { lat: 13.0, lng: 78.0 } },
];

// ── Generate 7-day delivery dates from today ────────────────────────────────
export function generateDeliveryDates(): GroceryDeliveryDate[] {
  const now = new Date();
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const dates: GroceryDeliveryDate[] = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const label = i === 0 ? 'TODAY' : i === 1 ? 'TOMORROW' : dayNames[d.getDay()];
    const isDisabled = i === 0 && now.getHours() >= LATE_NIGHT_HOUR;

    dates.push({
      id: `day-${i}`,
      dayOffset: i,
      label,
      dateNum: String(d.getDate()),
      fullDate: `${dayNames[d.getDay()]} ${d.getDate()}`,
      isDisabled });
  }
  return dates;
}

// ── Generate 2-hour delivery slots for a given day offset ───────────────────
export function generateDeliverySlots(dayOffset: number): GroceryDeliverySlot[] {
  const now = new Date();
  const currentHour = now.getHours();
  const isToday = dayOffset === 0;
  const offPeakHours = [14, 16]; // 2 PM–4 PM and 4 PM–6 PM are off-peak

  const slotDefs = [
    { hour: 7,  label: '7 AM – 9 AM' },
    { hour: 9,  label: '9 AM – 11 AM' },
    { hour: 11, label: '11 AM – 1 PM' },
    { hour: 13, label: '1 PM – 3 PM' },
    { hour: 15, label: '3 PM – 5 PM' },
    { hour: 17, label: '5 PM – 7 PM' },
    { hour: 19, label: '7 PM – 9 PM' },
  ];

  return slotDefs.map((s, idx) => {
    let status: GroceryDeliverySlot['status'] = 'available';

    if (isToday && s.hour + 2 <= currentHour) {
      status = 'past';
    } else if (idx === 3 && dayOffset <= 1) {
      // Mock: 1 PM–3 PM slot is full for today/tomorrow
      status = 'full';
    } else if (idx === 2 && dayOffset <= 1) {
      // Mock: 11 AM–1 PM is fast filling for today/tomorrow
      status = 'fast_filling';
    }

    return {
      id: `slot-${dayOffset}-${s.hour}`,
      hour: s.hour,
      label: s.label,
      status,
      isOffPeak: offPeakHours.includes(s.hour) };
  });
}

// ── Mock gateway statuses ───────────────────────────────────────────────────
export const MOCK_GATEWAY_STATUSES: GatewayStatus[] = [
  { method: 'upi', highFailureRate: false },
  { method: 'card', highFailureRate: false },
  { method: 'netbanking', highFailureRate: true, message: 'Currently experiencing delays' },
  { method: 'wallet', highFailureRate: false },
  { method: 'cod', highFailureRate: false },
];

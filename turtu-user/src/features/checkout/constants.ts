import { Address } from '@/features/checkout/types';

export const MAX_DELIVERY_RADIUS_KM = 12.0;

export const MOCK_ADDRESSES: Address[] = [
  { id: '1', type: 'home', label: 'Home', details: 'Koramangala 1st Block, 5th Cross, Bengaluru, Karnataka 560034', distanceKm: 1.2, isRestrictedGate: false, isOutOfState: false, coordinates: { lat: 12.9716, lng: 77.5946 } },
  { id: '2', type: 'work', label: 'Work', details: 'Manyata Tech Park, Block H, Hebbal, Bengaluru 560045', distanceKm: 8.5, isRestrictedGate: false, isOutOfState: false, coordinates: { lat: 12.9352, lng: 77.6245 } },
  { id: '3', type: 'other', label: 'Mom\'s', details: 'Indiranagar 12th Main, 4th Cross, Bengaluru 560038', distanceKm: 3.4, isRestrictedGate: false, isOutOfState: false, coordinates: { lat: 12.9781, lng: 77.6408 } },
  { id: '4', type: 'other', label: 'Friend\'s', details: 'Whitefield Phase 3, ITPL Main Road, Bengaluru 560066', distanceKm: 15.0, isRestrictedGate: false, isOutOfState: false, coordinates: { lat: 13.0, lng: 78.0 } },
];

export const MOCK_TIME_SLOTS = [
  { id: '1', label: '10:00 – 10:30', status: 'past' },
  { id: '2', label: '10:30 – 11:00', status: 'full' },
  { id: '3', label: '11:00 – 11:30', status: 'fast_filling' },
  { id: '4', label: '11:30 – 12:00', status: 'available' },
  { id: '5', label: '12:00 – 12:30', status: 'available' },
  { id: '6', label: '12:30 – 13:00', status: 'available' },
  { id: '7', label: '13:00 – 13:30', status: 'full' },
  { id: '8', label: '13:30 – 14:00', status: 'available' },
];

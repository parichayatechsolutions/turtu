import { baseApi } from '@/services/api';
import { PickupJob } from '../types/pickup-types';

const MOCK_JOBS: Record<string, PickupJob> = {
  'food': {
    scenario: 'food',
    orderId: '#LE2BA4F71',
    vendor: { id: 'v1', type: 'food', initial: 'M', name: 'Meghana Foods', branch: 'Koramangala 5th Block · 80ft Road' },
    items: [
      { id: '1', qty: '1×', name: 'Chicken Biryani (Boneless)', meta: 'Large · extra raita' },
      { id: '2', qty: '2×', name: 'Butter Naan', meta: '' },
      { id: '3', qty: '1×', name: 'Paneer Tikka', meta: 'Starter' },
    ],
  },
  'grocery-sub': {
    scenario: 'grocery-sub',
    orderId: '#LB89C3F4A',
    vendor: { id: 'v2', type: 'grocery', initial: 'T', name: 'Turtu Mart · Dark Store', branch: 'HSR Layout Sector 2' },
    substitution: {
      originalName: 'Britannia Brown Bread',
      newName: 'Modern Brown Bread',
      meta: 'Same price · approved'
    },
    items: [
      { id: '1', qty: '2×', name: 'Amul Gold Milk 1L', meta: 'Dairy · keep cold' },
      { id: '2', qty: '1×', name: 'Tata Salt 1kg', meta: '' },
      { id: '3', qty: '1×', name: 'Modern Brown Bread', meta: '', isSubstituted: true },
    ],
  },
  'cold': {
    scenario: 'cold',
    orderId: '#LB89C3F4A',
    vendor: { id: 'v2', type: 'grocery', initial: 'T', name: 'Turtu Mart · Dark Store', branch: 'HSR Layout Sector 2' },
    coldChainSteps: [
      { id: 'c1', label: 'Dairy & frozen packed in insulated bag' },
      { id: 'c2', label: 'Ice pack added to the bag' },
      { id: 'c3', label: 'Bag sealed & separate from hot items' }
    ],
    items: [
      { id: '1', qty: '2×', name: 'Amul Gold Milk 1L', meta: 'Dairy · keep cold' },
      { id: '2', qty: '1×', name: 'Tata Salt 1kg', meta: '' },
      { id: '3', qty: '1×', name: 'Britannia Brown Bread', meta: '', isSubstituted: true },
    ],
  },
  'parcel-otp': {
    scenario: 'parcel-otp',
    orderId: '#LBP47K2N9',
    vendor: { id: 'v3', type: 'parcel', initial: 'P', name: 'Sender · Priya M.', branch: 'Koramangala 6th Block' },
    parcel: {
      senderName: 'Priya M.',
      requiredOtpLength: 4,
      demoOtp: '4827'
    },
    items: [], // Parcel has no checklist items
  }
};

export const pickupApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getActivePickupJob: builder.query<PickupJob, string>({
      queryFn: (scenario) => {
        return { data: MOCK_JOBS[scenario] || MOCK_JOBS['food'] };
      },
    }),
    confirmPickup: builder.mutation<void, string>({
      queryFn: async () => {
        // Mock network delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return { data: null as any };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetActivePickupJobQuery, useConfirmPickupMutation } = pickupApi;

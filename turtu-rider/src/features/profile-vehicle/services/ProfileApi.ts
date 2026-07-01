import { baseApi } from '@/services/api';
import { ProfileData } from '../types/ProfileTypes';

const MOCK_PROFILE: ProfileData = {
  id: 'rid_123',
  firstName: 'Suresh',
  lastName: 'Kumar',
  phone: '+91 98765 43210',
  emergencyContactName: 'Anjali',
  emergencyContactPhone: '+91 99001 22334',
  rating: 4.8,
  partnerLevel: 'gold',
  documents: {
    aadhaar: { status: 'verified', meta: 'XXXX XXXX 4729' },
    drivingLicense: { status: 'verified', meta: 'Valid till Mar 2031' },
    vehicleRc: { status: 'verified', meta: 'KA 01 AB 1234' },
  },
  vehicle: {
    type: 'Scooter',
    model: 'Honda Activa 6G',
    registration: 'KA 01 AB 1234',
  },
};

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query<ProfileData, void>({
      queryFn: async () => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({ data: JSON.parse(JSON.stringify(MOCK_PROFILE)) });
          }, 800);
        });
      },
      providesTags: ['Profile'],
    }),
    updatePersonalDetails: build.mutation<void, { phone: string; emergencyName: string; emergencyPhone: string }>({
      queryFn: async (args) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            MOCK_PROFILE.phone = args.phone;
            MOCK_PROFILE.emergencyContactName = args.emergencyName;
            MOCK_PROFILE.emergencyContactPhone = args.emergencyPhone;
            resolve({ data: null as any });
          }, 800);
        });
      },
      invalidatesTags: ['Profile'],
    }),
    updateVehicleDetails: build.mutation<void, { registration: string }>({
      queryFn: async (args) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            // Usually this would be pending, but we update mock to simulate backend state
            MOCK_PROFILE.vehicle = { ...MOCK_PROFILE.vehicle, registration: args.registration };
            resolve({ data: null as any });
          }, 1200);
        });
      },
      invalidatesTags: ['Profile'],
    }),
    updateDocumentStatus: build.mutation<void, { doc: 'aadhaar' | 'drivingLicense' | 'vehicleRc', status: 'verified' | 'pending' | 'expiring', meta?: string }>({
      queryFn: async (args) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            MOCK_PROFILE.documents = {
              ...MOCK_PROFILE.documents,
              [args.doc]: {
                ...MOCK_PROFILE.documents[args.doc],
                status: args.status,
                ...(args.meta ? { meta: args.meta } : {}),
              },
            };
            resolve({ data: null as any });
          }, 400);
        });
      },
      invalidatesTags: ['Profile'],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdatePersonalDetailsMutation,
  useUpdateVehicleDetailsMutation,
  useUpdateDocumentStatusMutation,
} = profileApi;

import { baseApi as api } from '@/services/api';
import { OtpHandoverJob } from '../types/otp-handover-types';

const MOCK_JOB: OtpHandoverJob = {
  orderId: '#LB28A4F71',
  customer: {
    firstName: 'Arjun',
    fullName: 'Arjun Sharma',
    address: 'Koramangala 1st Block, 5th Cross · Flat 302, Green Residency',
    initial: 'A',
    phone: '+91 99999 99999',
  },
  navigation: {
    instruction: 'Continue on 5th Cross',
    distanceText: 'in 400 m · to Arjun Sharma',
  },
  expectedOtp: '1234',
  amount: 68,
};

export const otpHandoverApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getHandoverJob: builder.query<OtpHandoverJob, void>({
      queryFn: async () => {
        // Mock network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return { data: MOCK_JOB };
      },
    }),
    validateOtp: builder.mutation<{ success: boolean }, { orderId: string, otp: string }>({
      queryFn: async ({ otp }) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (otp === MOCK_JOB.expectedOtp) {
          return { data: { success: true } };
        }
        return { error: { status: 400, data: 'Incorrect OTP' } };
      },
    }),
    uploadProofPhoto: builder.mutation<{ success: boolean, url: string }, { orderId: string, photoUri: string }>({
      queryFn: async () => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        return { data: { success: true, url: 'proof_LB28A4F71.jpg' } };
      },
    }),
  }),
});

export const {
  useGetHandoverJobQuery,
  useValidateOtpMutation,
  useUploadProofPhotoMutation,
} = otpHandoverApi;

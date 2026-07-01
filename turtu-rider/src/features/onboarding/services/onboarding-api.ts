import { baseApi } from '@/services/api';
import type { ProfileForm, UpdateProfileResponse, DocumentType, VehicleDetails, WorkPreferences } from '../types';

export const onboardingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    updateProfile: build.mutation<UpdateProfileResponse, ProfileForm>({
      queryFn: async () => {
        // Mock a 1.5s delay to show the saving state
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return { data: { success: true } as any };
      },
    }),
    uploadDocument: build.mutation<{ success: boolean; fileUrl: string }, { type: DocumentType; fileUri: string }>({
      query: (arg) => {
        const formData = new FormData();
        formData.append('type', arg.type);
        
        // React Native requires this specific format for appending files from a URI
        const filename = arg.fileUri.split('/').pop() || 'upload.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const mimeType = match ? `image/${match[1]}` : 'image/jpeg';

        formData.append('file', {
          uri: arg.fileUri,
          name: filename,
          type: mimeType,
        } as any);

        return {
          url: '/rider/documents',
          method: 'POST',
          body: formData,
          // RTK Query automatically sets Content-Type to multipart/form-data when passing FormData
        };
      },
    }),
    submitDocuments: build.mutation<{ success: boolean }, void>({
      query: () => ({
        url: '/rider/documents/submit',
        method: 'POST',
      }),
    }),
    submitVehicle: build.mutation<{ success: boolean }, VehicleDetails>({
      query: (body) => ({
        url: '/rider/vehicle',
        method: 'POST',
        body,
      }),
    }),
    submitWorkPreferences: build.mutation<{ success: boolean }, WorkPreferences>({
      query: (body) => ({
        url: '/rider/work-preferences',
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useUpdateProfileMutation, useUploadDocumentMutation, useSubmitDocumentsMutation, useSubmitVehicleMutation, useSubmitWorkPreferencesMutation } = onboardingApi;

// Mock the query for now
if (process.env.NODE_ENV === 'development') {
  onboardingApi.injectEndpoints({
    endpoints: (build) => ({
      updateProfile: build.mutation<UpdateProfileResponse, ProfileForm>({
        queryFn: async (args) => {
          // Simulate network delay
          await new Promise((resolve) => setTimeout(resolve, 800));
          return { data: { success: true } };
        },
      }),
      uploadDocument: build.mutation<{ success: boolean; fileUrl: string }, { type: DocumentType; fileUri: string }>({
        queryFn: async (args) => {
          await new Promise((resolve) => setTimeout(resolve, 2000));
          return { data: { success: true, fileUrl: `mock-url-${args.type}` } };
        },
      }),
      submitDocuments: build.mutation<{ success: boolean }, void>({
        queryFn: async () => {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          return { data: { success: true } };
        },
      }),
      submitVehicle: build.mutation<{ success: boolean }, VehicleDetails>({
        queryFn: async () => {
          await new Promise((resolve) => setTimeout(resolve, 1100));
          return { data: { success: true } };
        },
      }),
      submitWorkPreferences: build.mutation<{ success: boolean }, WorkPreferences>({
        queryFn: async () => {
          await new Promise((resolve) => setTimeout(resolve, 1500));
          return { data: { success: true } };
        },
      }),
    }),
    overrideExisting: true,
  });
}

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { secureStorage, StorageKeys } from '@/lib/secure-storage';
import type { AppDispatch, RootState } from '@/store';
import type {
  DocumentType,
  DocumentState,
  VehicleDetails,
  WorkPreferences,
  ProfileForm,
  VerificationItem,
  ApprovalStatus,
} from '../types';

// ---------------------------------------------------------------------------
// State shape
// ---------------------------------------------------------------------------

type OnboardingState = {
  /** Step 1 — collected from ProfileScreen */
  profile: ProfileForm;
  /** Step 2 — collected from DocumentsScreen */
  documents: Record<DocumentType, DocumentState>;
  /** Step 3 — collected from VehicleScreen */
  vehicle: VehicleDetails;
  /** Step 4 — collected from WorkPreferencesScreen */
  workPreferences: WorkPreferences;

  /**
   * Overall approval gate.
   * 'none'     — not yet submitted
   * 'pending'  — submitted, awaiting admin review
   * 'approved' — all verified
   * 'rejected' — ≥1 item rejected, re-upload required
   *
   * Persisted to secure storage → used to re-route on next login.
   */
  approvalStatus: ApprovalStatus;

  /**
   * Per-document verification results returned by the backend
   * after the application is submitted. Empty until backend responds.
   */
  verificationItems: VerificationItem[];

  /** Opaque ID assigned by backend on submission. */
  applicationId: string | null;
};

// ---------------------------------------------------------------------------
// Initial state
// ---------------------------------------------------------------------------

const initialState: OnboardingState = {
  profile: {
    fullName: '',
    dob: '',
    photoUrl: undefined,
    emergencyContactName: '',
    emergencyContactPhone: '',
  },
  documents: {
    AADHAAR:         { status: 'empty' },
    DRIVING_LICENCE: { status: 'empty' },
    VEHICLE_RC:      { status: 'empty' },
  },
  vehicle: {
    type: null,
    registrationNumber: '',
    make: '',
    model: '',
  },
  workPreferences: {
    commitment: null,
    shifts: [],
  },
  approvalStatus: 'none',
  verificationItems: [],
  applicationId: null,
};

// ---------------------------------------------------------------------------
// Slice
// ---------------------------------------------------------------------------

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    // ── Profile ──────────────────────────────────────────────────────────
    setProfile(state, action: PayloadAction<Partial<ProfileForm>>) {
      state.profile = { ...state.profile, ...action.payload };
    },

    // ── Documents ────────────────────────────────────────────────────────
    setDocumentState(
      state,
      action: PayloadAction<{ type: DocumentType; docState: DocumentState }>,
    ) {
      state.documents[action.payload.type] = action.payload.docState;
    },
    updateDocumentState(
      state,
      action: PayloadAction<{ type: DocumentType; updates: Partial<DocumentState> }>,
    ) {
      state.documents[action.payload.type] = {
        ...state.documents[action.payload.type],
        ...action.payload.updates,
      };
    },

    // ── Vehicle ──────────────────────────────────────────────────────────
    setVehicleDetails(state, action: PayloadAction<Partial<VehicleDetails>>) {
      state.vehicle = { ...state.vehicle, ...action.payload };
    },

    // ── Work preferences ─────────────────────────────────────────────────
    setWorkPreferences(state, action: PayloadAction<Partial<WorkPreferences>>) {
      state.workPreferences = { ...state.workPreferences, ...action.payload };
    },

    // ── Approval ─────────────────────────────────────────────────────────

    /**
     * Called immediately when the rider submits the application (step 4 done).
     * Sets status to 'pending' + seeds the verification item list from the
     * uploaded documents so the UI can show them right away.
     */
    applicationSubmitted(
      state,
      action: PayloadAction<{ applicationId: string }>,
    ) {
      state.approvalStatus = 'pending';
      state.applicationId = action.payload.applicationId;

      // Build initial verification items from the onboarding data collected
      // across all four screens. Backend will overwrite these via setVerificationItems.
      state.verificationItems = [
        {
          key: 'profile',
          name: 'Profile details',
          meta: state.profile.fullName
            ? `${state.profile.fullName}`
            : 'Name & contact info',
          status: 'approved', // profile is always pre-verified client-side
        },
        {
          key: 'aadhaar',
          name: 'Aadhaar / KYC',
          meta: state.documents.AADHAAR.fileName ?? 'aadhaar_front.jpg',
          status: 'pending',
        },
        {
          key: 'dl',
          name: 'Driving Licence',
          meta: state.documents.DRIVING_LICENCE.fileName ?? 'dl_scan.jpg',
          status: 'pending',
        },
        {
          key: 'rc',
          name: 'Vehicle RC',
          meta: state.documents.VEHICLE_RC.fileName ?? 'rc_book.jpg',
          status: 'pending',
        },
        {
          key: 'vehicle',
          name: 'Vehicle details',
          meta: state.vehicle.make && state.vehicle.model
            ? `${state.vehicle.make} ${state.vehicle.model}`
            : 'Vehicle & registration',
          status: 'pending',
        },
      ];
    },

    /**
     * Called when the backend returns updated verification statuses
     * (polling / push notification / websocket).
     */
    setVerificationItems(state, action: PayloadAction<VerificationItem[]>) {
      state.verificationItems = action.payload;

      const allApproved = action.payload.every((i) => i.status === 'approved');
      const anyRejected = action.payload.some((i) => i.status === 'rejected');

      if (allApproved) state.approvalStatus = 'approved';
      else if (anyRejected) state.approvalStatus = 'rejected';
      else state.approvalStatus = 'pending';
    },

    /**
     * Hydrated from secure storage on app boot — restores approval status
     * so routing logic can kick in before any API call completes.
     */
    approvalStatusHydrated(state, action: PayloadAction<ApprovalStatus>) {
      state.approvalStatus = action.payload;
    },

    /** Reset everything when the rider logs out. */
    resetOnboarding() {
      return initialState;
    },
  },
});

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export const {
  setProfile,
  setDocumentState,
  updateDocumentState,
  setVehicleDetails,
  setWorkPreferences,
  applicationSubmitted,
  setVerificationItems,
  approvalStatusHydrated,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;

// ---------------------------------------------------------------------------
// Thunks
// ---------------------------------------------------------------------------

/**
 * Called at the end of WorkPreferencesScreen.
 * Persists approvalStatus to secure storage so the next login
 * can re-route to approval-pending immediately.
 */
export const submitApplication =
  (applicationId: string) => async (dispatch: AppDispatch, getState: () => RootState) => {
    dispatch(applicationSubmitted({ applicationId }));
    const phone = getState().auth.user?.phone;
    const profile = getState().onboarding.profile;
    const vehicle = getState().onboarding.vehicle;
    const documents = getState().onboarding.documents;

    if (phone) {
      await secureStorage.setItem(`${StorageKeys.approvalStatus}_${phone}`, 'pending');
      await secureStorage.setItem(`onboarding.profile_${phone}`, JSON.stringify(profile));
      await secureStorage.setItem(`onboarding.vehicle_${phone}`, JSON.stringify(vehicle));
      await secureStorage.setItem(`onboarding.documents_${phone}`, JSON.stringify(documents));
    }
    await secureStorage.setItem(StorageKeys.approvalStatus, 'pending');
  };

/**
 * Called by backend-polling / notification handler when verification results arrive.
 * Updates items + persists the new overall status.
 */
export const applyVerificationResults =
  (items: VerificationItem[]) => async (dispatch: AppDispatch) => {
    dispatch(setVerificationItems(items));

    const allApproved = items.every((i) => i.status === 'approved');
    const anyRejected = items.some((i) => i.status === 'rejected');
    const status: ApprovalStatus = allApproved
      ? 'approved'
      : anyRejected
      ? 'rejected'
      : 'pending';

    await secureStorage.setItem(StorageKeys.approvalStatus, status);
  };

/**
 * Called during app boot (alongside hydrateAuth) to restore approval state.
 */
export const hydrateApproval = () => async (dispatch: AppDispatch) => {
  const stored = await secureStorage.getItem(StorageKeys.approvalStatus);
  const status = (stored as ApprovalStatus | null) ?? 'none';
  dispatch(approvalStatusHydrated(status));
};

/**
 * Sets approvalStatus to 'approved_seen' to persist the fact that they have completed
 * onboarding, preventing future redirects back to the approval screen.
 */
export const clearApprovalStatus = () => async (dispatch: AppDispatch, getState: () => RootState) => {
  dispatch(approvalStatusHydrated('approved_seen'));
  const phone = getState().auth.user?.phone;
  if (phone) {
    await secureStorage.setItem(`${StorageKeys.approvalStatus}_${phone}`, 'approved_seen');
  }
  await secureStorage.setItem(StorageKeys.approvalStatus, 'approved_seen');
};

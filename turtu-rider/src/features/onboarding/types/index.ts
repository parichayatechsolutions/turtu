export type ProfileForm = {
  fullName: string;
  dob: string;
  photoUrl?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
};

export type UpdateProfileResponse = {
  success: boolean;
  message?: string;
};

export type DocumentType = 'AADHAAR' | 'DRIVING_LICENCE' | 'VEHICLE_RC';

export type DocumentStatus = 'empty' | 'uploading' | 'uploaded' | 'rejected';

export type DocumentState = {
  status: DocumentStatus;
  fileUri?: string;
  fileName?: string;
  fileSize?: string;
  rejectReason?: string;
  progress?: number;
  uploadSource?: 'camera' | 'gallery';
};

export type VehicleType = 'bike' | 'scooter' | 'ebike' | 'bicycle';

export type VehicleDetails = {
  type: VehicleType | null;
  registrationNumber: string;
  make: string;
  model: string;
};

export type CommitmentType = 'fulltime' | 'parttime';
export type ShiftType = 'morning' | 'afternoon' | 'evening' | 'night' | 'flexible';

export type WorkPreferences = {
  commitment: CommitmentType | null;
  shifts: ShiftType[];
};

// ---------------------------------------------------------------------------
// Approval Pending screen types
// ---------------------------------------------------------------------------

/** Per-document verification state shown on the approval-pending screen. */
export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export type VerificationItem = {
  key: string;
  name: string;
  /** Short subtitle shown under the name (filename or description). */
  meta: string;
  status: VerificationStatus;
  rejectReason?: string;
};

/** Overall screen mode derived from the collection of VerificationItem statuses. */
export type ApprovalScreenMode = 'pending' | 'rejected' | 'approved';

/**
 * Approval status persisted to secure storage so the next login
 * can re-route directly to the approval-pending screen.
 */
export type ApprovalStatus = 'none' | 'pending' | 'approved' | 'rejected' | 'approved_seen';



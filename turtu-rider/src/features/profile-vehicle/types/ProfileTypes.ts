export interface ProfileData {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  rating: number;
  partnerLevel: 'gold' | 'silver' | 'bronze';
  documents: {
    aadhaar: DocumentStatus;
    drivingLicense: DocumentStatus;
    vehicleRc: DocumentStatus;
  };
  vehicle: {
    type: string;
    model: string;
    registration: string;
  };
}

export interface DocumentStatus {
  status: 'verified' | 'expiring' | 'pending';
  meta: string;
}

export interface ProfileState {
  profile: ProfileData | null;
  isLoading: boolean;
  error: string | null;
  editMode: 'personal' | 'vehicle' | null;
  isSaving: boolean;
  saveResult: 'saved' | 'resubmit' | null;
}

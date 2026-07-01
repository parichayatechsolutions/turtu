export interface PickupItem {
  id: string;
  qty: string;
  name: string;
  meta: string;
  isSubstituted?: boolean;
}

export interface Vendor {
  id: string;
  type: 'food' | 'grocery' | 'parcel';
  initial: string;
  name: string;
  branch: string;
}

export interface Substitution {
  originalName: string;
  newName: string;
  meta: string;
}

export interface ColdChainStep {
  id: string;
  label: string;
}

export interface ParcelDetails {
  senderName: string;
  requiredOtpLength: number;
  demoOtp: string;
}

export interface PickupJob {
  orderId: string;
  scenario: 'food' | 'grocery-sub' | 'cold' | 'parcel-otp';
  vendor: Vendor;
  items: PickupItem[];
  substitution?: Substitution;
  coldChainSteps?: ColdChainStep[];
  parcel?: ParcelDetails;
}

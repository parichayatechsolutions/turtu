import type { ContactAddress, ParcelSize, PickMode, PayerMode } from '@/features/PickAndDrop/types';

export type CreatePickAndDropArgs = {
  pickup: ContactAddress | null;
  drops: ContactAddress[];
  parcelSize: ParcelSize;
  isFragile: boolean;
  parcelDescription: string;
  parcelsCount: number;
  selectedTier: string | null;
  pickMode: PickMode;
  payerMode: PayerMode;
  selectedDay: number;
  selectedSlot: string | null;
  totalPrice: number;
};

export type CreatePickAndDropResponse = {
  bookingId: string;
  status: string;
};

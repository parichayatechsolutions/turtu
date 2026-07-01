import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PickAndDropEntryState, ContactAddress } from '@/features/PickAndDrop/types';

const initialState: PickAndDropEntryState = {
  pickup: {
    name: 'Arjun Sharma',
    phone: '+91 9876543210',
    placeRaw: 'Koramangala 1st Block, 5th Cross',
    label: 'Home',
  },
  drops: [],
  sameAddrErrorIndex: -1,
};

function checkSameAddressError(pickup: ContactAddress | null, drops: ContactAddress[]): number {
  if (!pickup) return -1;
  const pickupBase = pickup.placeRaw.toLowerCase().split(',')[0];
  
  for (let i = 0; i < drops.length; i++) {
    if (drops[i].placeRaw.toLowerCase().includes(pickupBase)) {
      return i;
    }
  }
  return -1;
}

function generateOtp(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

const pickAndDropEntrySlice = createSlice({
  name: 'pickupDropEntry',
  initialState,
  reducers: {
    setPickup(state, action: PayloadAction<ContactAddress>) {
      state.pickup = action.payload;
      state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
    },
    addDrop(state, action: PayloadAction<ContactAddress>) {
      if (state.drops.length < 3) {
        const drop = { ...action.payload };
        if (!drop.otp) {
          drop.otp = generateOtp();
        }
        state.drops.push(drop);
        state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
      }
    },
    removeDrop(state, action: PayloadAction<number>) {
      state.drops.splice(action.payload, 1);
      state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
    },
    updateDrop(state, action: PayloadAction<{ index: number; drop: ContactAddress }>) {
      const drop = { ...action.payload.drop };
      if (!drop.otp) {
        drop.otp = state.drops[action.payload.index]?.otp || generateOtp();
      }
      state.drops[action.payload.index] = drop;
      state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
    },
    swapPickupAndFirstDrop(state) {
      if (state.drops.length === 0 || !state.pickup) return;
      
      const oldPickup = state.pickup;
      const firstDrop = state.drops[0];
      
      state.pickup = {
        name: firstDrop.name,
        phone: firstDrop.phone,
        placeRaw: firstDrop.placeRaw,
        label: firstDrop.label,
      };
      
      state.drops[0] = {
        name: oldPickup.name,
        phone: oldPickup.phone,
        placeRaw: oldPickup.placeRaw,
        label: oldPickup.label || 'Home',
        otp: firstDrop.otp || generateOtp(),
      };
      
      state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
    },
    swapWithDrop(state, action: PayloadAction<number>) {
      if (state.drops.length === 0 || !state.pickup) return;
      
      const targetIndex = action.payload;
      if (targetIndex < 0 || targetIndex >= state.drops.length) return;

      const oldPickup = state.pickup;
      const targetDrop = state.drops[targetIndex];
      
      state.pickup = {
        name: targetDrop.name,
        phone: targetDrop.phone,
        placeRaw: targetDrop.placeRaw,
        label: targetDrop.label,
      };
      
      state.drops[targetIndex] = {
        name: oldPickup.name,
        phone: oldPickup.phone,
        placeRaw: oldPickup.placeRaw,
        label: oldPickup.label || 'Home',
        otp: targetDrop.otp || generateOtp(),
      };
      
      state.sameAddrErrorIndex = checkSameAddressError(state.pickup, state.drops);
    },
    resetState(state) {
      state.pickup = initialState.pickup;
      state.drops = [];
      state.sameAddrErrorIndex = -1;
    }
  },
});

export const { 
  setPickup, 
  addDrop, 
  removeDrop, 
  updateDrop, 
  swapPickupAndFirstDrop, 
  swapWithDrop,
  resetState 
} = pickAndDropEntrySlice.actions;

export default pickAndDropEntrySlice.reducer;

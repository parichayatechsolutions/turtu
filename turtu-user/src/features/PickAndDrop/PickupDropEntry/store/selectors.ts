import type { RootState } from '@/store';

export const selectPickup = (state: RootState) => state.pickupDropEntry.pickup;
export const selectDrops = (state: RootState) => state.pickupDropEntry.drops;
export const selectSameAddrErrorIndex = (state: RootState) => state.pickupDropEntry.sameAddrErrorIndex;

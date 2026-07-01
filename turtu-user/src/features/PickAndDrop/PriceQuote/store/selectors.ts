import type { RootState } from '@/store';
import { selectDrops } from '@/features/PickAndDrop/PickupDropEntry/store/selectors';

export const selectPickMode = (state: RootState) => state.priceQuote.pickMode;
export const selectPayerMode = (state: RootState) => state.priceQuote.payerMode;
export const selectSelectedDay = (state: RootState) => state.priceQuote.selectedDay;
export const selectSelectedSlot = (state: RootState) => state.priceQuote.selectedSlot;
export const selectPromoApplied = (state: RootState) => state.priceQuote.promoApplied;
export const selectSurgeApplied = (state: RootState) => state.priceQuote.surgeApplied;
export const selectDistanceKm = (state: RootState) => {
  const drops = selectDrops(state);
  const baseDistance = 8.5;
  const extraDistance = Math.max(0, drops.length - 1) * 4.2;
  return Math.round((baseDistance + extraDistance) * 10) / 10;
};
export const selectDistanceBand = (state: RootState) => state.priceQuote.distanceBand;

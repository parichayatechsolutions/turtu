import type { RootState } from '@/store';

export const selectLocalDutyStatus = (s: RootState) => s.duty?.localStatus ?? null;
export const selectToggleLocked = (s: RootState) => s.duty?.toggleLocked ?? false;
export const selectDispatchOutage = (s: RootState) => s.duty?.dispatchOutage ?? false;

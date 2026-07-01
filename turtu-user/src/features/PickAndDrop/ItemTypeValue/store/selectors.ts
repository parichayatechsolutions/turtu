import type { RootState } from '@/store';

export const selectSelectedCategory = (state: RootState) => state.itemTypeValue.selectedCategory;
export const selectRestrictedConfirmed = (state: RootState) => state.itemTypeValue.restrictedConfirmed;
export const selectSelectedTier = (state: RootState) => state.itemTypeValue.selectedTier;

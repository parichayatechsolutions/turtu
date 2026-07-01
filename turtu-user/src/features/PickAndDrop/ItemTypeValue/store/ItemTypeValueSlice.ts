import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { DeclaredTier, ItemCategoryId } from '@/features/PickAndDrop/types';

interface ItemTypeValueState {
  selectedCategory: ItemCategoryId;
  restrictedConfirmed: boolean;
  selectedTier: DeclaredTier;
}

const initialState: ItemTypeValueState = {
  selectedCategory: 'documents',
  restrictedConfirmed: false,
  selectedTier: null,
};

export const itemTypeValueSlice = createSlice({
  name: 'itemTypeValue',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<ItemCategoryId>) => {
      state.selectedCategory = action.payload;
    },
    toggleRestrictedConfirmed: (state) => {
      state.restrictedConfirmed = !state.restrictedConfirmed;
    },
    setTier: (state, action: PayloadAction<DeclaredTier>) => {
      state.selectedTier = action.payload;
    },
    resetItemTypeValue: (state) => {
      state.selectedCategory = 'documents';
      state.restrictedConfirmed = false;
      state.selectedTier = null;
    },
  },
});

export const { setCategory, toggleRestrictedConfirmed, setTier, resetItemTypeValue } = itemTypeValueSlice.actions;

export default itemTypeValueSlice.reducer;

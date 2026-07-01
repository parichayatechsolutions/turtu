import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProfileState } from '../types/ProfileTypes';

const initialState: Omit<ProfileState, 'profile' | 'isLoading' | 'error'> = {
  editMode: null,
  isSaving: false,
  saveResult: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setEditMode(state, action: PayloadAction<'personal' | 'vehicle' | null>) {
      state.editMode = action.payload;
    },
    setSaveResult(state, action: PayloadAction<'saved' | 'resubmit' | null>) {
      state.saveResult = action.payload;
    },
    clearSaveResult(state) {
      state.saveResult = null;
    },
  },
});

export const { setEditMode, setSaveResult, clearSaveResult } = profileSlice.actions;
export const profileReducer = profileSlice.reducer;

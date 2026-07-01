import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import type { ApprovalScreenMode } from '../types';

// ---------------------------------------------------------------------------
// Raw selectors
// ---------------------------------------------------------------------------

export const selectOnboarding = (state: RootState) => state.onboarding;
export const selectProfile = (state: RootState) => state.onboarding.profile;
export const selectDocuments = (state: RootState) => state.onboarding.documents;
export const selectVehicle = (state: RootState) => state.onboarding.vehicle;
export const selectWorkPreferences = (state: RootState) => state.onboarding.workPreferences;
export const selectApprovalStatus = (state: RootState) => state.onboarding.approvalStatus;
export const selectVerificationItems = (state: RootState) => state.onboarding.verificationItems;
export const selectApplicationId = (state: RootState) => state.onboarding.applicationId;

// ---------------------------------------------------------------------------
// Derived selectors
// ---------------------------------------------------------------------------

/**
 * Maps raw approvalStatus → ApprovalScreenMode.
 * 'none' doesn't happen on the approval screen, but falls back to 'pending'.
 */
export const selectApprovalScreenMode = createSelector(
  selectApprovalStatus,
  (status): ApprovalScreenMode => {
    if (status === 'approved') return 'approved';
    if (status === 'rejected') return 'rejected';
    return 'pending';
  },
);

/**
 * True when the rider is in any approval gate state (pending, rejected, approved)
 * and should be shown the approval-pending screen on login.
 */
export const selectIsInApprovalGate = (state: RootState) =>
  state.onboarding.approvalStatus !== 'none';

/**
 * Grocery checkout selectors — all derived values for the checkout UI.
 *
 * Bill computation combines data from the groceryCart slice (items, coupons)
 * and the groceryCheckout slice (address, slot, timing mode).
 */
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { selectGroceryBillBreakdown, selectGroceryItems } from '@/features/grocery/grocery-cart/store/grocery-cart-selectors';
import {
  MOCK_GROCERY_ADDRESSES,
  MAX_GROCERY_RADIUS_KM,
  COD_MAX_AMOUNT_PAISE,
  HEAVY_ORDER_WEIGHT_GRAMS,
  HEAVY_ORDER_CHARGE_PAISE,
  HANDLING_FEE_PAISE,
  HANDLING_FEE_OFF_PEAK_PAISE,
  LATE_NIGHT_HOUR,
  generateDeliverySlots } from '@/features/grocery/grocery-checkout/constants';

// ── Raw selectors ──────────────────────────────────────────────────────────
export const selectCheckoutStep = (s: RootState) => s.groceryCheckout.currentStep;
export const selectSelectedAddressId = (s: RootState) => s.groceryCheckout.selectedAddressId;
export const selectTimingMode = (s: RootState) => s.groceryCheckout.timingMode;
export const selectSelectedDateId = (s: RootState) => s.groceryCheckout.selectedDateId;
export const selectSelectedSlotId = (s: RootState) => s.groceryCheckout.selectedSlotId;
export const selectSelectedPayment = (s: RootState) => s.groceryCheckout.selectedPayment;
export const selectSubstitutionPref = (s: RootState) => s.groceryCheckout.substitutionPref;
export const selectIsProcessing = (s: RootState) => s.groceryCheckout.isProcessing;
export const selectPaymentFailed = (s: RootState) => s.groceryCheckout.paymentFailed;
export const selectPaymentFailMessage = (s: RootState) => s.groceryCheckout.paymentFailMessage;
export const selectSlotExpired = (s: RootState) => s.groceryCheckout.slotExpired;
export const selectCouponExpiredCode = (s: RootState) => s.groceryCheckout.couponExpiredCode;
export const selectStoreUnserviceable = (s: RootState) => s.groceryCheckout.storeUnserviceable;

// ── Selected address object ────────────────────────────────────────────────
export const selectSelectedAddress = createSelector(
  selectSelectedAddressId,
  (id) => MOCK_GROCERY_ADDRESSES.find((a) => a.id === id) ?? null,
);

// ── Out of range check ─────────────────────────────────────────────────────
export const selectIsOutOfRange = createSelector(
  selectSelectedAddress,
  (addr) => (addr ? addr.distanceKm > MAX_GROCERY_RADIUS_KM : false),
);

// ── Late night: disable "Today" chip ───────────────────────────────────────
export const selectIsTodayDisabled = () => new Date().getHours() >= LATE_NIGHT_HOUR;

// ── Selected slot object ───────────────────────────────────────────────────
export const selectSelectedSlotObject = createSelector(
  selectSelectedDateId,
  selectSelectedSlotId,
  (dateId, slotId) => {
    if (!dateId || !slotId) return null;
    const dayOffset = parseInt(dateId.replace('day-', ''), 10);
    const slots = generateDeliverySlots(dayOffset);
    return slots.find((s) => s.id === slotId) ?? null;
  },
);

// ── Peak demand check ──────────────────────────────────────────────────────
export const selectIsPeakDemand = createSelector(
  selectSelectedSlotObject,
  (slot) => slot?.status === 'fast_filling'
);

// ── Handling fee (dynamic by off-peak) ─────────────────────────────────────
export const selectHandlingFeeInPaise = createSelector(
  selectTimingMode,
  selectSelectedSlotObject,
  (mode, slot) => {
    if (mode === 'instant') return HANDLING_FEE_PAISE;
    if (slot?.isOffPeak) return HANDLING_FEE_OFF_PEAK_PAISE;
    return HANDLING_FEE_PAISE;
  },
);

// ── Heavy order charge ─────────────────────────────────────────────────────
export const selectHeavyOrderChargeInPaise = createSelector(
  selectGroceryBillBreakdown,
  (bill) => (bill.totalWeightGrams > HEAVY_ORDER_WEIGHT_GRAMS ? HEAVY_ORDER_CHARGE_PAISE : 0),
);

// ── Full checkout bill (extends the grocery cart's bill breakdown) ──────────
export const selectGroceryCheckoutBill = createSelector(
  selectGroceryBillBreakdown,
  selectHandlingFeeInPaise,
  selectHeavyOrderChargeInPaise,
  (bill, handlingFee, heavyCharge) => {
    const grandTotal =
      bill.itemTotalInPaise -
      bill.couponDiscountInPaise +
      bill.deliveryFeeInPaise +
      bill.platformFeeInPaise +
      bill.taxInPaise +
      bill.tipInPaise +
      bill.charityAmountInPaise +
      handlingFee +
      heavyCharge;

    return {
      ...bill,
      handlingFeeInPaise: handlingFee,
      heavyOrderChargeInPaise: heavyCharge,
      checkoutGrandTotalInPaise: grandTotal };
  },
);

// ── COD disabled check ─────────────────────────────────────────────────────
export const selectIsCodDisabled = createSelector(
  selectGroceryCheckoutBill,
  (bill) => bill.checkoutGrandTotalInPaise > COD_MAX_AMOUNT_PAISE,
);

// ── Checkout validity ──────────────────────────────────────────────────────
export const selectIsCheckoutValid = createSelector(
  selectSelectedAddressId,
  selectTimingMode,
  selectSelectedSlotId,
  selectIsOutOfRange,
  selectStoreUnserviceable,
  selectIsProcessing,
  (addressId, timingMode, slotId, outOfRange, unserviceable, processing) =>
    addressId !== null &&
    (timingMode === 'instant' || slotId !== null) &&
    !outOfRange &&
    !unserviceable &&
    !processing,
);

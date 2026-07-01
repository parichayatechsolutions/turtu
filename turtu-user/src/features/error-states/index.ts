/**
 * Error & Failure States Feature Module
 *
 * Centralised error and failure screens for the 8 critical scenarios:
 *   1. Payment Declined       5. Location Access Denied
 *   2. Order Timeout          6. OTP Failure
 *   3. Network Offline        7. Items Out of Stock (OOS)
 *   4. No Delivery Agents     8. Delivery Out of Bounds
 */

export { ErrorStateView } from './Components/ErrorStateView';
export * from './Components/ErrorStateIllustrations';

export { PaymentDeclinedScreen } from './Screens/PaymentDeclinedScreen';
export { OrderTimeoutScreen } from './Screens/OrderTimeoutScreen';
export { NetworkOfflineScreen } from './Screens/NetworkOfflineScreen';
export { NoAgentScreen } from './Screens/NoAgentScreen';
export { LocationDeniedScreen } from './Screens/LocationDeniedScreen';
export { OtpFailedScreen } from './Screens/OtpFailedScreen';
export { ItemsOosScreen } from './Screens/ItemsOosScreen';
export { BadAddressScreen } from './Screens/BadAddressScreen';
export { ErrorStatesCatalogScreen } from './Screens/ErrorStatesCatalogScreen';

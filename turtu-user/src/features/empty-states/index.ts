/**
 * Empty States Feature Module
 *
 * Centralised empty-state screens for all 8 contexts:
 *   1. Food Orders    5. Order History
 *   2. Empty Cart     6. Inbox Zero
 *   3. No Parcels     7. Search (No Results)
 *   4. Favourites     8. No Addresses
 *
 * Each screen is a standalone component that can be imported and rendered
 * when the parent detects zero data.
 */

export { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from './Components/EmptyStateView';
export * from './Components/EmptyStateIllustrations';

export { FoodEmptyScreen } from './Screens/FoodEmptyScreen';
export { CartEmptyScreen } from './Screens/CartEmptyScreen';
export { ParcelEmptyScreen } from './Screens/ParcelEmptyScreen';
export { FavouritesEmptyScreen } from './Screens/FavouritesEmptyScreen';
export { InboxEmptyScreen } from './Screens/InboxEmptyScreen';
export { SearchEmptyScreen } from './Screens/SearchEmptyScreen';
export { AddressEmptyScreen } from './Screens/AddressEmptyScreen';
export { GroceryEmptyScreen } from './Screens/GroceryEmptyScreen';
export { StoresEmptyScreen } from './Screens/StoresEmptyScreen';
export { EmptyStatesCatalogScreen } from './Screens/EmptyStatesCatalogScreen';

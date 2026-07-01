export type GroceryTrackingPhase = 'confirmed' | 'packing' | 'action-needed' | 'updated' | 'out-for-delivery' | 'delivered' | 'cancelled' | 'declined';

export interface TrackingSubstitute {
  originalItem: string;
  originalImage: any;
  originalPrice: number;
  originalWeight: string;
  suggestedItem: string;
  suggestedImage: any;
  suggestedPrice: number;
  suggestedWeight: string;
  priceDiff: number; // positive means user pays more, negative means refund
}

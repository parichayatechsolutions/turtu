export interface CustomerData {
  firstName: string;
  lastName: string;
}

export interface RestaurantData {
  name: string;
}

export interface DeliverySummary {
  customer: CustomerData;
  time: string;
  earnings: number;
  previousBalance: number;
  restaurant: RestaurantData;
  orderId: string;
  category: string;
  tripTime: number;
  distance: number;
  items: number;
  verifiedType: string;
  baseFare: number;
  distancePay: number;
}

export interface NextJobAllocation {
  restaurant: string;
  orderId: string;
  distance: number;
  payout: number;
}

export interface DeliveredState {
  summary: DeliverySummary | null;
  isLoading: boolean;
  error: string | null;
  
  rating: number;
  isRatingSubmitting: boolean;
  ratingCompleted: boolean;
  ratingSkipped: boolean;
  
  nextJob: NextJobAllocation | null;
}

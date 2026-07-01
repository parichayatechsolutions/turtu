export type TripCategoryFilter = 'all' | 'food' | 'grocery' | 'parcel' | 'store';

export type TripStatus = 'delivered' | 'cancelled';

export type TripItem = {
  id: string;
  orderId: string;
  category: 'food' | 'grocery' | 'parcel' | 'store';
  merchantName: string;
  earningsStr: string;
  earningsPaise: number;
  timeStr: string;
  distanceStr: string;
  durationStr: string;
  itemsCountStr: string;
  status: TripStatus;
  dropAddress: string;
};

export type TripGroup = {
  dateHeader: string;
  totalEarningsStr: string;
  totalTripsCount: number;
  items: TripItem[];
};

export type GetTripHistoryArgs = {
  category?: TripCategoryFilter;
};

export type GetTripHistoryResponse = {
  groups: TripGroup[];
};

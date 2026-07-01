import type { RepoOrder, RepoOrderVertical, RepoOrderStatus } from '@/services/OrderRepo';

export type OrderVertical = RepoOrderVertical | 'all';
export type OrderStatus = RepoOrderStatus;
export type SortOption = 'newest' | 'oldest' | 'amount-high' | 'amount-low';
export type FilterStatus = 'all' | 'live' | 'delivered' | 'cancelled' | 'completed';

export type DisplayOrder = RepoOrder & {
  displayDate: string;
  displayAmount: string;
  isToday: boolean;
};

export type ListOrdersArgs = {
  vertical?: Exclude<OrderVertical, 'all'>;
  status?: OrderStatus;
  search?: string;
  sort?: SortOption;
  filterStatus?: FilterStatus;
};

export type ListOrdersResponse = {
  items: RepoOrder[];
  counts: {
    all: number;
    food: number;
    grocery: number;
    parcel: number;
    stores: number;
    live: number;
  };
};

export type ReorderArgs = {
  orderId: string;
};

export type SubmitRatingArgs = {
  orderId: string;
  rating: number;
  feedback?: string;
};

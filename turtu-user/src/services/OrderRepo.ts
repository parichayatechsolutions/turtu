export type RepoOrderVertical = 'food' | 'grocery' | 'parcel' | 'stores';
export type RepoOrderStatus = 'live' | 'completed' | 'cancelled' | 'refunded';

export type RepoOrderItem = {
  name: string;
  quantity: number;
  emoji?: string;
  imageUrl?: any;
};

export type RepoOrder = {
  id: string;
  orderId: string;
  vertical: RepoOrderVertical;
  status: RepoOrderStatus;
  merchantName: string;
  items: RepoOrderItem[];
  totalAmount: number;
  currency: string;
  orderDate: string;
  rated: boolean;
  rating?: number;
  storeCount?: number;
  storeNames?: string[];
  trackingPhase?: string;
  searchableText: string;
};

type OrderFilters = {
  vertical?: RepoOrderVertical;
  status?: RepoOrderStatus;
  search?: string;
};

const orders: RepoOrder[] = [];

export const OrderRepo = {
  list(filters: OrderFilters = {}): RepoOrder[] {
    let result = [...orders];

    if (filters.vertical) {
      result = result.filter((o) => o.vertical === filters.vertical);
    }
    if (filters.status) {
      result = result.filter((o) => o.status === filters.status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((o) => o.searchableText.toLowerCase().includes(q));
    }

    return result;
  },

  getById(id: string): RepoOrder | undefined {
    return orders.find((o) => o.id === id || o.orderId === id);
  },

  add(order: RepoOrder): void {
    orders.unshift(order);
  },

  updateStatus(id: string, status: RepoOrderStatus): void {
    const index = orders.findIndex((o) => o.id === id);
    if (index !== -1) {
      orders[index] = { ...orders[index], status };
    }
  },

  updateRating(id: string, rating: number): void {
    const index = orders.findIndex((o) => o.id === id);
    if (index !== -1) {
      orders[index] = { ...orders[index], rated: true, rating };
    }
  },

  getCounts(): Record<string, number> {
    return {
      all: orders.length,
      food: orders.filter((o) => o.vertical === 'food').length,
      grocery: orders.filter((o) => o.vertical === 'grocery').length,
      parcel: orders.filter((o) => o.vertical === 'parcel').length,
      stores: orders.filter((o) => o.vertical === 'stores').length,
      live: orders.filter((o) => o.status === 'live').length,
    };
  },
};

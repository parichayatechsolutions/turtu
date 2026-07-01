export interface Friend {
  id: string;
  name: string;
  avatar: string;
  avatarClass: 'priya' | 'rohan' | 'aditi' | 'vikram' | 'meera' | 'new';
  status: 'paid' | 'pending' | 'invited' | 'ready';
  date: string;
  meta: string;
  amountText: string;
  amountClass: 'paid' | 'pending' | 'invited';
}

export interface Voucher {
  id: string;
  name: string;
  merchant: string;
  cost: number;
  value: number;
  discountText: string;
  description?: string;
  tag?: 'HOT' | 'LOW STOCK';
  category: 'all' | 'vouchers' | 'delivery' | 'boosters';
}

export interface ActivityItem {
  id: string;
  title: string;
  amount: number;
  type: 'credit' | 'debit';
  date: string;
  meta?: string;
}

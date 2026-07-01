import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type ActivityItem } from '@/features/featuregrowth/Types';

export interface RewardsCoinsState {
  coinBalance: number;
  activities: ActivityItem[];
  redeemedVouchers: string[];
}

const initialActivities: ActivityItem[] = [
  {
    id: 'act1',
    title: "Magnolia + Glen's + Sapna",
    amount: 108,
    type: 'credit',
    date: 'TODAY 9:41',
    meta: '₹2,160',
  },
  {
    id: 'act2',
    title: 'Rohan K. referral bonus',
    amount: 50,
    type: 'credit',
    date: 'YESTERDAY',
    meta: 'FRIEND JOINED',
  },
  {
    id: 'act3',
    title: '₹20 off voucher',
    amount: 200,
    type: 'debit',
    date: '22 APR',
    meta: '#LB89C3F4A',
  },
  {
    id: 'act4',
    title: 'Meghana Foods',
    amount: 39,
    type: 'credit',
    date: '21 APR',
    meta: '₹782',
  },
  {
    id: 'act5',
    title: 'BigBasket grocery',
    amount: 119,
    type: 'credit',
    date: '19 APR',
    meta: '₹1,485',
  },
  {
    id: 'act6',
    title: 'Free delivery voucher',
    amount: 100,
    type: 'debit',
    date: '15 APR',
    meta: '1-USE',
  },
  {
    id: 'act7',
    title: 'Truffles dinner',
    amount: 32,
    type: 'credit',
    date: '12 APR',
    meta: '₹650',
  },
];

const initialState: RewardsCoinsState = {
  coinBalance: 1240,
  activities: initialActivities,
  redeemedVouchers: [],
};

const rewardsCoinsSlice = createSlice({
  name: 'rewardsCoins',
  initialState,
  reducers: {
    redeemVoucher: (
      state,
      action: PayloadAction<{ voucherId: string; name: string; cost: number }>
    ) => {
      const { voucherId, name, cost } = action.payload;
      if (state.coinBalance >= cost) {
        state.coinBalance -= cost;
        state.redeemedVouchers.push(voucherId);
        
        let title = `${name} voucher`;
        let meta = '#LB' + Math.random().toString(36).substring(2, 9).toUpperCase();

        if (name.includes(' · ')) {
          const parts = name.split(' · ');
          const first = parts[0].trim();
          const second = parts[1].trim();

          title = first.toLowerCase().includes('delivery') 
            ? 'Free delivery voucher' 
            : `${first} voucher`;

          if (second.toLowerCase().includes('use')) {
            meta = second.toUpperCase().replace(/\s+/g, '-');
          } else {
            meta = '#LB' + Math.random().toString(36).substring(2, 9).toUpperCase();
          }
        } else if (name.startsWith('2× ')) {
          title = '2× coins boost';
          meta = '5-ORDERS';
        }

        const newActivity: ActivityItem = {
          id: `act_${Date.now()}`,
          title,
          amount: cost,
          type: 'debit',
          date: 'TODAY',
          meta,
        };
        state.activities = [newActivity, ...state.activities];
      }
    },
    earnCoins: (state, action: PayloadAction<{ amount: number; title: string }>) => {
      const { amount, title } = action.payload;
      state.coinBalance += amount;
      
      const newActivity: ActivityItem = {
        id: `act_${Date.now()}`,
        title,
        amount,
        type: 'credit',
        date: 'TODAY',
      };
      state.activities = [newActivity, ...state.activities];
    },
    resetCoins: () => initialState,
  },
});

export const { redeemVoucher, earnCoins, resetCoins } = rewardsCoinsSlice.actions;

export default rewardsCoinsSlice.reducer;

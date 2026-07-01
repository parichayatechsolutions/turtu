import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type Friend } from '@/features/featuregrowth/Types';

export interface ReferEarnState {
  earned: number;
  pending: number;
  invitedCount: number;
  friends: Friend[];
}

const initialFriendsList: Friend[] = [
  {
    id: 'priya',
    name: 'Priya M.',
    avatar: 'P',
    avatarClass: 'priya',
    status: 'paid',
    date: '26 APR',
    meta: 'JOINED 26 APR · ORDER #LB89C3F4A',
    amountText: '+ ₹100',
    amountClass: 'paid',
  },
  {
    id: 'rohan',
    name: 'Rohan K.',
    avatar: 'R',
    avatarClass: 'rohan',
    status: 'paid',
    date: '27 APR',
    meta: 'JOINED 27 APR · ORDER #LB67M8H3R',
    amountText: '+ ₹100',
    amountClass: 'paid',
  },
  {
    id: 'aditi',
    name: 'Aditi S.',
    avatar: 'A',
    avatarClass: 'aditi',
    status: 'pending',
    date: 'TODAY',
    meta: 'JOINED TODAY · ORDER PENDING',
    amountText: '+ ₹100',
    amountClass: 'pending',
  },
  {
    id: 'vikram',
    name: 'Vikram J.',
    avatar: 'V',
    avatarClass: 'vikram',
    status: 'pending',
    date: 'TODAY',
    meta: 'JOINED TODAY · ORDER PENDING',
    amountText: '+ ₹100',
    amountClass: 'pending',
  },
  {
    id: 'meera',
    name: 'Meera P.',
    avatar: 'M',
    avatarClass: 'meera',
    status: 'invited',
    date: '27 APR',
    meta: 'INVITED 27 APR · NOT JOINED YET',
    amountText: '— —',
    amountClass: 'invited',
  },
];

const initialState: ReferEarnState = {
  earned: 600,
  pending: 400,
  invitedCount: 5,
  friends: initialFriendsList,
};

const referEarnSlice = createSlice({
  name: 'referEarn',
  initialState,
  reducers: {
    addFriend: (state) => {
      if (state.friends.some((f) => f.id === 'new_neha')) {
        return;
      }
      const newFriend: Friend = {
        id: 'new_neha',
        name: 'Neha B.',
        avatar: 'N',
        avatarClass: 'new',
        status: 'pending',
        date: 'TODAY',
        meta: 'JUST JOINED · ORDER PENDING',
        amountText: '+ ₹100',
        amountClass: 'pending',
      };
      state.friends = [newFriend, ...state.friends];
      state.pending += 100;
      state.invitedCount += 1;
    },
    makePayoutReady: (state) => {
      const aditi = state.friends.find((f) => f.id === 'aditi');
      if (aditi && aditi.status === 'pending') {
        aditi.status = 'ready';
        aditi.meta = 'JOINED TODAY · ORDER #LB89C3F4A DELIVERED';
      }
    },
    claimPayout: (state, action: PayloadAction<string>) => {
      const friend = state.friends.find((f) => f.id === action.payload);
      if (friend && friend.status === 'ready') {
        friend.status = 'paid';
        friend.amountClass = 'paid';
        friend.amountText = '+ ₹100';
        state.earned += 100;
        state.pending -= 100;
      }
    },
    resetReferEarn: () => initialState,
  },
});

export const { addFriend, makePayoutReady, claimPayout, resetReferEarn } =
  referEarnSlice.actions;

export default referEarnSlice.reducer;

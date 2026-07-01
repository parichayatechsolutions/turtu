import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { MasterTracking, StoreTracking } from '@/features/local-stores/types/tracking-types';
import type { StoreGroup } from '@/features/local-stores/types/cart-types';
import { MOCK_TRACKING_DATA } from '@/features/local-stores/services/mock-data';

const initialState: MasterTracking = {
  masterOrderId: '',
  liveCount: 0,
  liveCountTitle: '',
  liveCountSub: '',
  stores: []
};

// Helper to format time relative to a date
const formatTimeOffset = (date: Date, offsetMinutes: number) => {
  const d = new Date(date.getTime() + offsetMinutes * 60000);
  let hrs = d.getHours();
  const mins = d.getMinutes().toString().padStart(2, '0');
  const ampm = hrs >= 12 ? 'PM' : 'AM';
  hrs = hrs % 12;
  hrs = hrs ? hrs : 12; // 0 should be 12
  return `${hrs.toString().padStart(2, '0')}:${mins} ${ampm}`;
};

const trackingSlice = createSlice({
  name: 'localStoreTracking',
  initialState,
  reducers: {
    setTrackingData(state, action: PayloadAction<MasterTracking>) {
      return action.payload;
    },
    
    initializeTrackingFromCart(state, action: PayloadAction<{ storeGroups: StoreGroup[] }>) {
      const { storeGroups } = action.payload;
      if (storeGroups.length === 0) {
        return initialState;
      }
      
      const now = new Date();
      const generatedOrderId = 'LBT' + Math.floor(100000 + Math.random() * 900000).toString();
      
      const partners = [
        { name: 'Prasad K', avatar: 'PK', rating: 4.8, vehicle: 'KA01 AB 1234' },
        { name: 'Suresh M', avatar: 'SM', rating: 4.9, vehicle: 'KA04 CD 5678' },
        { name: 'Ramesh L', avatar: 'RL', rating: 4.7, vehicle: 'KA03 EF 9012' },
        { name: 'Anil S', avatar: 'AS', rating: 4.8, vehicle: 'KA05 GH 3456' },
      ];
      
      const stores: StoreTracking[] = storeGroups.map((group, index) => {
        const partner = partners[index % partners.length];
        const logoTheme = (['magnolia', 'glens', 'sapna'].includes(group.storeId) 
          ? group.storeId 
          : 'default') as 'magnolia' | 'glens' | 'sapna' | 'default';
          
        // Total minutes for timeline = 40 + index * 20 (corresponding to 10s, 15s, 20s per state)
        const totalMins = 40 + index * 20;
        
        // Timeline base offsets
        const tPlaced = formatTimeOffset(now, -1);
        const tAccept = formatTimeOffset(now, 0);
        const tPrep = formatTimeOffset(now, Math.round(totalMins * 0.25));
        const tOut = formatTimeOffset(now, Math.round(totalMins * 0.50));
        const tDeliver = formatTimeOffset(now, Math.round(totalMins * 0.75));
        
        const timeline = [
          { title: 'Order placed', time: tPlaced, subtext: 'live', status: 'active' as const },
          { title: `Accepted by ${group.name.split(' ')[0]}`, time: tAccept, subtext: 'pending', status: 'pending' as const },
          { title: 'Prepared & packed', time: tPrep, subtext: 'pending', status: 'pending' as const },
          { title: 'Out for delivery', time: tOut, subtext: 'pending', status: 'pending' as const },
          { title: 'Delivered', time: tDeliver, subtext: `ETA ${tDeliver}`, status: 'pending' as const },
        ];
        
        return {
          storeId: group.storeId,
          name: group.name,
          logoTheme,
          logoImage: group.logoImage,
          status: 'preparing',
          statusLabel: 'is preparing your order',
          eta: totalMins.toString(),
          etaLabel: 'MINS',
          partner,
          otp: Math.floor(1000 + Math.random() * 9000).toString(),
          timeline,
          isDelivered: false
        };
      });
      
      state.masterOrderId = generatedOrderId;
      state.stores = stores;
      state.liveCount = stores.length;
      state.liveCountTitle = 'deliveries in progress';
      state.liveCountSub = 'Updated now';
    },

    updateStoreStatus(state, action: PayloadAction<{ storeId: string; status: MasterTracking['stores'][0]['status'] }>) {
      const store = state.stores.find(s => s.storeId === action.payload.storeId);
      if (store) {
        store.status = action.payload.status;
      }
    },
    
    updateStoreProgress(state, action: PayloadAction<{ storeId: string; progress: number }>) {
      const { storeId, progress: p } = action.payload; // 0 to 1
      const storeIndex = state.stores.findIndex(s => s.storeId === storeId);
      if (storeIndex === -1) return;
      
      const store = state.stores[storeIndex];
      const totalMins = 40 + storeIndex * 20; // 10s, 15s, 20s per state (4 steps = 40s, 60s, 80s)
      const elapsed = Math.floor(p * totalMins);
      
      const now = new Date();
      // Generate formatted time strings relative to start
      const tPlaced = formatTimeOffset(now, -1);
      const tAccept = formatTimeOffset(now, 0);
      const tPrep = formatTimeOffset(now, Math.round(totalMins * 0.25));
      const tOut = formatTimeOffset(now, Math.round(totalMins * 0.50));
      const tDeliver = formatTimeOffset(now, Math.round(totalMins * 0.75));
      
      // Dynamic subtext helper
      const getMinAgoText = (elapsedMins: number) => {
        if (elapsedMins <= 0) return 'live';
        return `${elapsedMins} min ago`;
      };
      
      if (p < 0.25) {
        // Interval 1: Placed -> Accepted
        store.status = 'preparing';
        store.statusLabel = 'order accepted';
        store.eta = Math.max(1, totalMins - elapsed).toString();
        store.timeline = [
          { title: 'Order placed', time: tPlaced, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: `Accepted by ${store.name.split(' ')[0]}`, time: tAccept, subtext: 'live', status: 'active' },
          { title: 'Prepared & packed', time: tPrep, subtext: 'pending', status: 'pending' },
          { title: 'Out for delivery', time: tOut, subtext: 'pending', status: 'pending' },
          { title: 'Delivered', time: tDeliver, subtext: `ETA ${tDeliver}`, status: 'pending' },
        ];
        store.isDelivered = false;
      } else if (p < 0.50) {
        // Interval 2: Accepted -> Prepared
        store.status = 'preparing';
        store.statusLabel = 'is preparing your order';
        store.eta = Math.max(1, totalMins - elapsed).toString();
        store.timeline = [
          { title: 'Order placed', time: tPlaced, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: `Accepted by ${store.name.split(' ')[0]}`, time: tAccept, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: 'Prepared & packed', time: tPrep, subtext: 'live', status: 'active' },
          { title: 'Out for delivery', time: tOut, subtext: 'pending', status: 'pending' },
          { title: 'Delivered', time: tDeliver, subtext: `ETA ${tDeliver}`, status: 'pending' },
        ];
        store.isDelivered = false;
      } else if (p < 0.75) {
        // Interval 3: Prepared -> Out for Delivery (OTP card starts rendering here)
        store.status = 'on_way';
        store.statusLabel = 'is arriving in';
        store.eta = Math.max(1, totalMins - elapsed).toString();
        store.timeline = [
          { title: 'Order placed', time: tPlaced, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: `Accepted by ${store.name.split(' ')[0]}`, time: tAccept, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: 'Prepared & packed', time: tPrep, subtext: getMinAgoText(elapsed - Math.round(totalMins * 0.25)), status: 'done' },
          { title: 'Out for delivery', time: tOut, subtext: 'live', status: 'active' },
          { title: 'Delivered', time: tDeliver, subtext: `ETA ${tDeliver}`, status: 'pending' },
        ];
        store.isDelivered = false;
      } else if (p < 1) {
        // Interval 4: Out for Delivery -> Arriving -> Delivered
        store.status = 'arriving';
        store.statusLabel = 'is arriving now';
        store.eta = Math.max(1, totalMins - elapsed).toString();
        store.timeline = [
          { title: 'Order placed', time: tPlaced, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: `Accepted by ${store.name.split(' ')[0]}`, time: tAccept, subtext: getMinAgoText(elapsed), status: 'done' },
          { title: 'Prepared & packed', time: tPrep, subtext: getMinAgoText(elapsed - Math.round(totalMins * 0.25)), status: 'done' },
          { title: 'Out for delivery', time: tOut, subtext: getMinAgoText(elapsed - Math.round(totalMins * 0.50)), status: 'done' },
          { title: 'Delivered', time: tDeliver, subtext: `ETA ${tDeliver}`, status: 'active' },
        ];
        store.isDelivered = false;
      } else {
        // Delivered!
        store.status = 'delivered';
        store.statusLabel = 'was delivered at';
        store.eta = tDeliver;
        store.etaLabel = '';
        store.timeline = [
          { title: 'Order placed', time: tPlaced, subtext: getMinAgoText(totalMins), status: 'done' },
          { title: `Accepted by ${store.name.split(' ')[0]}`, time: tAccept, subtext: getMinAgoText(totalMins), status: 'done' },
          { title: 'Prepared & packed', time: tPrep, subtext: getMinAgoText(totalMins - Math.round(totalMins * 0.25)), status: 'done' },
          { title: 'Out for delivery', time: tOut, subtext: getMinAgoText(totalMins - Math.round(totalMins * 0.50)), status: 'done' },
          { title: 'Delivered', time: tDeliver, subtext: 'delivered', status: 'done' },
        ];
        store.isDelivered = true;
      }
      
      const deliveredCount = state.stores.filter(s => s.isDelivered).length;
      const totalStores = state.stores.length;
      const inProgressCount = totalStores - deliveredCount;
      
      if (inProgressCount === 0) {
        state.liveCount = totalStores;
        state.liveCountTitle = 'deliveries completed';
      } else {
        state.liveCount = inProgressCount;
        state.liveCountTitle = 'deliveries in progress';
      }
    },
    
    submitStoreRating(state, action: PayloadAction<{ storeId: string; rating: number; comment: string }>) {
      const store = state.stores.find(s => s.storeId === action.payload.storeId);
      if (store) {
        store.rating = action.payload.rating;
        store.ratingComment = action.payload.comment;
        store.ratingSubmitted = true;
      }
    },
    
    resetToMockData(state) {
      return MOCK_TRACKING_DATA;
    }
  },
});

export const { 
  setTrackingData, 
  updateStoreStatus, 
  updateStoreProgress, 
  initializeTrackingFromCart,
  submitStoreRating,
  resetToMockData
} = trackingSlice.actions;

export default trackingSlice.reducer;

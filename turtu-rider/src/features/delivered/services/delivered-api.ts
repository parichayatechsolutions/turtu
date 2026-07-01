import { DeliverySummary, NextJobAllocation } from '../types/delivered-types';

// Simulated fetch for delivery summary
export const fetchDeliverySummaryApi = async (): Promise<DeliverySummary> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        customer: { firstName: 'Arjun', lastName: 'Sharma' },
        time: '9:59 AM',
        earnings: 68,
        previousBalance: 1308,
        restaurant: { name: 'Meghana Foods' },
        orderId: '#LB28A4F71',
        category: 'Food',
        tripTime: 18,
        distance: 4.2, // Test zero distance with 0.05
        items: 3,
        verifiedType: 'OTP',
        baseFare: 48,
        distancePay: 20
      });
    }, 600);
  });
};

// Simulated rating submission
export const submitRatingApi = async (rating: number): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 400);
  });
};

// Simulated mock for receiving a new job
export const listenForNextJobApi = (callback: (job: NextJobAllocation) => void) => {
  const timer = setTimeout(() => {
    callback({
      restaurant: 'Empire Restaurant',
      orderId: '#128A94',
      distance: 2.6,
      payout: 72
    });
  }, 5000);
  
  return () => clearTimeout(timer); // Provide cleanup
};

export interface OtpHandoverJob {
  orderId: string;
  customer: {
    firstName: string;
    fullName: string;
    address: string;
    initial: string;
    phone: string;
  };
  navigation: {
    instruction: string;
    distanceText: string;
  };
  expectedOtp: string;
  amount: number;
}

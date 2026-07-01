export type RateCustomerScenario =
  | 'prompt'
  | 'positive'
  | 'negative'
  | 'submit'
  | 'skip'
  | 'already';

export type RatingWordInfo = {
  word: string;
  colorKey: 'danger' | 'gold' | 'forest';
};

export type CustomerDetails = {
  id: string;
  name: string;
  initial: string;
  orderId: string;
  restaurantName: string;
  timeAgo: string;
};

export type SubmitRatingArgs = {
  customerId: string;
  orderId: string;
  rating: number;
  tags: string[];
  note?: string;
};

export type SubmitRatingResponse = {
  success: boolean;
  message: string;
};

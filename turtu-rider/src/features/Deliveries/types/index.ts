export type JobType = 'food' | 'grocery' | 'parcel' | 'surge' | 'multi';

export type Waypoint = {
  type: 'you' | 'pickup' | 'drop';
  name: string;
  address: string;
  distance: string;
  timeAway?: string;
  extraTag?: string;
};

export type JobOffer = {
  id: string;
  type: JobType;
  classification: string;
  title: string;
  grossEarnings: number;
  baseEarnings: number;
  distanceEarnings: number;
  surgeEarnings?: number;
  totalDistance: string;
  estimatedTime: string;
  itemCount: number;
  itemLabel: string;
  waypoints: Waypoint[];
  items?: { qty: number; name: string }[];
};

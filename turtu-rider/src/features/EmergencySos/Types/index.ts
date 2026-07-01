export type EmergencyStatus = 'idle' | 'active' | 'resolved';

export type TelemetryInfo = {
  latitude: number;
  longitude: number;
  address: string;
  gpsStatus: 'active' | 'searching';
};

export type NotificationStatus = {
  adminNotified: boolean;
  fleetNotified: boolean;
};

export type EmergencyCallShortcut = {
  id: string;
  title: string;
  subtext: string;
  phoneNumber: string;
  color: 'green' | 'red';
};

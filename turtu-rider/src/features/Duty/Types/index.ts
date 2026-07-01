export type DutyStatus = 'offline' | 'going-online' | 'online' | 'blocked' | 'no-jobs' | 'loading';

export type DutySnapshot = {
  earnedTodayInPaise: number;
  tripsToday: number;
  onlineSeconds: number;
};

export type DutyStatusResponse = {
  status: DutyStatus;
  blockedReason?: string;
};

export type UpdateDutyStatusArgs = {
  online: boolean;
};
